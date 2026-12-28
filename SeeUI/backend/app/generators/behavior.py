"""Compile editor properties to safe, typed layout and action data for every target."""

from collections import defaultdict
from urllib.parse import urlsplit

from app.generators.utils import bounded, number
from app.models import Component


def action(component: Component) -> tuple[str, str]:
    props = component.props
    kind = props.get("action", "url" if component.type == "Link" else "none")
    if kind == "message" and props.get("message"):
        return "message", str(props["message"])
    if kind == "url":
        url = str(props.get("url") or props.get("href") or "")
        try:
            parsed = urlsplit(url)
            if (
                url.lower().startswith(("http://", "https://"))
                and parsed.scheme in ("http", "https")
                and parsed.hostname
                and parsed.port != 0
                and not parsed.username
                and not parsed.password
                and "\\" not in url
                and not any(ord(char) < 32 for char in url)
            ):
                return "url", url
        except ValueError:
            pass
    return "none", ""


def prepare(components: list[Component], width: float, height: float) -> list[Component]:
    """Attach numeric layout parameters to copies, never trusting imported internal keys."""
    visible = []
    groups = defaultdict(list)
    for item in components:
        if item.props.get("__hidden"):
            continue
        props = item.props.copy()
        props.pop("__frame", None)
        w = bounded(item.width, 100, 1, width)
        h = bounded(item.height, 40, 1, height)
        x = bounded(item.x, 0, 0, width - w)
        y = bounded(item.y, 0, 0, height - h)
        mode = props.get("horizontal")
        if mode in ("right", "center", "stretch"):
            factor = 1 if mode == "right" else 0.5 if mode == "center" else 0
            props["__frame"] = (x, y, w, h, factor, int(mode == "stretch"))
        group = props.get("__groupId")
        copy = item.model_copy(update={"props": props, "x": x, "y": y, "width": w, "height": h})
        if isinstance(group, str) and group and props.get("stack") in ("column", "row", "auto"):
            groups[group].append(copy)
        visible.append(copy)
    for group in groups.values():
        props = group[0].props
        stack = props["stack"]
        gap = bounded(props.get("gap"), 12, 0, 500)
        threshold = bounded(props.get("breakpoint"), 600, 100, 10000)
        threshold = {"row": 0, "column": -1, "auto": threshold}[stack]
        x = min(item.x for item in group)
        y = min(item.y for item in group)
        offset = 0
        for i, item in enumerate(group):
            item.props["__frame"] = (
                x,
                y,
                item.width,
                item.height,
                0,
                0,
                i,
                len(group),
                gap,
                threshold,
                offset,
            )
            offset += number(item.height, 40)
    return visible


# The same standalone solver ships with the two Python targets.
PYTHON_LAYOUT = """
def frame(view, x, y, width, height, anchor, stretch, index=0, count=0,
          gap=0, threshold=0, offset=0):
    if count:
        pad = min(view / 4, x)
        gap = min(gap, view / (2 * count))
        available = view - 2 * pad
        if threshold < 0 or view < threshold:
            return pad, y + offset + index * gap, available, height
        size = (available - gap * (count - 1)) / count
        return pad + index * (size + gap), y, size, height
    delta = view - CANVAS_WIDTH
    size = min(view, max(1, width + delta * stretch))
    return max(0, min(view - size, x + anchor * delta)), y, size, height

"""
