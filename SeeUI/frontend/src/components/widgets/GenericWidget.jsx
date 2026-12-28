export function GenericWidget({ type, title, message, subtitle, label, items, color }) {
  const text = title || message || label || type.replace(/([a-z])([A-Z])/g, '$1 $2');
  return (
    <div className="generic-widget" style={{ color }}>
      <strong>{text}</strong>
      {subtitle && <small>{subtitle}</small>}
      {Array.isArray(items) && <small>{items.join('  •  ')}</small>}
      {message && title && <small>{message}</small>}
    </div>
  );
}
