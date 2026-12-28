---
name: seeui-live-design
description: Create or edit a live Finest-Magic canvas through MCP, add responsive layouts and interactions, and retrieve approved React, Flutter, Kivy or Flet code. Use for Finest-Magic design requests, follow-up edits to a live session, and exports from that session.
---

# Finest-Magic live design

Use the connected Finest-Magic MCP server to edit the canvas the user can see.
For work on the editor's own source code, use the repository workflow.

## Open the right canvas

1. Start each design request with `open_ui_session`. For a follow-up, pass
   the known `session_id` so another user's active tab cannot redirect the
   edit. Without an ID, `open_ui_session()` reuses the active session or
   creates one if none exists. Use `new_session: true` only for a separate
   design the user requested.
2. **Use the returned `id` as `session_id` in subsequent calls.** Check
   `reused`, `name`, `target`, canvas dimensions and `components` before
   changing anything. If the session is missing or looks unrelated, use
   `list_sessions()` to locate the intended canvas. Resolve ambiguity with
   the user before editing.
3. Share the returned `live_url` as a clickable link. Docker and remote
   servers may leave the browser closed. If the user wants to watch, call
   `wait_for_viewer(session_id, timeout_seconds=30)` after sharing the link.
   On timeout, keep the same link and proceed unless asked to wait.

The default endpoint is `http://localhost:8000/mcp` (Streamable HTTP).
On shared installations, the browser's `owner` can edit and review, while
`viewer` has read-only access across the workspace. A connected viewer
may be unable to approve. MCP uses its own bearer token. Check the agent's
token configuration on a 401. If workspace login is enabled without
`SEEUI_MCP_TOKEN`, MCP returns 403. Keep credentials out of links and chat.

## Edit incrementally

- Read `list_widgets()` for the connected server's `widgets[type].fields`,
  `default_props`, icons, canvas limits and targets. Use supported fields.
  For a SeeUI-style design, use white surfaces, dark text and a solid blue
  accent such as `#185de0`. Preserve the user's existing style on edits.
- Creation options such as `target`, `name`, `canvas_width` and
  `canvas_height` do not change a reused session. Initial `widgets` require
  a new session. Use `set_target(session_id, target)` for `react`, `flutter`,
  `kivy` or `flet`. Use `set_canvas` only to change the saved design size.
  It clamps existing widgets to fit. Coordinates start at the top left.
  The default is 390 × 844 px, with each dimension from 100 to 10000 px.
- Add one section at a time. `add_widget` takes `widget_type` and optional
  `widget_id`. Each entry in `add_widgets` uses `type` and optional `id`.
  Put `x`, `y`, `width` and `height` at the top level of each widget.
  Put content, styles, layout and actions inside `props`.
- Refresh with `get_session(session_id)` after co-edits or an uncertain
  write. Check for existing IDs before retrying. Use `update_widget` with
  the component's `id` as `widget_id`. Send only changed fields. To remove a
  property, use `replace_props: true` with all properties to keep.
- Use `delete_widget` for individual removals. Reserve `clear_canvas` and
  `apply_template` for intentional replacements. Get template IDs from
  `list_templates()`. Applying one replaces all widgets, resizes the canvas
  and renames the session unless `rename: false`.

## Responsive layout and actions

Use the editor's **Preview** size selector to try different widths without
changing saved geometry. The editor shows free positions while Preview and
the four exports calculate responsive positions.

- For a single widget, set `horizontal` to `fixed` (default), `right`,
  `center` or `stretch`. Center moves with the canvas midpoint and keeps
  the original offset. Stretch preserves the side margins.
- For a stack, give every member the same nonempty `__groupId`, `stack`,
  `gap` and `breakpoint`. Use a distinct group ID for each stack. Members
  follow component order. A `row` shares the width equally, a `column`
  stacks vertically, and `auto` switches to a column **below** the breakpoint.
  Use `free` to keep a group in free positions. Gap defaults to 12 px and
  breakpoint to 600 px. Leave room below a stack for its tallest layout.
  Unrelated widgets stay at their own Y positions.
- Configure clicks on `Button`, `FloatingActionButton` and `Link`, or Enter
  on `TextField` and `SearchBar`. Use `action: "message"` with `message`,
  `action: "url"` with a complete HTTP(S) `url` without credentials, or
  `action: "none"` to disable. These actions display text or open an
  external page. They do not submit data to a backend or route between screens.

### Example — responsive signup demo

For a separate design, call
`open_ui_session(new_session=True, name="Newsletter", target="react")`.
Share its link and check the catalog. Pass this array as `widgets` to
`add_widgets` with the returned session ID.

```json
[
  {
    "id": "email", "type": "TextField",
    "x": 24, "y": 168, "width": 342, "height": 48,
    "props": {
      "placeholder": "Email address",
      "__groupId": "signup", "stack": "auto", "gap": 12, "breakpoint": 600,
      "action": "message", "message": "Thanks for trying the demo!"
    }
  },
  {
    "id": "subscribe", "type": "Button",
    "x": 24, "y": 228, "width": 342, "height": 48,
    "props": {
      "label": "Subscribe",
      "__groupId": "signup", "stack": "auto", "gap": 12, "breakpoint": 600,
      "action": "message", "message": "Thanks for trying the demo!"
    }
  }
]
```

At 390 px the button should sit 12 px below the input. At desktop width
they should share a row. In Preview, pressing Enter in the field and
clicking Subscribe should show the same message. For a follow-up label
change, reopen the known session and call
`update_widget(session_id, widget_id="subscribe", props={"label":"Join"})`.
This preserves the stack and action.

## Review and export

1. Check the latest components and target. `generate_code` provides a
   preview only. When ready for review, call
   `request_review(session_id, message="Try the form in Preview at phone and desktop sizes.")`
   with a message specific to the design. Then call
   `wait_for_review(session_id, timeout_seconds=50)`. If review is already
   pending, go straight to the wait call.
2. Handle the returned status in the same session.
   - **pending_review** — a timeout leaves the decision open. Continue
     waiting if requested, otherwise report the pending review with its
     link. The user can keep editing and approve the latest revision.
   - **rejected** — read `review_comment` before editing, since edits clear
     it. If the decision arrived before the wait and the call errors, read
     `get_session`. Apply feedback and request review again.
   - **approved** — call `get_approved_code(session_id)`. If the user
     requested an export, use only the returned `files` for the approved
     target. Preserve unrelated project work. A subsequent design, canvas
     or target edit clears approval and requires a new review.
3. MCP returns source files. The editor's project ZIP also includes the
   scaffold. For source-only integration, Kivy uses `kivy>=2.3.0,<3` and
   `kivymd==1.2.0`, Flet uses 1.x, and Flutter uses 3.35+ with
   `url_launcher` for URL actions. Check the destination project's
   dependencies and run the relevant build or tests when integrating.
