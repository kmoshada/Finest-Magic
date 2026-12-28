"""Starter templates shared by the REST API, MCP server, and browser editor."""

from __future__ import annotations

from typing import Any

from app.models import Component
from app.widgets import build_component

_TEMPLATE_DEFS: dict[str, dict[str, Any]] = {
    "login": {
        "id": "login",
        "name": "Login screen",
        "description": (
            "A responsive sign-in form with logo mark, email and password fields, "
            "remember-me checkbox, submit button, and helper links."
        ),
        "category": "responsive",
        "canvas_width": 390,
        "canvas_height": 844,
        "widgets": [
            (
                "login-logo",
                "Rectangle",
                155,
                120,
                80,
                80,
                {"background": "#185de0", "borderRadius": 24},
            ),
            (
                "login-title",
                "Label",
                80,
                230,
                230,
                40,
                {"text": "Welcome back", "color": "#18212e", "fontSize": 28},
            ),
            (
                "login-subtitle",
                "Label",
                95,
                276,
                200,
                24,
                {"text": "Sign in to continue", "color": "#54647b", "fontSize": 14},
            ),
            (
                "login-email",
                "TextField",
                32,
                330,
                326,
                52,
                {
                    "placeholder": "Email address",
                    "background": "#edf2f8",
                    "color": "#203047",
                    "borderColor": "#93a2b8",
                    "fontSize": 15,
                    "borderRadius": 10,
                },
            ),
            (
                "login-password",
                "TextField",
                32,
                398,
                326,
                52,
                {
                    "placeholder": "Password",
                    "background": "#edf2f8",
                    "color": "#203047",
                    "borderColor": "#93a2b8",
                    "fontSize": 15,
                    "borderRadius": 10,
                },
            ),
            (
                "login-remember",
                "Checkbox",
                32,
                472,
                190,
                32,
                {
                    "label": "Remember me",
                    "checked": True,
                    "activeColor": "#185de0",
                    "color": "#203047",
                    "fontSize": 14,
                },
            ),
            (
                "login-submit",
                "Button",
                32,
                524,
                326,
                52,
                {
                    "label": "Sign in",
                    "action": "message",
                    "message": "Preview only. Connect an account service to sign in.",
                    "background": "#185de0",
                    "color": "#ffffff",
                    "fontSize": 17,
                    "borderRadius": 10,
                },
            ),
            (
                "login-forgot",
                "Label",
                135,
                598,
                150,
                24,
                {"text": "Forgot password?", "color": "#145ad6", "fontSize": 13},
            ),
            (
                "login-divider",
                "Divider",
                32,
                648,
                326,
                24,
                {"color": "#d4dce8", "thickness": 1},
            ),
            (
                "login-signup",
                "Label",
                70,
                688,
                260,
                24,
                {
                    "text": "Don't have an account? Sign up",
                    "color": "#54647b",
                    "fontSize": 13,
                },
            ),
        ],
    },
    "dashboard": {
        "id": "dashboard",
        "name": "Analytics dashboard",
        "description": (
            "A desktop dashboard with a sidebar, three KPI cards, a bar chart panel, "
            "recent-orders cards, and a floating action button."
        ),
        "category": "desktop",
        "canvas_width": 1440,
        "canvas_height": 900,
        "widgets": [
            (
                "dash-sidebar",
                "Rectangle",
                0,
                0,
                240,
                900,
                {"background": "#f3f5f8", "borderRadius": 0},
            ),
            (
                "dash-brand",
                "Label",
                28,
                30,
                180,
                36,
                {"text": "Finest-Magic", "color": "#18212e", "fontSize": 24},
            ),
            (
                "dash-nav-dashboard",
                "Label",
                28,
                112,
                180,
                28,
                {"text": "Dashboard", "color": "#145ad6", "fontSize": 16},
            ),
            (
                "dash-nav-orders",
                "Label",
                28,
                154,
                180,
                28,
                {"text": "Orders", "color": "#54647b", "fontSize": 16},
            ),
            (
                "dash-nav-customers",
                "Label",
                28,
                196,
                180,
                28,
                {"text": "Customers", "color": "#54647b", "fontSize": 16},
            ),
            (
                "dash-nav-settings",
                "Label",
                28,
                238,
                180,
                28,
                {"text": "Settings", "color": "#54647b", "fontSize": 16},
            ),
            (
                "dash-heading",
                "Label",
                280,
                30,
                420,
                38,
                {"text": "Analytics overview", "color": "#18212e", "fontSize": 26},
            ),
            (
                "dash-subheading",
                "Label",
                280,
                72,
                300,
                22,
                {"text": "Last 30 days", "color": "#54647b", "fontSize": 13},
            ),
            (
                "dash-kpi-revenue",
                "Card",
                280,
                118,
                340,
                130,
                {
                    "title": "$48.2k",
                    "subtitle": "Revenue · +12% vs last month",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 22,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-kpi-orders",
                "Card",
                644,
                118,
                340,
                130,
                {
                    "title": "1,284",
                    "subtitle": "Orders · +8% vs last month",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 22,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-kpi-conversion",
                "Card",
                1008,
                118,
                392,
                130,
                {
                    "title": "3.6%",
                    "subtitle": "Conversion · -0.4% vs last month",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 22,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-chart-panel",
                "Rectangle",
                280,
                280,
                704,
                340,
                {"background": "#edf2f8", "borderRadius": 16},
            ),
            (
                "dash-chart-title",
                "Label",
                304,
                300,
                260,
                26,
                {"text": "Revenue by day", "color": "#203047", "fontSize": 16},
            ),
            (
                "dash-bar-1",
                "Rectangle",
                330,
                510,
                40,
                80,
                {"background": "#144ab0", "borderRadius": 6},
            ),
            (
                "dash-bar-2",
                "Rectangle",
                390,
                460,
                40,
                130,
                {"background": "#144ab0", "borderRadius": 6},
            ),
            (
                "dash-bar-3",
                "Rectangle",
                450,
                480,
                40,
                110,
                {"background": "#144ab0", "borderRadius": 6},
            ),
            (
                "dash-bar-4",
                "Rectangle",
                510,
                410,
                40,
                180,
                {"background": "#185de0", "borderRadius": 6},
            ),
            (
                "dash-bar-5",
                "Rectangle",
                570,
                440,
                40,
                150,
                {"background": "#185de0", "borderRadius": 6},
            ),
            (
                "dash-bar-6",
                "Rectangle",
                630,
                370,
                40,
                220,
                {"background": "#145ad6", "borderRadius": 6},
            ),
            (
                "dash-bar-7",
                "Rectangle",
                690,
                400,
                40,
                190,
                {"background": "#145ad6", "borderRadius": 6},
            ),
            (
                "dash-bar-8",
                "Rectangle",
                750,
                340,
                40,
                250,
                {"background": "#0588ad", "borderRadius": 6},
            ),
            (
                "dash-bar-9",
                "Rectangle",
                810,
                380,
                40,
                210,
                {"background": "#0588ad", "borderRadius": 6},
            ),
            (
                "dash-orders-card",
                "Card",
                1008,
                280,
                392,
                340,
                {
                    "title": "Recent orders",
                    "subtitle": "1284 orders this month across all channels",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 18,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-activity-card",
                "Card",
                280,
                650,
                704,
                210,
                {
                    "title": "Team activity",
                    "subtitle": "3 designers · 12 screens exported this week",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 18,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-channel-card",
                "Card",
                1008,
                650,
                392,
                210,
                {
                    "title": "Top channel",
                    "subtitle": "Web 62% · App 26% · Store 12%",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 18,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "dash-fab",
                "FloatingActionButton",
                1352,
                802,
                56,
                56,
                {"icon": "add", "background": "#185de0", "color": "#ffffff", "borderRadius": 16},
            ),
        ],
    },
    "profile": {
        "id": "profile",
        "name": "Profile & settings",
        "description": (
            "A responsive profile screen with cover banner, avatar, stat card, settings "
            "switches, a display-name field, and save/sign-out actions."
        ),
        "category": "responsive",
        "canvas_width": 390,
        "canvas_height": 844,
        "widgets": [
            (
                "profile-cover",
                "Rectangle",
                0,
                0,
                390,
                180,
                {"background": "#185de0", "borderRadius": 0},
            ),
            (
                "profile-avatar",
                "Avatar",
                155,
                130,
                80,
                80,
                {
                    "initials": "KM",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "fontSize": 28,
                },
            ),
            (
                "profile-name",
                "Label",
                95,
                228,
                200,
                30,
                {"text": "K.M. Oshanda", "color": "#18212e", "fontSize": 22},
            ),
            (
                "profile-role",
                "Label",
                120,
                262,
                150,
                22,
                {"text": "Product Designer", "color": "#54647b", "fontSize": 13},
            ),
            (
                "profile-stats",
                "Card",
                24,
                306,
                342,
                96,
                {
                    "title": "128 Projects",
                    "subtitle": "24 updated this month",
                    "background": "#edf2f8",
                    "color": "#18212e",
                    "subtitleColor": "#54647b",
                    "fontSize": 18,
                    "borderRadius": 16,
                    "elevation": 2,
                },
            ),
            (
                "profile-notifications-label",
                "Label",
                24,
                430,
                220,
                30,
                {"text": "Notifications", "color": "#203047", "fontSize": 15},
            ),
            (
                "profile-notifications-switch",
                "Switch",
                310,
                430,
                56,
                32,
                {
                    "value": True,
                    "activeColor": "#185de0",
                    "inactiveColor": "#93a2b8",
                    "thumbColor": "#18212e",
                },
            ),
            (
                "profile-dark-label",
                "Label",
                24,
                486,
                220,
                30,
                {"text": "Dark mode", "color": "#203047", "fontSize": 15},
            ),
            (
                "profile-dark-switch",
                "Switch",
                310,
                486,
                56,
                32,
                {
                    "value": True,
                    "activeColor": "#0588ad",
                    "inactiveColor": "#93a2b8",
                    "thumbColor": "#18212e",
                },
            ),
            (
                "profile-autosave-label",
                "Label",
                24,
                542,
                220,
                30,
                {"text": "Auto-save drafts", "color": "#203047", "fontSize": 15},
            ),
            (
                "profile-autosave-switch",
                "Switch",
                310,
                542,
                56,
                32,
                {
                    "value": False,
                    "activeColor": "#185de0",
                    "inactiveColor": "#93a2b8",
                    "thumbColor": "#18212e",
                },
            ),
            (
                "profile-divider",
                "Divider",
                24,
                592,
                342,
                24,
                {"color": "#d4dce8", "thickness": 1},
            ),
            (
                "profile-name-field",
                "TextField",
                24,
                626,
                342,
                50,
                {
                    "placeholder": "Display name",
                    "background": "#edf2f8",
                    "color": "#203047",
                    "borderColor": "#93a2b8",
                    "fontSize": 15,
                    "borderRadius": 10,
                },
            ),
            (
                "profile-email-updates",
                "Checkbox",
                24,
                690,
                220,
                32,
                {
                    "label": "Email updates",
                    "checked": True,
                    "activeColor": "#185de0",
                    "color": "#203047",
                    "fontSize": 14,
                },
            ),
            (
                "profile-save",
                "Button",
                24,
                738,
                342,
                48,
                {
                    "label": "Save changes",
                    "background": "#185de0",
                    "color": "#ffffff",
                    "fontSize": 16,
                    "borderRadius": 10,
                },
            ),
            (
                "profile-signout",
                "Button",
                24,
                794,
                342,
                34,
                {
                    "label": "Sign out",
                    "background": "#f6f8fb",
                    "color": "#b82731",
                    "fontSize": 13,
                    "borderRadius": 10,
                },
            ),
        ],
    },
}

TEMPLATE_IDS = tuple(_TEMPLATE_DEFS.keys())


def _build_template(template_id: str) -> dict[str, Any]:
    definition = _TEMPLATE_DEFS[template_id]
    width = float(definition["canvas_width"])
    height = float(definition["canvas_height"])
    components: list[Component] = []
    for widget_id, widget_type, x, y, w, h, props in definition["widgets"]:
        props = _responsive_props(
            template_id,
            widget_id,
            props,
            x=x,
            width=w,
            canvas_width=width,
        )
        components.append(
            build_component(
                widget_type,
                x=x,
                y=y,
                width=w,
                height=h,
                props=props,
                component_id=widget_id,
                canvas_width=width,
                canvas_height=height,
            )
        )
    return {
        "id": definition["id"],
        "name": definition["name"],
        "description": definition["description"],
        "category": definition["category"],
        "canvas_width": width,
        "canvas_height": height,
        "component_count": len(components),
        "components": components,
    }


def _responsive_props(
    template_id: str,
    widget_id: str,
    props: dict[str, Any],
    *,
    x: float,
    width: float,
    canvas_width: float,
) -> dict[str, Any]:
    """Add layout constraints while preserving the template's reference frame.

    Templates keep their original canvas size for predictable exports. These
    constraints let Preview and every generator adapt the same design at
    mobile, tablet and desktop widths.
    """
    result = dict(props)
    margin = 24 if template_id != "dashboard" else 280
    if x == 0 or (
        template_id != "dashboard" and width >= canvas_width * 0.75
    ) or width >= canvas_width - margin * 2:
        result.setdefault("horizontal", "stretch")
    elif x + width >= canvas_width - margin:
        result.setdefault("horizontal", "right")
    elif abs((x + width / 2) - canvas_width / 2) <= canvas_width * 0.08:
        result.setdefault("horizontal", "center")

    if template_id == "dashboard":
        stack_groups = {
            "dash-kpi-revenue": ("dash-kpis", "auto", 16, 700),
            "dash-kpi-orders": ("dash-kpis", "auto", 16, 700),
            "dash-kpi-conversion": ("dash-kpis", "auto", 16, 700),
            "dash-chart-panel": ("dash-main", "auto", 24, 700),
            "dash-orders-card": ("dash-main", "auto", 24, 700),
            "dash-activity-card": ("dash-footer", "auto", 24, 700),
            "dash-channel-card": ("dash-footer", "auto", 24, 700),
        }
        group = stack_groups.get(widget_id)
        if group:
            group_id, stack, gap, breakpoint = group
            result.update(
                {
                    "__groupId": group_id,
                    "stack": stack,
                    "gap": gap,
                    "breakpoint": breakpoint,
                }
            )
    return result


def get_template_catalog() -> list[dict[str, Any]]:
    """Return lightweight template summaries (without component payloads)."""
    catalog: list[dict[str, Any]] = []
    for template_id in TEMPLATE_IDS:
        template = _build_template(template_id)
        template.pop("components")
        catalog.append(template)
    return catalog


def get_template(template_id: str) -> dict[str, Any]:
    """Return a full template including components, or raise ``ValueError``."""
    if template_id not in _TEMPLATE_DEFS:
        raise ValueError(
            f"Unknown template {template_id!r}. Choose one of: {', '.join(TEMPLATE_IDS)}"
        )
    return _build_template(template_id)
