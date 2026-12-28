# Finest-Magic

A web-based visual UI builder. Drag widgets onto a configurable canvas, edit
their content, style, and layout, then export the same design as source code
for **Kivy (Python)**, **React (JSX)**, **Flutter (Dart)**, or **Flet (Python)**.

![stack](https://img.shields.io/badge/stack-FastAPI%20%2B%20React%20%2B%20uv-185de0)

[Run with Docker](#quick-start-docker) · [Example designs](examples/) · [Contributing](CONTRIBUTING.md)

![Finest-Magic](Finest-Magic/frontend/public/social-preview.png)

## Features

- **Visual editor** — freeform canvas with drag-and-drop from the toolbox,
  drag-to-move, corner resize handles, and selection.
- **Any canvas size** — set custom width and height from 100 to 10000 px using
  the Properties panel (with mobile, tablet, desktop, and widescreen presets);
  widgets are clamped to the new bounds and generated code matches the size.
- **23 widgets** — Button, TextField, TextArea, Label, Rectangle, Circle,
  Switch, Checkbox, RadioButton, Slider, ProgressBar, Image, Card,
  FloatingActionButton, Avatar, Divider, Icon, Dropdown, AppBar, SearchBar,
  Badge, Link, and Alert.
- **Figma-like workspace** — zoom controls from 25% to 200% (buttons, Fit to
  screen, `Ctrl` + mouse wheel, `Ctrl+`/`Ctrl-`/`Ctrl+0`), a Layers panel for
  selecting and reordering widgets, align-to-canvas controls, preview mode, and
  grid snapping.
- **Properties inspector** — data-driven per-widget content and style fields:
  labels, placeholders, colors, font sizes, corner radius, slider ranges,
  progress values, card copy and elevation, image URL/fit, icon picker,
  comma-separated dropdown options, plus X/Y/width/height, z-order, duplicate,
  and delete.
- **Multi-select & grouping** — shift/meta-click widgets or layers, drag a
  marquee on empty canvas, align/distribute selections, and group/ungroup
  widgets. Copy/paste, duplicate, delete, and arrow nudging work across the
  whole selection; layers can be locked or hidden.
- **Undo / redo** with coalesced edits and a 60-step history.
- **Four code targets** — switch export targets in Properties and generate code from
  the same design:
  - **Kivy** → `main.py` (Python 3 + KivyMD)
  - **React** → `App.jsx` (React function component with inline styles)
  - **Flutter** → `main.dart` (Flutter screen with local state)
  - **Flet** → `main.py` (Python + Flet 1.x)
- **MCP live design sessions** — self-hosted MCP server (Streamable HTTP at
  `/mcp`) so AI agents can create and edit the design live in the same browser
  canvas you use. The agent opens/attaches the browser tab automatically and
  reuses the same active session for follow-up changes. You can co-edit, then
  **Approve** (freezing the current revision and generating code for the target)
  or **Request changes** with a comment; the agent only receives code after
  approval. See [`SKILL.md`](SKILL.md) for the AI agent playbook.
- **Starter templates** — open ready-made screens (Login, Analytics dashboard,
  Profile & settings) from the Templates modal and edit them for any target.
- **Persistent projects & portable JSON** — save and load designs in browser
  storage and sync them to the backend's SQLite project store when available.
  Projects keep version snapshots with restore, and share links open a
  read-only view with `?project=<share-id>`. JSON export/import remains
  compatible with generated `seeui.design.json` archive files.
- **Preview & grid snapping** — toggle a chrome-free preview of the canvas, and
  snap drag/drop and resize operations to an 8px grid.
- **Runnable project export (.zip)** — download the generated code with
  framework scaffolding (`package.json` + Vite entry for React, `pubspec.yaml`
  for Flutter, `requirements.txt` for Kivy/Flet, README, and design JSON).
- **Code viewer** — file tabs, line count, copy to clipboard, single-file or
  project ZIP download, and a stale indicator when the design changes after
  generating.
- **Vite + TypeScript frontend** — Vite dev/build with incremental TypeScript
  (`allowJs`), Vitest unit tests, and Playwright end-to-end tests.
- **uv-powered backend** — `pyproject.toml` + `uv.lock`, Python 3.12.
- **Docker Compose** — one service serves the editor, API and MCP on port 8000.
  The `seeui-data` volume keeps sessions and projects.
- **Responsive layouts** — horizontal constraints on individual widgets and row,
  column or adaptive stacks on groups. Try device sizes in Preview.
- **Actions** — open a URL or show a message on click or submit.
- **Workspace access** — optional owner and viewer passwords cover the editor,
  projects, sessions, REST API and WebSocket connections.

## Architecture

```text
seeUI/
├── LICENSE
├── README.md
└── Finest-Magic/
    ├── Dockerfile + docker-compose.yml
    ├── backend/                  # FastAPI + uv + MCP server
    │   ├── pyproject.toml
    │   ├── uv.lock
    │   ├── Dockerfile
    │   ├── app/
    │   │   ├── main.py           # FastAPI app, CORS, MCP mount/auth, lifespan
    │   │   ├── models.py         # Component, session, operation, review models
    │   │   ├── widgets.py        # widget catalog/defaults shared with frontend
    │   │   ├── templates.py      # starter templates shared by REST + MCP
    │   │   ├── scaffolds.py      # runnable project scaffolds + ZIP archives
    │   │   ├── sessions.py       # live session store, review workflow, WS broadcast
    │   │   ├── projects_store.py # SQLite projects, versions, share links
    │   │   ├── env.py            # shared SEEUI_* env helpers
    │   │   ├── mcp_server.py     # MCPServer tools exposed at /mcp
    │   │   ├── routes/
    │   │   │   ├── export.py     # POST /api/generate + /api/generate/archive
    │   │   │   ├── projects.py   # /api/projects CRUD, versions, shares
    │   │   │   ├── templates.py  # GET /api/templates
    │   │   │   ├── catalog.py    # GET /api/widgets
    │   │   │   ├── sessions.py   # /api/sessions + review workflow
    │   │   │   └── live.py       # /ws/sessions/{id} WebSocket
    │   │   └── generators/
    │   │       ├── registry.py   # target -> generator
    │   │       ├── kivy_gen.py
    │   │       ├── react_gen.py
    │   │       ├── flutter_gen.py
    │   │       ├── flet_gen.py
    │   │       └── utils.py      # colors, numbers, icons, escaping
    │   └── tests/                # pytest
    └── frontend/                 # React 19 + Vite + TypeScript + @dnd-kit
        ├── e2e/                  # Playwright browser tests
        ├── src/
        │   ├── components/
        │   │   ├── Editor.jsx        # state, drag/drop, shortcuts, live sync
        │   │   ├── Toolbar.jsx
        │   │   ├── LiveBar.jsx       # live status bar + review banner
        │   │   ├── Toolbox.jsx
        │   │   ├── LayersPanel.jsx  # layer list, select and reorder
        │   │   ├── Canvas.jsx
        │   │   ├── CanvasItem.jsx
        │   │   ├── PropertiesPanel.jsx
        │   │   ├── CodeViewer.jsx
        │   │   ├── WidgetRenderer.jsx
        │   │   └── widgets/          # previews for all 23 widgets
        │   ├── hooks/{useDocumentHistory,useLiveSession}.js
        │   └── lib/{api,constants,icons,utils}.js
        └── Dockerfile + nginx.conf
```

### How generation works

1. The frontend holds a list of components with absolute geometry:

   ```json
   {
     "id": "c1",
     "type": "Button",
     "x": 24,
     "y": 32,
     "width": 140,
     "height": 48,
     "props": { "label": "Click me", "background": "#185de0" }
   }
   ```

2. Clicking **Generate** calls `POST /api/generate` with `{ target, components }`.
3. The backend picks the generator from the registry and returns a map of file
   names to source code.
4. The code panel shows the generated files for copying or download.

## Quick start (Docker)

Prerequisites: Docker with the `compose` plugin.

```bash
cd "Finest-Magic"
docker compose up --build
```

Open [the editor](http://localhost:8000) or [API docs](http://localhost:8000/docs).
The MCP endpoint is `http://localhost:8000/mcp`. The Compose service is named
`seeui`. Port 3000 is used by the separate Vite development server.

### Shared installations

Copy [Finest-Magic/.env.example](Finest-Magic/.env.example) to `Finest-Magic/.env`, set the values
below, then run `docker compose up -d --build` from `Finest-Magic/`.

- Compose binds to `127.0.0.1` by default. Keep this for a reverse proxy on
  the same host. Set `SEEUI_BIND_ADDRESS` explicitly if you need a different
  interface. Existing installations that relied on LAN access need this setting.
- Serve the entire site through HTTPS with WebSocket upgrades and the
  Authorization header forwarded. Set `SEEUI_PUBLIC_URL` to the exact browser
  origin, including scheme and any nonstandard port. Use the same origin for
  the editor and API when workspace login is enabled.
- Set `SEEUI_OWNER_PASSWORD` and optionally `SEEUI_VIEWER_PASSWORD` to separate
  strong passwords. Sign in through the browser prompt as `owner` or `viewer`.
  Assigning either password enables HTTP Basic authentication. An empty
  password disables that account. Leaving both blank enables local mode
  with unrestricted workspace access.
- The owner can edit all projects and sessions, generate code and approve
  reviews. Viewers can read all projects and live sessions, including available
  approved files. A share URL opens a snapshot and still requires login when
  authentication is enabled. Use separate installations for unrelated teams.
- `/health` and `/api/health` remain public. MCP uses its own bearer token.
  With workspace login enabled, an empty `SEEUI_MCP_TOKEN` disables MCP.
  In local mode an empty token leaves MCP open. Keep the token private since
  an agent with it can modify sessions.

### Backup, upgrade and restore

Run these commands from `Finest-Magic/` before an upgrade. Stop edits, then copy
the entire data directory to a new backup folder outside the repository.

```sh
backup_dir="$(mktemp -d "$HOME/seeui-backup.XXXXXXXX")"
docker compose stop seeui
docker compose cp seeui:/data/. "$backup_dir/"
docker compose start seeui
ls -la "$backup_dir"
```

Verify that the backup contains `projects.sqlite3` and the expected session
files under `sessions/`. Store the backup securely off the host with a
separate copy of the environment settings. Browser-only drafts need a JSON
export from **Projects** before you move to another browser.

To upgrade, update the checkout to your chosen release. Keep the same Compose
project name and volume, review changes in `.env.example`, and run the following.

```sh
docker compose up -d --build
docker compose ps
curl -fsS http://localhost:8000/health
```

Verify a saved design and live session. To restore, use the matching release
and environment settings in a fresh deployment with an empty volume. Set
`backup_dir` to the backup folder, then run these commands.

```sh
docker compose build
docker compose create seeui
docker compose cp "$backup_dir/." seeui:/data/
docker compose start seeui
curl -fsS http://localhost:8000/health
```

Keep the original volume until you have verified the restored projects.
`docker compose down -v` deletes the volume.

### Backend-only Docker image

To serve the API and MCP without the bundled editor, build from `Finest-Magic/backend/`.
The following local example reads the same environment file if you created it.

```sh
docker build -t seeui-backend .
docker run -d --name seeui-backend --env-file ../.env -p 127.0.0.1:8000:8000 -v seeui-backend-data:/data seeui-backend
```

Omit `--env-file ../.env` if you have no environment file.

**Connect your MCP client:**

- **Endpoint:** `http://localhost:8000/mcp` (Streamable HTTP)

- **Claude Code:**
  ```bash
  claude mcp add --transport http seeui http://localhost:8000/mcp \
    --header "Authorization: Bearer change-me"
  ```

- **Codex** (`~/.codex/config.toml`):
  ```toml
  [mcp_servers.seeui]
  url = "http://localhost:8000/mcp"
  bearer_token_env_var = "SEEUI_MCP_TOKEN"
  ```
  *(Omit `bearer_token_env_var` if `SEEUI_MCP_TOKEN` is not set.)*

- **Antigravity** (`~/.gemini/antigravity/mcp_config.json`):
  ```json
  {
    "mcpServers": {
      "seeui": {
        "serverUrl": "http://localhost:8000/mcp",
        "headers": {
          "Authorization": "Bearer change-me"
        }
      }
    }
  }
  ```

- **OpenCode** (`opencode.json` or `~/.config/opencode/opencode.json`):
  ```json
  {
    "mcp": {
      "seeui": {
        "type": "remote",
        "url": "http://localhost:8000/mcp",
        "headers": {
          "Authorization": "Bearer change-me"
        }
      }
    }
  }
  ```

- **Other MCP clients (generic JSON):**
  ```json
  {
    "mcpServers": {
      "seeui": {
        "type": "http",
        "url": "http://localhost:8000/mcp",
        "headers": { "Authorization": "Bearer change-me" }
      }
    }
  }
  ```

## Local development

### Backend (uv)

Prerequisites: [uv](https://docs.astral.sh/uv/) (it will fetch Python 3.12 if
needed).

```bash
cd "Finest-Magic/backend"
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

Tests and lint:

```bash
uv run pytest
uv run ruff check .
```

### Frontend (npm)

Prerequisites: Node.js 20+.

```bash
cd "Finest-Magic/frontend"
npm install
npm run dev
```

Open [the Vite editor](http://localhost:3000). The app calls the backend at `http://localhost:8000` by default. Override with
`VITE_API_URL` if needed (legacy `REACT_APP_API_URL` is still accepted):

```bash
VITE_API_URL=http://localhost:9000 npm run dev
```

Build, typecheck, and tests:

```bash
npm run build
npm run typecheck
npm test
npm run test:e2e
```

## Using the editor

1. **Add a widget** — drag a tile from the Widgets panel onto the canvas, or
   click a tile or focus it and press Enter to add it near the center.
2. **Select / move / resize** — click a widget to select it; drag it to move;
   drag the corner handle to resize.
3. **Edit properties** — the right panel edits widget-specific content and
   style, plus X/Y/width/height. Use the Arrange buttons for z-order,
   duplicate, and delete.
4. **Resize the canvas** — enter any width/height from 100 to 10000 px in the
   Properties panel and click **Apply size**, or choose a preset (mobile portrait,
   mobile landscape, tablet, desktop, widescreen). Widgets outside the new
   bounds are clamped automatically.
5. **Pick a target** — Kivy, React, Flutter, or Flet under **Properties → Export target**.
6. **Or start from a template** — click **Templates**, choose a screen, and the
   canvas is replaced with editable widgets sized for that template.
7. **Save or transfer work** — click **Projects** to save designs locally and
   sync them to the project server, load them later, create a share link, or
   export/import portable design JSON.
8. **Generate** — click **Generate code**; the Code tab opens with the file
   tabs, Copy, and Download. **Project .zip** downloads a runnable project
   scaffold with the generated code and design JSON. Changing the design or
   canvas size afterwards marks the code as stale with a **Regenerate** button.
9. **Preview** lets you type, toggle controls and try actions. The size
   selector tests a different viewport without changing the design. Exit
   Preview to resume editing. **Snap to grid** controls 8 px snapping.

### Responsive layouts and actions

The editor stores a reference canvas. Existing widgets keep their free
positions by default. In **Responsive layout**, pin a widget to the right edge,
move with the center, or stretch between the original left and right margins.
Preview and all four exporters apply the rules at the available width.

Select multiple widgets and choose **Group selection**. In **Stack layout**,
choose a row with equal widths, a full-width column or **Row to column**.
Set the gap and breakpoint. Stacks use the group’s top and left offsets and
equal side margins. They arrange members in document order, overriding
individual horizontal settings. Other groups keep their own positions.
Adjust the reference design in edit mode and check the result in Preview.

Use **Interaction** on buttons, floating buttons and links to choose a click
action. Text fields and search bars support the same actions on Enter.
Choose **Show message** or **Open URL** with an HTTP or HTTPS address.
The [example designs](CONTRIBUTING.md#try-a-design) show both.

For JSON or MCP edits, use `props.horizontal` (`fixed`, `right`, `center`,
`stretch`) or give stack members the same `__groupId`, `stack` (`row`, `column`,
`auto`), `gap` and `breakpoint`. Use `action` (`none`, `message`, `url`) and
the corresponding `message` or `url` property.

### Live MCP sessions (self-hosted)

Finest-Magic exposes an MCP server over Streamable HTTP at
`http://localhost:8000/mcp`. Point any MCP-capable agent at it. Example
client configuration:

```json
{
  "mcpServers": {
    "seeui": {
      "type": "http",
      "url": "http://localhost:8000/mcp",
      "headers": { "Authorization": "Bearer change-me" }
    }
  }
}
```

Omit `headers` when `SEEUI_MCP_TOKEN` is not set. For Claude Code:

```bash
claude mcp add --transport http seeui http://localhost:8000/mcp \
  --header "Authorization: Bearer change-me"
```

Live workflow:

1. The agent calls `open_ui_session` (optionally with `name`, `target`,
   `canvas_width`, `canvas_height`, and initial `widgets`) and gets back a
   `live_url` such as `http://localhost:8000/?session=<id>`. If a live session
   is already active, `open_ui_session()` reuses it and returns the same
   `id` and `live_url`. Pass that `id` as `session_id` in later calls.
   Use `new_session: true` for a separate design.
   The backend opens the link in the local browser when a display is
   available (`SEEUI_AUTO_OPEN=0` disables this), and an already-open Finest-Magic tab
   auto-attaches to the active session; the agent can also call
   `wait_for_viewer` to wait until the browser is connected. The canvas
   defaults to 390 × 844 and can be resized later from the browser or with
   `set_canvas`.
2. Every agent edit streams into the browser canvas in real time, and your own
   edits (drag, resize, properties, add/delete, target changes) stream back to
   the same session. Undo/redo is local-only when a live session is selected
   because the server is authoritative. Follow-up requests reuse the same
   session and tab by default; include `live_url` in chat as a fallback link.
3. When ready, the agent calls `request_review`. A review banner appears in
   the browser. You can keep editing before deciding.
4. Click **Approve** (optionally with a comment) or **Request changes** with a
   comment. Approval freezes the current revision, generates code for the
   session target, and stores the approved files. Any later design or target
   edit resets the session to `draft` and clears the approval; renaming does
   not invalidate approval.
5. The agent calls `wait_for_review`; on `approved` it calls
   `get_approved_code` to receive the files and suggested filenames, then writes
   them into your codebase with its own tools. On `rejected` it reads
   `review_comment`, updates the design, and requests review again.

MCP tools:

| Tool | Purpose |
| --- | --- |
| `list_widgets` | Widget catalog: types, defaults, editable fields, targets, icons, canvas defaults/limits/presets |
| `list_templates` | Starter template summaries (`login`, `dashboard`, `profile`) |
| `apply_template` | Replace a session canvas with a template and resize it |
| `open_ui_session` | Reuse the active session or create a new one (`new_session: true`); returns `live_url` and opens/attaches the browser when possible |
| `wait_for_viewer` | Wait until the user's browser is connected to the session |
| `list_sessions` / `get_session` | Discover sessions and inspect full live state |
| `add_widget` / `add_widgets` | Add widgets with defaults merged and geometry clamped |
| `update_widget` | Move/resize and merge props (or `replace_props`) |
| `delete_widget` / `clear_canvas` | Remove one widget or all widgets |
| `set_target` | Switch code target: `kivy`, `react`, `flutter`, or `flet` |
| `set_canvas` | Resize the canvas (`width` and/or `height`, 100–10000 px) and clamp widgets |
| `generate_code` | Preview generated files without recording approval |
| `request_review` | Mark the session `pending_review` and show the approve banner |
| `wait_for_review` | Wait up to 120 s for `approved` / `rejected` (or timeout) |
| `get_approved_code` | Return approved files; fails unless the session is approved |

A full example prompt for an agent:

> Open a Finest-Magic live session for a login screen in React, share the live link
> with me, wait for me to review and approve it, then write the approved file
> into my project.

For follow-ups, pass the known `session_id` to `open_ui_session` to reopen
the same canvas even if someone else has changed the active session.
The [agent playbook](SKILL.md) includes a responsive form with submit and
click actions.

#### Install the agent skill

The skill teaches an MCP-connected agent the Finest-Magic workflow: reuse the active
session, wait for the browser viewer, build incrementally, and only write code
after approval. This repo already installs it project-locally for OpenCode and
Antigravity via symlinks to the root [`SKILL.md`](SKILL.md):

```text
.opencode/skills/seeui-live-design/SKILL.md -> ../../../SKILL.md
.agents/skills/seeui-live-design/SKILL.md   -> ../../../SKILL.md
```

To make the skill available from every project, install it globally. Run these
from the repository root (use `cp` instead of `ln -sfn` if symlinks are not
supported):

```bash
# OpenCode
mkdir -p ~/.config/opencode/skills/seeui-live-design
ln -sfn "$(pwd)/SKILL.md" ~/.config/opencode/skills/seeui-live-design/SKILL.md

# Antigravity
mkdir -p ~/.gemini/config/skills/seeui-live-design
ln -sfn "$(pwd)/SKILL.md" ~/.gemini/config/skills/seeui-live-design/SKILL.md

# Claude Code
mkdir -p ~/.claude/skills/seeui-live-design
ln -sfn "$(pwd)/SKILL.md" ~/.claude/skills/seeui-live-design/SKILL.md
```

Restart or reload your agent, then invoke it by skill ID (`@seeui-live-design`
in OpenCode, or ask it to use the `seeui-live-design` skill). The skill only
provides workflow instructions; the Finest-Magic MCP server must also be connected as
shown above.

Frontend live mode is URL-driven: `http://localhost:8000/?session=<id>` shows a
live bar with connection state, viewers, agent activity, session status,
revision, and **Copy link**, plus the review banner. A standalone editor tab
auto-attaches to the active MCP session; without `?session=...` and no active
session it remains the standalone builder.

#### Self-host configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `SEEUI_BIND_ADDRESS` | `127.0.0.1` | Host interface for the Compose port |
| `SEEUI_OWNER_PASSWORD` | empty | Workspace owner login |
| `SEEUI_VIEWER_PASSWORD` | empty | Read-only workspace login |
| `SEEUI_PUBLIC_URL` | Docker `http://localhost:8000`, development `http://localhost:3000` | Frontend base URL used to build live and share links |
| `SEEUI_AUTO_OPEN` | Docker `0`, development `1` | Open the live URL in the local browser when a display is available (set `0` to disable) |
| `SEEUI_MCP_TOKEN` | empty | Separate bearer token for MCP, required with workspace login |
| `SEEUI_DATA_DIR` | `Finest-Magic/backend/.data` (Docker: `/data`) | Session JSON + SQLite project storage directory; set `off` to disable persistence |
| `SEEUI_MCP_ALLOWED_HOSTS` | empty (DNS rebinding check off) | Comma-separated `Host` headers allowed on `/mcp`, e.g. `localhost:8000,ui.example.com` |
| `SEEUI_MCP_ALLOWED_ORIGINS` | empty | Comma-separated `Origin` headers allowed on `/mcp`, e.g. `https://ui.example.com` |

Legacy `UI_MAKER_*` environment variable names are still accepted as fallbacks.

Notes:

- Run a single backend worker. Live sessions use in-memory locks plus
  in-process WebSocket broadcast and JSON files; multi-replica setups would
  need a shared store/pubsub.
- Follow the [shared installation guide](#shared-installations) for HTTPS and login.
- Session JSON is saved under `SEEUI_DATA_DIR/sessions/` on every mutation
  and reloaded on backend restart; projects, version snapshots, and share links
  are stored in `SEEUI_DATA_DIR/projects.sqlite3`.
- Frontend/backend REST contract: `POST /api/sessions/{id}/operations` accepts
  a batch of operations (`add`, `update`, `delete`, `duplicate`, `reorder`, `replace_all`, `clear`, `set_target`, `set_name`, `set_canvas`) and broadcasts full session
  snapshots with monotonically increasing `revision`; `GET /api/widgets` serves
  the shared catalog; `GET /api/sessions/active` returns the live session an
  open editor tab should auto-attach to; `GET /api/sessions/{id}/review/wait?timeout=30` polls a
  review decision; `WS /ws/sessions/{id}` streams snapshots, operations,
  presence, and review events.

### Widgets and properties

| Widget | Content / behavior props | Style props |
| --- | --- | --- |
| `Button` | `label` | `background`, `color`, `fontSize`, `borderRadius` |
| `TextField` | `placeholder` | `background`, `color`, `borderColor`, `fontSize`, `borderRadius` |
| `Label` | `text` | `color`, `fontSize` |
| `Rectangle` | — | `background`, `borderRadius` |
| `Switch` | `value` | `activeColor`, `inactiveColor`, `thumbColor` |
| `Checkbox` | `label`, `checked` | `activeColor`, `color`, `fontSize` |
| `Slider` | `value`, `min`, `max` | `activeColor`, `inactiveColor` |
| `ProgressBar` | `value` (0–100) | `color`, `trackColor`, `borderRadius` |
| `Image` | `src`, `fit` (`cover` / `contain`) | `borderRadius` |
| `Card` | `title`, `subtitle` | `background`, `color`, `subtitleColor`, `fontSize`, `borderRadius`, `elevation` |
| `FloatingActionButton` | `icon` | `background`, `color`, `borderRadius` |
| `Avatar` | `initials` | `background`, `color`, `fontSize` |
| `Divider` | — | `color`, `thickness` |
| `Icon` | `icon` | `color`, `size` |
| `Dropdown` | `options` (list or comma-separated), `value` | `background`, `color`, `borderColor`, `fontSize`, `borderRadius` |

Icon props use canonical names: `add`, `home`, `settings`, `favorite`, `star`,
`check`, `close`, `edit`, `delete`, `search`, `menu`, `notifications`,
`arrow_forward`, `person`. Each generator maps them to the target's native
icon set (or an inline Material-style SVG path for React).

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Delete` / `Backspace` | Delete selected widget |
| `Ctrl/Cmd + D` | Duplicate selected widget |
| `Ctrl/Cmd + Z` | Undo |
| `Ctrl/Cmd + Shift + Z` or `Ctrl/Cmd + Y` | Redo |
| `Arrow keys` | Nudge 1px |
| `Shift + Arrow keys` | Nudge 10px |
| `Esc` | Deselect |

Shortcuts are ignored while typing in an input, select, or other editable
field.

## API

### `POST /api/generate`

Request body:

```json
{
  "target": "flet",
  "canvas_width": 390,
  "canvas_height": 844,
  "components": [
    {
      "id": "c1",
      "type": "Switch",
      "x": 24,
      "y": 32,
      "width": 64,
      "height": 36,
      "props": { "value": true, "activeColor": "#185de0" }
    }
  ]
}
```

- `target` is one of `kivy`, `react`, `flutter`, `flet`.
- Component `type` is one of `Button`, `TextField`, `Label`, `Rectangle`,
  `Switch`, `Checkbox`, `Slider`, `ProgressBar`, `Image`, `Card`,
  `FloatingActionButton`, `Avatar`, `Divider`, `Icon`, `Dropdown`.
- `canvas_width` and `canvas_height` are optional (default 390 × 844, range
  100–10000). Geometry is clamped to the supplied canvas size. The standalone
  editor sends its current canvas dimensions when generating.
- `name` is optional and used for archive naming and the embedded design JSON.

Response:

```json
{
  "target": "flet",
  "files": { "main.py": "..." }
}
```

Output files: `kivy` → `main.py`, `react` → `App.jsx`, `flutter` →
`main.dart`, `flet` → `main.py`.

### `POST /api/generate/archive`

Same request body as `/api/generate`. Returns an `application/zip` project archive:

- **Kivy / Flet** — `main.py`, `requirements.txt`, `README.md`,
  `seeui.design.json`
- **React** — `package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`,
  `src/index.css`, `vite.config.js`, `.gitignore`, `README.md`,
  `seeui.design.json`
- **Flutter** — `pubspec.yaml`, `lib/main.dart`, `.gitignore`, `README.md`,
  `seeui.design.json`

### Templates

- `GET /api/templates` — list starter template summaries
- `GET /api/templates/{id}` — load a template (`login`, `dashboard`, `profile`)
  with `canvas_width`, `canvas_height`, and `components`

### Projects

- `POST /api/projects` — create or update a project.
- `GET /api/projects` — list saved projects.
- `GET /api/projects/{id}` — load one project.
- `DELETE /api/projects/{id}` — delete a project and its versions/shares.
- `GET /api/projects/{id}/versions` — list saved version snapshots.
- `GET /api/projects/{id}/versions/{version}` — load a version snapshot.
- `POST /api/projects/{id}/versions/{version}/restore` — restore into the live project.
- `POST /api/projects/{id}/share` — create a public read-only share link.
- `GET /api/projects/shares/{share_id}` — fetch a shared project.

Projects, versions, and shares are stored in SQLite under `SEEUI_DATA_DIR`
(default `backend/.data`). The browser editor keeps `localStorage` as an
offline fallback and JSON export/import remains available.

## Generated code notes

- **Kivy** (`main.py`) — uses `MDApp`, `FloatLayout`, `MDRaisedButton`,
  `MDTextField`, `MDLabel` helpers, `MDSwitch`, `MDCheckbox`, `MDSlider`,
  `MDProgressBar`, `FitImage`, `MDCard`, `MDFloatingActionButton`, `MDIcon`,
  `Spinner`, and a custom `Rectangle` widget. Run with
  `pip install "kivy>=2.3.0,<3" kivymd==1.2.0` then `python main.py`. Canvas X/Y is top-left
  based; the generator converts Y to Kivy's bottom-left origin and sets
  `Window.size` to the design canvas width and height.
- **React** (`App.jsx`) — a self-contained React component using inline styles,
  inline SVG icons, semantic elements (`main`, `header`, `section`, `p`, `a`),
  and ARIA roles/labels/values for accessible controls, with absolute
  positioning inside a container sized to the design canvas. Paste it into a
  React project as `src/App.jsx`.
- **Flutter** (`main.dart`) — a `MaterialApp` with a `Stack` of
  `Positioned` widgets (`ElevatedButton`, `TextField`, `Switch`, `Checkbox`,
  `Slider`, `LinearProgressIndicator`, `Image.network`, `Card`, `Center`,
  `Icon`, `DropdownButton`, and more). Use Flutter 3.35+ and add `url_launcher` for URL actions. The ZIP includes that dependency.
- **Flet** (`main.py`) — a Python Flet 1.x app with an `ft.Stack` sized to the
  design canvas containing positioned `ft.Button`, `ft.TextField`, `ft.Switch`,
  `ft.Checkbox`, `ft.Slider`, `ft.ProgressBar`, `ft.Image`, `ft.Card`,
  `ft.FloatingActionButton`, `ft.CircleAvatar`, `ft.Divider`, `ft.Icon`, and
  `ft.Dropdown` controls. Run with `pip install flet` then `python main.py`.

All targets use the same top-left canvas coordinates and the session's canvas
width/height. Generated sources are normalized for line endings, trailing
whitespace, and a final newline. Invalid colors fall back to safe defaults,
numeric props are clamped/sanitized, dropdown options are deduplicated, and
text is escaped for each target language.

## Current limitations / roadmap

- Each design exports one screen. URL actions support external navigation.
  In-app routing, nested stacks and application data bindings are outside the
  current design format. Preview control values reset on exit.
- Browser projects remain in `localStorage` when the backend is unavailable;
  save again when connected to persist them on the server.
- The starter template and widget catalogue is intentionally small compared with
  larger commercial builders (no chart/table/map plugins).
- Code handoff is MCP-driven: `get_approved_code` returns approved files and
  the agent writes them; there is no server-side commit or filesystem write
  tool.
- Live sessions support one backend worker (JSON files + in-process
  WebSocket broadcast); multi-replica coordination is not implemented.
- Owner and viewer access applies to the whole installation. Share links
  open read-only snapshots. Per-project permissions are unavailable.
- Icon choices come from the shared 14-icon canonical set.

## License

GPL-3.0 — see [LICENSE](LICENSE).
