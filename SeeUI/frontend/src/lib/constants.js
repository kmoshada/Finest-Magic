import { clamp, newId } from './utils';

export const DEFAULT_CANVAS_WIDTH = 390;
export const DEFAULT_CANVAS_HEIGHT = 844;
export const MIN_CANVAS_SIZE = 100;
export const MAX_CANVAS_SIZE = 10000;
export const MIN_SIZE = 24;
export const SNAP_GRID = 8;
export const MIN_ZOOM = 0.25;
export const MAX_ZOOM = 2;

export const CANVAS_PRESETS = [
  { id: 'mobile_portrait', label: 'Mobile portrait', width: 390, height: 844 },
  { id: 'mobile_landscape', label: 'Mobile landscape', width: 844, height: 390 },
  { id: 'tablet', label: 'Tablet', width: 768, height: 1024 },
  { id: 'desktop', label: 'Desktop', width: 1440, height: 900 },
  { id: 'widescreen', label: 'Widescreen', width: 1920, height: 1080 },
];

export function clampCanvasDimension(value, fallback = DEFAULT_CANVAS_WIDTH) {
  const numeric = typeof value === 'number' ? value : Number(value);
  const base = Number.isFinite(numeric) ? numeric : fallback;
  return clamp(base, MIN_CANVAS_SIZE, MAX_CANVAS_SIZE);
}

export function clampCanvasSize(width, height) {
  return [
    clampCanvasDimension(width, DEFAULT_CANVAS_WIDTH),
    clampCanvasDimension(height, DEFAULT_CANVAS_HEIGHT),
  ];
}

export function clampComponentGeometry(
  component,
  canvasWidth = DEFAULT_CANVAS_WIDTH,
  canvasHeight = DEFAULT_CANVAS_HEIGHT
) {
  const maxWidth = clampCanvasDimension(canvasWidth, DEFAULT_CANVAS_WIDTH);
  const maxHeight = clampCanvasDimension(canvasHeight, DEFAULT_CANVAS_HEIGHT);
  const width = clamp(component.width, MIN_SIZE, maxWidth);
  const height = clamp(component.height, MIN_SIZE, maxHeight);
  return {
    ...component,
    width,
    height,
    x: clamp(component.x, 0, maxWidth - width),
    y: clamp(component.y, 0, maxHeight - height),
  };
}

export const TARGETS = [
  {
    id: 'kivy',
    label: 'Kivy',
    language: 'Python',
    file: 'main.py',
    color: '#ffd43b',
    description: 'Python / KivyMD mobile app',
  },
  {
    id: 'react',
    label: 'React',
    language: 'JSX',
    file: 'App.jsx',
    color: '#61dafb',
    description: 'React component with inline styles',
  },
  {
    id: 'flutter',
    label: 'Flutter',
    language: 'Dart',
    file: 'main.dart',
    color: '#54c5f8',
    description: 'Flutter app with local state',
  },
  {
    id: 'flet',
    label: 'Flet',
    language: 'Python',
    file: 'main.py',
    color: '#38bdf8',
    description: 'Python / Flet app',
  },
];

