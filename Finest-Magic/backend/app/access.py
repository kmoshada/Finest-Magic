"""Optional installation-wide owner and viewer access for a single-origin deployment."""

import base64
import binascii
import hmac

from fastapi.responses import JSONResponse
from starlette.datastructures import Headers

from app.env import get_env, public_app_url


def account(authorization: str) -> str | None:
    scheme, _, encoded = authorization.partition(" ")
    if scheme.lower() != "basic":
        return None
    try:
        credentials = base64.b64decode(encoded, validate=True)
    except (ValueError, binascii.Error):
        return None
    for role in ("owner", "viewer"):
        password = get_env(f"{role.upper()}_PASSWORD")
        if password and hmac.compare_digest(credentials, f"{role}:{password}".encode()):
            return role
    return None


class WorkspaceAccess:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        protocol = scope["type"]
        if protocol not in ("websocket", "http"):
            return await self.app(scope, receive, send)

        path = scope["path"]
        protected = get_env("OWNER_PASSWORD") or get_env("VIEWER_PASSWORD")
        if path == "/mcp" or path.startswith("/mcp/"):
            # MCP clients have their own bearer credentials, never a browser login.
            if protected and not (get_env("MCP_TOKEN") or "").strip():
                return await self.deny(scope, receive, send, 403, "MCP is disabled")
        elif protected and path not in ("/health", "/api/health"):
            headers = Headers(scope=scope)
            role = account(headers.get("authorization", ""))
            if not role:
                return await self.deny(scope, receive, send, 401, "Sign in required")
            origin = headers.get("origin")
            if origin and origin != public_app_url():
                return await self.deny(scope, receive, send, 403, "Unexpected origin")
            if role == "viewer" and scope.get("method", "GET") not in ("GET", "HEAD"):
                return await self.deny(scope, receive, send, 403, "Owner access required")
            scope["workspace_role"] = role
        return await self.app(scope, receive, send)

    @staticmethod
    async def deny(scope, receive, send, status, detail):
        if scope["type"] == "websocket":
            await send({"type": "websocket.close", "code": 4401 if status == 401 else 4403})
            return
        headers = {}
        if status == 401:
            headers["WWW-Authenticate"] = 'Basic realm="Finest-Magic", charset="UTF-8"'
        await JSONResponse({"detail": detail}, status_code=status, headers=headers)(
            scope, receive, send
        )
