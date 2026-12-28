# Contributing to Finest-Magic

The browser editor lives in `Finest-Magic/frontend`. The API, live sessions, MCP tools,
and four code generators live in `Finest-Magic/backend`. Follow the
[development setup](README.md#local-development) to run both.

## Try a design

Use **Projects → Import JSON** and choose one of these files.

- [Newsletter signup](examples/responsive-form.json) demonstrates a group that
  stacks below 600 px. In Preview, switch between mobile and desktop, type a
  sample address, and press Enter. The example displays a local message.
- [Reader settings](examples/settings.json) shows how to pin a switch to the
  right edge, stretch a slider, and open a web link.

## Change a widget

1. Keep the catalog in `backend/app/widgets.py` and editor defaults in
   `frontend/src/lib/constants.js` consistent. Paths here are relative to `Finest-Magic/`.
2. Update the renderer in `frontend/src/components/widgets/` and its fields in
   `PropertiesPanel.jsx`. For new types, register the model, toolbox, glyph,
   and widget renderer. Preserve older design JSON where possible.
3. Handle the widget in each file under `backend/app/generators/`. Use the
   language-specific escaping helpers for all user text. Check narrow and wide
   previews and compare the output with each affected export.
4. Include a small sample or a regression test for behavior changes. Check
   keyboard navigation, visible focus, control names and text contrast for UI
   changes. Include screenshots of visual changes in your pull request.

## Run checks

From `Finest-Magic/backend` run the following commands.

```sh
uv sync --frozen
uv run pytest -q
uv run ruff check .
```

From `Finest-Magic/frontend` run these commands.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The browser suite uses Chrome and launches local services on ports 3000 and
8000. Use a disposable workspace for browser tests because they save projects.
You can set `E2E_BROWSER_CHANNEL` or point `E2E_BASE_URL` to an isolated instance.

Report bugs with the steps to reproduce, what you expected, and the browser,
target, and installation method. Remove private content and credentials from
any example or log you share.