export const COMPONENT_DEFAULTS = {
  Button: {
    width: 140,
    height: 48,
    props: {
      label: 'Button',
      background: '#185de0',
      color: '#ffffff',
      fontSize: 16,
      borderRadius: 8,
    },
  },
  TextField: {
    width: 220,
    height: 48,
    props: {
      placeholder: 'Type here...',
      background: '#f6f8fb',
      color: '#203047',
      borderColor: '#8593a6',
      fontSize: 15,
      borderRadius: 6,
    },
  },
  Label: {
    width: 160,
    height: 32,
    props: {
      text: 'Label',
      color: '#203047',
      fontSize: 16,
    },
  },
  Rectangle: {
    width: 120,
    height: 120,
    props: {
      background: '#185de0',
      borderRadius: 12,
    },
  },
  Switch: {
    width: 64,
    height: 36,
    props: {
      value: true,
      activeColor: '#185de0',
      inactiveColor: '#93a2b8',
      thumbColor: '#ffffff',
    },
  },
  Checkbox: {
    width: 160,
    height: 36,
    props: {
      label: 'Checkbox',
      checked: true,
      activeColor: '#185de0',
      color: '#203047',
      fontSize: 15,
    },
  },
  Slider: {
    width: 200,
    height: 40,
    props: {
      value: 50,
      min: 0,
      max: 100,
      activeColor: '#185de0',
      inactiveColor: '#93a2b8',
    },
  },
  ProgressBar: {
    width: 200,
    height: 24,
    props: {
      value: 60,
      color: '#185de0',
      trackColor: '#d9e3f3',
      borderRadius: 6,
    },
  },
  Image: {
    width: 200,
    height: 140,
    props: {
      src: 'https://picsum.photos/seed/seeui/400/300',
      fit: 'cover',
      borderRadius: 12,
    },
  },
  Card: {
    width: 280,
    height: 140,
    props: {
      title: 'Card title',
      subtitle: 'Supporting text goes here',
      background: '#edf2f8',
      color: '#203047',
      subtitleColor: '#54647b',
      fontSize: 16,
      borderRadius: 16,
      elevation: 4,
    },
  },
  FloatingActionButton: {
    width: 56,
    height: 56,
    props: {
      icon: 'add',
      background: '#185de0',
      color: '#ffffff',
      borderRadius: 16,
    },
  },
  Avatar: {
    width: 64,
    height: 64,
    props: {
      initials: 'AB',
      background: '#185de0',
      color: '#ffffff',
      fontSize: 22,
    },
  },
  Divider: {
    width: 280,
    height: 24,
    props: {
      color: '#93a2b8',
      thickness: 2,
    },
  },
  Icon: {
    width: 48,
    height: 48,
    props: {
      icon: 'star',
      color: '#203047',
      size: 36,
    },
  },
  Dropdown: {
    width: 220,
    height: 48,
    props: {
      options: ['Option 1', 'Option 2', 'Option 3'],
      value: 'Option 1',
      background: '#edf2f8',
      color: '#203047',
      borderColor: '#93a2b8',
      borderRadius: 8,
      fontSize: 14,
    },
  },
  AppBar: {
    width: 320,
    height: 64,
    props: {
      title: 'App title',
      background: '#edf2f8',
      color: '#203047',
      fontSize: 20,
      borderRadius: 12,
    },
  },
  TextArea: {
    width: 240,
    height: 120,
    props: {
      placeholder: 'Write a message...',
      background: '#f6f8fb',
      color: '#203047',
      borderColor: '#8593a6',
      fontSize: 15,
      borderRadius: 8,
    },
  },
  RadioButton: {
    width: 160,
    height: 36,
    props: {
      label: 'Radio option',
      checked: true,
      activeColor: '#185de0',
      color: '#203047',
      fontSize: 15,
    },
  },
  SearchBar: {
    width: 240,
    height: 44,
    props: {
      placeholder: 'Search...',
      background: '#edf2f8',
      color: '#203047',
      borderColor: '#93a2b8',
      fontSize: 14,
      borderRadius: 999,
    },
  },
  Badge: {
    width: 72,
    height: 28,
    props: {
      label: 'New',
      background: '#185de0',
      color: '#ffffff',
      fontSize: 12,
      borderRadius: 999,
    },
  },
  Link: {
    width: 120,
    height: 28,
    props: {
      text: 'Learn more',
      color: '#145ad6',
      fontSize: 15,
      underline: true,
    },
  },
  Alert: {
    width: 280,
    height: 64,
    props: {
      message: 'This is an alert message.',
      background: '#e8f0fe',
      color: '#203047',
      accentColor: '#fbbf24',
      fontSize: 14,
      borderRadius: 12,
    },
  },
  Circle: {
    width: 96,
    height: 96,
    props: {
      background: '#185de0',
      borderColor: '#145ad6',
      borderWidth: 0,
    },
  },
};

