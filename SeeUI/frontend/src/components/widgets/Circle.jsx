import React from 'react';

export const Circle = ({
  background = '#185de0',
  borderColor = '#145ad6',
  borderWidth = 0,
}) => {
  const width = Number(borderWidth) || 0;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background,
        border: width > 0 ? `${width}px solid ${borderColor}` : 'none',
        borderRadius: '50%',
        boxSizing: 'border-box',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    />
  );
};
