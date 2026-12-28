# Finest-Magic backend

FastAPI service that converts a JSON design into source code for Kivy, React,
Flutter, or Flet, and hosts the live design sessions + self-hosted MCP server.

## Development

```bash
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

API docs are available at <http://localhost:8000/docs>. The MCP endpoint is
served at <http://localhost:8000/mcp> (Streamable HTTP) by the same process.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `SEEUI_PUBLIC_URL` | `http://localhost:3000` | Base URL for session `live_url` and project share links |
| `SEEUI_OWNER_PASSWORD` | empty | Enable the workspace owner login |
| `SEEUI_VIEWER_PASSWORD` | empty | Enable the read-only viewer login |
| `SEEUI_MCP_TOKEN` | empty | Separate bearer credential for MCP |
| `SEEUI_DATA_DIR` | `backend/.data` | JSON session + SQLite project storage; `off` disables persistence |
| `SEEUI_MCP_ALLOWED_HOSTS` | empty | Comma-separated allowed `Host` values on `/mcp` |
| `SEEUI_MCP_ALLOWED_ORIGINS` | empty | Comma-separated allowed `Origin` values on `/mcp` |

Legacy `UI_MAKER_*` environment variable names are still accepted as fallbacks.

When allowed hosts/origins are set, MCP DNS-rebinding protection is enabled.
Use one worker. Setting a workspace password enables HTTP Basic authentication
for the editor, API and WebSocket. Use the single-origin deployment with HTTPS
and set the exact browser origin in `SEEUI_PUBLIC_URL`. Without a token, MCP
is disabled on protected installations and open in local mode. See the
[deployment guide](../../README.md#shared-installations) for details.

## Live sessions and MCP

- `GET /api/widgets` — canonical widget catalog (types, defaults, fields,
  targets, icons, canvas defaults/limits/presets).
- `POST /api/sessions` — create a session
  `{name?, target?, canvas_width?, canvas_height?, components?}` (canvas
  defaults to 390 × 844, allowed range 100–10000); returns full state including
  `live_url`.
- `GET /api/sessions`, `GET/DELETE /api/sessions/{id}` — list/inspect/delete.
- `POST /api/sessions/{id}/operations` — apply an atomic batch of operations:
  `add`, `update`, `delete`, `duplicate`, `reorder`, `replace_all`, `clear`,
  `set_target`, `set_name`, `set_canvas`. Returns the new snapshot with incremented
  `revision` and broadcasts it to WebSocket subscribers.
- `POST /api/sessions/{id}/generate` — preview code `{target?}` without
  approval.
- `POST /api/sessions/{id}/review/request` — mark `pending_review` with an
  optional message.
- `POST /api/sessions/{id}/review/approve` — generate and freeze approved files
  for the target; any later design/target edit resets to `draft`.
- `POST /api/sessions/{id}/review/reject` — store review comment and mark
  `rejected`.
- `GET /api/sessions/{id}/review/wait?timeout=30` — poll until decided or
  timeout.
- `WS /ws/sessions/{id}` — initial full snapshot, broadcast session snapshots
  and presence counts, `ping`/`pong`, and `closed` event.

MCP tools: `list_widgets`, `open_ui_session`, `list_sessions`, `get_session`,
`add_widget`, `add_widgets`, `update_widget`, `delete_widget`, `clear_canvas`,
`set_target`, `set_canvas`, `generate_code`, `request_review`,
`wait_for_review`, `get_approved_code`. Start the MCP workflow with `open_ui_session`, share the
returned `live_url`, call `request_review` + `wait_for_review`, and only fetch
code with `get_approved_code` after the user approves in the browser.

## Tests

```bash
uv run pytest
uv run ruff check .
```

## API

`POST /api/generate`

```json
{
  "target": "react",
  "canvas_width": 390,
  "canvas_height": 844,
  "components": [
    {
      "id": "c1",
      "type": "Button",
      "x": 24,
      "y": 32,
      "width": 140,
      "height": 48,
      "props": { "label": "Click me", "background": "#185de0" }
    }
  ]
}
```

`canvas_width` and `canvas_height` are optional (default 390 × 844, range
100–10000) and control the generated canvas dimensions. The response is a map
of file names to generated source code:

```json
{
  "target": "react",
  "files": { "App.jsx": "..." }
}
```

Supported targets and output files:

- `kivy` → `main.py` (Kivy / KivyMD)
- `react` → `App.jsx` (React component with inline styles)
- `flutter` → `main.dart` (Flutter with local state)
- `flet` → `main.py` (Flet 1.x app)

Use `GET /api/widgets` to discover the 23 supported types, their defaults and
fields. The [layout and action guide](../../README.md#responsive-layouts-and-actions)
covers horizontal constraints, group stacks and supported interaction properties.

Generator inputs are sanitized: invalid colors fall back to defaults, numeric
values are bounded, dropdown options are normalized/deduplicated, and text is
escaped per target language.
