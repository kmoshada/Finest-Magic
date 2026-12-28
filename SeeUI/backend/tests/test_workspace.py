import base64

import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

from app.generators.registry import GENERATORS
from app.main import app
from app.models import Component
from app.sessions import manager


def test_protected_workspace(monkeypatch, tmp_path):
    monkeypatch.setenv("SEEUI_OWNER_PASSWORD", "edit-secret")
    monkeypatch.setenv("SEEUI_VIEWER_PASSWORD", "read-secret")
    monkeypatch.setenv("SEEUI_PUBLIC_URL", "https://design.test")
    monkeypatch.setenv("SEEUI_MCP_TOKEN", "")
    monkeypatch.setattr(manager, "data_dir", tmp_path)
    http = TestClient(app)
    owner = ("owner", "edit-secret")
    reader = ("viewer", "read-secret")
    assert http.get("/health").is_success
    for path in ["/", "/docs", "/api/projects", "/api/sessions"]:
        assert http.get(path).status_code == 401
        assert http.get(path, auth=("viewer", "wrong")).status_code == 401
        assert http.get(path, auth=reader).is_success
    assert http.get("/api/access", auth=reader).json()["role"] == "viewer"
    assert http.post("/mcp", auth=owner).status_code == 403
    assert http.post("/api/projects", json={}, auth=reader).status_code == 403
    assert http.delete("/api/projects/id", auth=reader).status_code == 403
    session = http.post("/api/sessions", json={}, auth=owner).json()["id"]
    try:
        base = f"/api/sessions/{session}"
        assert http.get(base, auth=reader).is_success
        for path in ["/operations", "/review/approve", "/review/reject"]:
            assert http.post(base + path, auth=reader).status_code == 403
        foreign = {"Origin": "https://elsewhere.test"}
        assert http.delete(base, auth=owner, headers=foreign).status_code == 403
        socket = f"/ws/sessions/{session}"
        encoded = base64.b64encode(b"viewer:read-secret").decode()
        headers = {"Authorization": "Basic " + encoded}
        for denied in [{}, headers | foreign]:
            with pytest.raises(WebSocketDisconnect), http.websocket_connect(socket, headers=denied):
                pytest.fail("Unauthorized connection")
        with http.websocket_connect(socket, headers=headers) as ws:
            assert ws.receive_json()["session"]["id"] == session
    finally:
        http.delete(f"/api/sessions/{session}", auth=owner)


@pytest.mark.parametrize("target", GENERATORS)
def test_responsive_exports_and_actions(target):
    group = {"__groupId": "pair", "stack": "auto", "gap": 16, "breakpoint": 550}
    widgets = [
        Component(
            id="a",
            type="Button",
            x=24,
            y=60,
            height=40,
            props={**group, "action": "message", "message": "It's $5\nNext"},
        ),
        Component(
            id="b",
            type="TextField",
            x=144,
            y=60,
            height=50,
            props={**group, "action": "url", "url": "https://design.test/search"},
        ),
        Component(id="c", type="Link", props={"url": "javascript:bad()"}),
        Component(id="d", type="Label", props={"__hidden": True, "text": "Secret label"}),
    ]
    code = next(iter(GENERATORS[target](widgets).values()))
    assert "javascript:bad" not in code
    assert "Secret label" not in code
    assert "https://design.test/search" in code
    assert "Next" in code
    assert "__frame" not in widgets[0].props
    if target in ("kivy", "flet"):
        compile(code, "main.py", "exec")
        # Evaluate only the emitted, dependency-free frame helper.
        import ast

        tree = ast.parse(code)
        helper = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "frame")
        namespace = {}
        exec(compile(ast.Module([helper], []), "frame", "exec"), namespace)
        second = (24, 60, 100, 50, 0, 0, 1, 2, 16, 550, 40)
        assert namespace["frame"](400, *second) == (24, 116, 352, 50)
        assert namespace["frame"](800, *second) == (408, 60, 368, 50)
    else:
        assert "550" in code
        assert "frame(view," in code
