import { useState } from 'react';
import { webAddress } from '../lib/layout';
import { WidgetRenderer } from './WidgetRenderer';

export function PreviewWidget({ item }) {
  const { type, props: p } = item;
  const [value, setValue] = useState(p.value);
  const [checked, setChecked] = useState(p.checked ?? true);
  const label = p.accessibilityLabel || p.label || p.text || p.placeholder || p.icon || type;
  const activate = () => {
    if (p.action === 'message' && p.message) window.alert(p.message);
    const url = webAddress(p.url || p.href);
    if (url && (p.action === 'url' || (type === 'Link' && !p.action))) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };
  const style = {
    color: p.color,
    fontSize: p.fontSize,
    background: p.background,
    borderRadius: p.borderRadius,
    border: '1px solid ' + (p.borderColor || 'transparent'),
    padding: '0 12px',
  };
  if (['TextField', 'TextArea', 'SearchBar'].includes(type)) {
    const Input = type === 'TextArea' ? 'textarea' : 'input';
    return (
      <Input
        style={style}
        placeholder={p.placeholder}
        aria-label={label}
        onKeyDown={(e) => {
          if (type !== 'TextArea' && e.key === 'Enter') activate();
        }}
      />
    );
  }
  if (type === 'Dropdown') {
    const options = Array.isArray(p.options) ? p.options : String(p.options || '').split(',');
    return (
      <select style={style} aria-label={label} defaultValue={p.value}>
        {options.map((option, i) => (
          <option key={i}>{option}</option>
        ))}
      </select>
    );
  }
  if (type === 'Slider') {
    return (
      <input
        type="range"
        style={{ accentColor: p.activeColor }}
        min={p.min}
        max={p.max}
        defaultValue={value}
        aria-label={label}
      />
    );
  }
  if (['Switch', 'Checkbox', 'RadioButton'].includes(type)) {
    const active = type === 'Switch' ? value : checked;
    return (
      <button
        className="preview-control"
        aria-label={label}
        aria-pressed={Boolean(active)}
        onClick={() => (type === 'Switch' ? setValue(!value) : setChecked(!checked))}
      >
        <WidgetRenderer type={type} props={{ ...p, value, checked }} />
      </button>
    );
  }
  if (['Button', 'FloatingActionButton', 'Link'].includes(type)) {
    return (
      <button className="preview-control" aria-label={label} onClick={activate}>
        <WidgetRenderer type={type} props={p} />
      </button>
    );
  }
  return <WidgetRenderer type={type} props={p} />;
}
