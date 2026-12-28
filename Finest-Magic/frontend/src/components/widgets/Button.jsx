import React from 'react';

export const Button = ({
  label = 'Button',
  background = '#185de0',
  color = '#ffffff',
  fontSize = 16,
  borderRadius = 8,
}) => {
  return (
    <span
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100%',
        background,
        color,
        fontSize: `${fontSize}px`,
        fontWeight: 600,
        fontFamily: 'inherit',
        border: 'none',
        borderRadius: `${borderRadius}px`,
        padding: 0,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {label}
    </span>
  );
};
