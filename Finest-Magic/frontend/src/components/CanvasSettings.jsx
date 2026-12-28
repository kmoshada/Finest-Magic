import { useEffect, useState } from 'react';
import { CANVAS_PRESETS, SNAP_GRID, TARGETS, clampCanvasDimension } from '../lib/constants';
import { Glyph } from './Glyph';

function TargetMark({ id }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
      {id === 'react' && (
        <g stroke="#0787b3" strokeWidth="1.4" fill="none">
          {[0, 60, 120].map((angle) => (
            <ellipse
              key={angle}
              transform={'rotate(' + angle + ' 12 12)'}
              cx="12"
              cy="12"
              rx="11"
              ry="4"
            />
          ))}
          <circle cx="12" cy="12" r="1.7" fill="#0787b3" />
        </g>
      )}
      {id === 'flutter' && (
        <>
          <path fill="#32b9ef" d="M2 13 14 1h7L6 17zm6 5 7-7h7L12 21z" />
          <path fill="#125ea5" d="m8 18 4-4 9 9h-8z" />
        </>
      )}
      {id === 'kivy' && (
        <g fill="#202d3b">
          <path d="M3 3h7v7H3zm8 8L21 1v9l-5 5zM3 11h7l11 11h-9L3 13z" />
          <path fill="#7d8b98" d="M3 15v7h7z" />
        </g>
      )}
      {id === 'flet' && (
        <>
          <path fill="#eb475c" d="M3 6 15 1l6 3-12 6v12l-6-3z" />
          <path fill="#0a9e9f" d="m10 11 11-6v6l-11 6z" />
        </>
      )}
    </svg>
  );
}

export function CanvasSettings({ width, height, onSize, snap, onSnap, target, onTarget, compact }) {
  const [w, setW] = useState(width);
  const [h, setH] = useState(height);
  useEffect(() => {
    setW(width);
    setH(height);
  }, [width, height]);
  const current = CANVAS_PRESETS.find((p) => p.width === width && p.height === height);
  const apply = (event) => {
    event.preventDefault();
    const nextW = clampCanvasDimension(w || width, width);
    const nextH = clampCanvasDimension(h || height, height);
    setW(nextW);
    setH(nextH);
    onSize(nextW, nextH);
  };
  return (
    <>
      <section className="settings-block">
        <h3>Canvas</h3>
        <form onSubmit={apply} noValidate>
          <label className="field">
            <span className="field-label">Preset</span>
            <div className="device-select">
              <Glyph name={current?.id.startsWith('mobile') ? 'phone' : 'frame'} />
              <select
                aria-label="Canvas presets"
                className="input"
                value={current?.id || ''}
                onChange={(event) => {
                  const preset = CANVAS_PRESETS.find((item) => item.id === event.target.value);
                  if (preset) onSize(preset.width, preset.height);
                }}
              >
                <option value="" disabled>
                  Custom
                </option>
                {CANVAS_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </label>
          <div className="field-grid">
            {[
              ['Width', w, setW],
              ['Height', h, setH],
            ].map(([label, value, change]) => (
              <label key={label} className="field">
                <span className="field-label">{label}</span>
                <span className="dimension">
                  <input
                    className="input"
                    aria-label={'Canvas ' + label.toLowerCase()}
                    type="number"
                    min={100}
                    max={10000}
                    value={value}
                    onChange={(event) => change(event.target.value)}
                  />
                  <span>px</span>
                </span>
              </label>
            ))}
          </div>
          <button type="submit" className="btn btn-ghost apply-size" aria-label="Apply">
            Apply size
          </button>
        </form>
        <label className="snap-toggle">
          <Glyph name="grid" /> Snap to grid <span>{SNAP_GRID} px</span>
          <input
            type="checkbox"
            aria-label="Snap to grid"
            checked={snap}
            onChange={(e) => onSnap(e.target.checked)}
          />
        </label>
      </section>
      <section className="settings-block">
        <h3>Export target</h3>
        <div className="target-picker" role="group" aria-label="Code generation target">
          {TARGETS.map((item) => (
            <button
              type="button"
              key={item.id}
              className="target-pill"
              onClick={() => onTarget(item.id)}
              title={item.description}
              aria-pressed={item.id === target}
            >
              <TargetMark id={item.id} />
              {item.label}
            </button>
          ))}
        </div>
      </section>
      {!compact && (
        <section className="settings-block">
          <h3>
            Shortcuts <Glyph name="keyboard" size={18} />
          </h3>
          <ul className="shortcut-list">
            {[
              ['Undo', 'Ctrl Z'],
              ['Redo', 'Ctrl Shift Z'],
              ['Duplicate', 'Ctrl D'],
              ['Group', 'Ctrl G'],
              ['Delete', 'Del'],
              ['Zoom in / out', 'Ctrl +/−'],
            ].map(([action, keys]) => (
              <li key={action}>
                {action}
                <span>
                  {keys.split(' ').map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
