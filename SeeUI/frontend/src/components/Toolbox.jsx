import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Glyph } from './Glyph';

const groups = {
  Basics: ['Button', 'Label', 'Image', 'Icon', 'Rectangle', 'Circle'],
  Inputs: [
    'TextField',
    'TextArea',
    'Checkbox',
    'Switch',
    'RadioButton',
    'Dropdown',
    'Slider',
    'SearchBar',
  ],
  Display: ['Card', 'Avatar', 'Badge', 'Divider', 'ProgressBar', 'Alert'],
  Navigation: ['AppBar', 'Link', 'FloatingActionButton'],
  Advanced: [
    'Container',
    'NavigationBar',
    'Sidebar',
    'Tabs',
    'Modal',
    'Toast',
    'Breadcrumbs',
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
  ],
  Forms: [
    'RadioGroup',
    'DatePicker',
    'TimePicker',
    'FileUpload',
    'PasswordField',
    'ValidationMessage',
  ],
};

const label = (type) =>
  type === 'FloatingActionButton' ? 'FAB' : type.replace(/([a-z])([A-Z])/g, '$1 $2');

function ToolboxItem({ type, onAdd }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: 'toolbox-' + type,
    data: { source: 'toolbox', type },
  });
  return (
    <button
      ref={setNodeRef}
      type="button"
      className={'toolbox-card' + (isDragging ? ' is-dragging' : '')}
      title={'Click or drag to add ' + label(type)}
      {...attributes}
      {...listeners}
      aria-label={'Add ' + type}
      onClick={() => onAdd(type)}
    >
      <Glyph name={type} size={23} />
      {label(type)}
    </button>
  );
}

export function Toolbox({ onAdd }) {
  const [query, setQuery] = useState('');
  const search = query.toLowerCase().replaceAll(' ', '');
  const matches = Object.entries(groups).map(([title, types]) => [
    title,
    types.filter((type) => (type + label(type)).toLowerCase().includes(search)),
  ]);
  return (
    <div className="toolbox">
      <label className="search-input">
        <Glyph name="search" />
        <input
          type="search"
          aria-label="Search widgets"
          placeholder="Search widgets"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {matches.every(([, types]) => !types.length) && <p>No widgets found</p>}
      {matches.map(
        ([title, types]) =>
          types.length > 0 && (
            <details key={title + search} open>
              <summary>
                {title}
                <Glyph name="down" size={14} />
              </summary>
              <div className="toolbox-grid">
                {types.map((type) => (
                  <ToolboxItem key={type} type={type} onAdd={onAdd} />
                ))}
              </div>
            </details>
          )
      )}
    </div>
  );
}
