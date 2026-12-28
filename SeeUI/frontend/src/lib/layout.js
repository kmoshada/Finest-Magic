// The saved canvas is the reference frame. Preview resizing never mutates it.
export function layoutAt(components, base, width) {
  const visible = components.filter((c) => !c.props.__hidden);
  const groups = new Map();
  for (const item of visible) {
    const group = item.props.__groupId;
    if (!group || !['row', 'column', 'auto'].includes(item.props.stack)) continue;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(item);
  }
  const result = new Map();
  for (const members of groups.values()) {
    const { stack, gap = 12, breakpoint = 600 } = members[0].props;
    const column = stack === 'column' || (stack === 'auto' && width < breakpoint);
    const pad = Math.min(width / 4, ...members.map((item) => item.x));
    const spacing = Math.min(Math.max(0, Number(gap) || 0), width / (2 * members.length));
    const size = column
      ? width - 2 * pad
      : (width - 2 * pad - spacing * (members.length - 1)) / members.length;
    let y = Math.min(...members.map((item) => item.y));
    members.forEach((item, index) => {
      result.set(item, {
        ...item,
        x: column ? pad : pad + index * (size + spacing),
        y,
        width: size,
      });
      if (column) y += item.height + spacing;
    });
  }
  return visible.map((item) => {
    if (result.has(item)) return result.get(item);
    const mode = item.props.horizontal;
    if (!mode || mode === 'fixed') return item;
    const delta = width - base;
    const size = Math.min(width, Math.max(1, item.width + (mode === 'stretch' ? delta : 0)));
    const offset = mode === 'right' ? delta : mode === 'center' ? delta / 2 : 0;
    return { ...item, width: size, x: Math.max(0, Math.min(width - size, item.x + offset)) };
  });
}

export function webAddress(value) {
  try {
    if (typeof value !== 'string' || /[\\\x00-\x1f]/.test(value) || !/^https?:\/\//i.test(value))
      return null;
    const url = new URL(value);
    return url.hostname && url.port !== '0' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
