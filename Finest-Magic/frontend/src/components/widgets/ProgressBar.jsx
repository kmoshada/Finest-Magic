import React from 'react';

export const ProgressBar = ({
  value = 60,
  color = '#185de0',
  trackColor = '#d9e3f3',
  borderRadius = 6,
}) => {
  const numeric = Number(value);
  const percent = Math.min(Math.max(Number.isFinite(numeric) ? numeric : 0, 0), 100);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: trackColor,
        borderRadius: `${borderRadius}px`,
        overflow: 'hidden',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          width: `${percent}%`,
          height: '100%',
          borderRadius: `${borderRadius}px`,
          background: color,
        }}
      />
    </div>
  );
};
