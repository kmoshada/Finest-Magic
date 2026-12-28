import React from 'react';

export const Checkbox = ({
  label = 'Checkbox',
  checked = true,
  activeColor = '#185de0',
  color = '#203047',
  fontSize = 15,
}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color,
        fontSize: `${fontSize}px`,
        overflow: 'hidden',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          width: '1.15em',
          height: '1.15em',
          flexShrink: 0,
          borderRadius: '0.25em',
          border: `2px solid ${checked ? activeColor : '#68778d'}`,
          background: checked ? activeColor : 'transparent',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.78em',
          fontWeight: 700,
          boxSizing: 'border-box',
        }}
      >
        {checked ? '✓' : ''}
      </span>
      <span
        style={{
          minWidth: 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
        }}
      >
        {label}
      </span>
    </div>
  );
};