const EXTRA_COMPONENT_DEFAULTS = {
  Container: [320, 180, { title: 'Container' }],
  NavigationBar: [360, 64, { title: 'Navigation', items: ['Home', 'About', 'Contact'] }],
  Sidebar: [220, 420, { title: 'Menu', items: ['Home', 'Settings'] }],
  Tabs: [320, 52, { items: ['Overview', 'Details', 'Activity'], value: 'Overview' }],
  Modal: [320, 220, { title: 'Dialog', message: 'Dialog content' }],
  Toast: [280, 56, { message: 'Saved successfully', color: '#203047' }],
  Breadcrumbs: [320, 32, { items: ['Home', 'Page'] }],
  RadioGroup: [220, 100, { items: ['Option A', 'Option B'], value: 'Option A' }],
  DatePicker: [220, 48, { placeholder: 'Choose a date' }],
  TimePicker: [220, 48, { placeholder: 'Choose a time' }],
  FileUpload: [280, 120, { label: 'Upload a file' }],
  PasswordField: [220, 48, { placeholder: 'Password' }],
  ValidationMessage: [280, 32, { message: 'Please check this field', color: '#b82731' }],
  Table: [420, 220, { title: 'Data table', columns: ['Name', 'Status', 'Updated'] }],
  Pagination: [240, 44, { current: 1, total: 5 }],
  ProgressRing: [80, 80, { value: 65, color: '#185de0' }],
  Chart: [420, 240, { title: 'Chart' }],
  Calendar: [320, 260, { title: 'Calendar' }],
  Timeline: [300, 240, { title: 'Timeline' }],
  EmptyState: [300, 180, { title: 'Nothing here', message: 'Add your first item' }],
  Hero: [
    640,
    300,
    { title: 'Build something great', subtitle: 'A short introduction', label: 'Get started' },
  ],
  PricingCard: [280, 360, { title: 'Pro', subtitle: '$29 / month', label: 'Choose plan' }],
  FeatureCard: [280, 180, { title: 'Feature title', subtitle: 'Feature description' }],
  Testimonial: [340, 180, { title: 'Customer name', subtitle: 'A helpful testimonial' }],
  Accordion: [360, 180, { title: 'Frequently asked question', message: 'Answer content' }],
  Footer: [640, 120, { title: 'Finest-Magic', subtitle: 'Built with Finest-Magic' }],
  CookieBanner: [420, 90, { message: 'This site uses cookies', label: 'Accept' }],
  SocialLinks: [220, 44, { items: ['GitHub', 'LinkedIn', 'X'] }],
  Video: [420, 240, { src: '', label: 'Video' }],
};

Object.entries(EXTRA_COMPONENT_DEFAULTS).forEach(([type, [width, height, props]]) => {
  COMPONENT_DEFAULTS[type] = { width, height, props };
});

export const COMPONENT_TYPES = Object.keys(COMPONENT_DEFAULTS);

export function createComponent(
  type,
  x,
  y,
  canvasWidth = DEFAULT_CANVAS_WIDTH,
  canvasHeight = DEFAULT_CANVAS_HEIGHT
) {
  const defaults = COMPONENT_DEFAULTS[type];
  if (!defaults) {
    throw new Error(`Unknown component type: ${type}`);
  }
  const maxWidth = clampCanvasDimension(canvasWidth, DEFAULT_CANVAS_WIDTH);
  const maxHeight = clampCanvasDimension(canvasHeight, DEFAULT_CANVAS_HEIGHT);
  const width = Math.min(defaults.width, maxWidth);
  const height = Math.min(defaults.height, maxHeight);
  return {
    id: newId(),
    type,
    x: Math.round(clamp(x, 0, maxWidth - width)),
    y: Math.round(clamp(y, 0, maxHeight - height)),
    width,
    height,
    props: { ...defaults.props },
  };
}
