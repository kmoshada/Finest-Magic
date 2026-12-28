const paths = {
  undo: 'M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12',
  redo: 'm15 5 5 5-5 5m5-5H10a6 6 0 0 0 0 12',
  templates: 'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2zM3 9h18M10 9v12',
  folder: 'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM2 10h20',
  play: 'M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
  widgets: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  settings: 'M3 6h4m4 0h10M3 17h10m4 0h4M7 3h4v6H7zm6 11h4v6h-4z',
  left: 'M3 4h18v16H3zM10 4v16',
  right: 'M3 4h18v16H3zM14 4v16',
  down: 'm6 9 6 6 6-6',
  close: 'm6 6 12 12M18 6 6 18',
  frame: 'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5',
  phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 17h2',
  keyboard: 'M2 5h20v14H2zM6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 15h8',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  grid: 'M8 3v18M16 3v18M3 8h18M3 16h18',
  Button: 'M10 18H5q-3 0-3-3V9q0-3 3-3h14q3 0 3 3v4M6 12h4m3 1 8 3-3 1 2 3-2 1-2-3-2 2z',
  Label: 'M5 7V4h14v3M12 4v16m-4 0h8',
  TextField: 'M8 6H4q-2 0-2 2v8q0 2 2 2h4m8 0h4q2 0 2-2V8q0-2-2-2h-4M10 3h4m-2 0v18m-2 0h4',
  TextArea: 'M3 4h18v16H3zM7 9h10M7 13h6m3 4 2-2',
  Image:
    'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2zM3 17l5-5 4 4 4-6 5 6M11 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  Icon: 'm12 2 3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',
  Rectangle: 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2z',
  Circle: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
  Switch: 'M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6Zm10.5 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  Checkbox: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM7 12l3 3 7-7',
  RadioButton: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  Slider: 'M2 12h9m7 0h4m-4 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
  Dropdown: 'M2 5h20v14H2zM6 12h4m4-1 2 2 2-2',
  ProgressBar: 'M2 9h20v6H2zM5 12h8',
  Link: 'M10 13a5 5 0 0 1 1-6l3-3a5 5 0 0 1 7 7l-2 2M14 11a5 5 0 0 1-1 6l-3 3a5 5 0 0 1-7-7l2-2',
  Divider: 'M2 12h20M12 3v4m0 10v4',
  Card: 'M3 4h18v16H3zM3 10h18M6 14h7',
  Avatar: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  FloatingActionButton: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12h8m-4-4v8',
  AppBar: 'M2 6h20v12H2zM5 10h4m-4 4h4m5-2h5',
  Badge: 'M3 3h9l10 10-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  Alert: 'M12 3 1 21h22zM12 10v4m0 3v.3',
};

export function Glyph({ name, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name === 'SearchBar' ? 'search' : name] || paths.widgets} />
    </svg>
  );
}
