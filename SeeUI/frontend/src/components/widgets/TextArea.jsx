import React from 'react';

export const TextArea = ({
  placeholder = 'Write a message...',
  background = '#f6f8fb',
  color = '#203047',
  borderColor = '#8593a6',
  fontSize = 15,
  borderRadius = 8,
}) => {
  return (
    <textarea
      readOnly
      tabIndex={-1}
      placeholder={placeholder}
      style={{
        width: '100%',
        height: '100%',
        minWidth: 0,
        background,
        color,
        border: `1px solid ${borderColor}`,
        borderRadius: `${borderRadius}px`,
        fontSize: `${fontSize}px`,
        fontFamily: 'inherit',
        padding: '10px 12px',
        boxSizing: 'border-box',
        outline: 'none',
        resize: 'none',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    />
  );
};
