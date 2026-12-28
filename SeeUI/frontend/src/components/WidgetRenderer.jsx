import { Button } from './widgets/Button';
import { TextField } from './widgets/TextField';
import { Label } from './widgets/Label';
import { Rectangle } from './widgets/Rectangle';
import { Switch } from './widgets/Switch';
import { Checkbox } from './widgets/Checkbox';
import { Slider } from './widgets/Slider';
import { ProgressBar } from './widgets/ProgressBar';
import { Image } from './widgets/Image';
import { Card } from './widgets/Card';
import { FloatingActionButton } from './widgets/FloatingActionButton';
import { Avatar } from './widgets/Avatar';
import { Divider } from './widgets/Divider';
import { Icon } from './widgets/Icon';
import { Dropdown } from './widgets/Dropdown';
import { AppBar } from './widgets/AppBar';
import { TextArea } from './widgets/TextArea';
import { RadioButton } from './widgets/RadioButton';
import { SearchBar } from './widgets/SearchBar';
import { Badge } from './widgets/Badge';
import { Link } from './widgets/Link';
import { Alert } from './widgets/Alert';
import { Circle } from './widgets/Circle';
import { GenericWidget } from './widgets/GenericWidget';

const WIDGETS = {
  Button,
  TextField,
  Label,
  Rectangle,
  Switch,
  Checkbox,
  Slider,
  ProgressBar,
  Image,
  Card,
  FloatingActionButton,
  Avatar,
  Divider,
  Icon,
  Dropdown,
  AppBar,
  TextArea,
  RadioButton,
  SearchBar,
  Badge,
  Link,
  Alert,
  Circle,
};

const GENERIC_WIDGETS = [
  'Container',
  'NavigationBar',
  'Sidebar',
  'Tabs',
  'Modal',
  'Toast',
  'Breadcrumbs',
  'RadioGroup',
  'DatePicker',
  'TimePicker',
  'FileUpload',
  'PasswordField',
  'ValidationMessage',
  'Table',
  'Pagination',
  'ProgressRing',
  'Chart',
  'Calendar',
  'Timeline',
  'EmptyState',
  'Hero',
  'PricingCard',
  'FeatureCard',
  'Testimonial',
  'Accordion',
  'Footer',
  'CookieBanner',
  'SocialLinks',
  'Video',
];

for (const type of GENERIC_WIDGETS)
  WIDGETS[type] = (props) => <GenericWidget type={type} {...props} />;

export function WidgetRenderer({ type, props }) {
  const Widget = WIDGETS[type];
  if (!Widget) return null;
  const resolvedProps = { ...props };
  if (props?.fillType === 'gradient') {
    const angle = Number.isFinite(Number(props.gradientAngle)) ? Number(props.gradientAngle) : 135;
    resolvedProps.background = `linear-gradient(${angle}deg, ${props.gradientStart || '#185de0'}, ${props.gradientEnd || '#7dd3fc'})`;
  }
  return <Widget {...resolvedProps} />;
}
