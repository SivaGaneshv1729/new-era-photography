import React from 'react';

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 25,
  durationOnHover,
  reverse = false,
  className = '',
}) {
  const pauseOnHover = Boolean(durationOnHover);

  return (
    <div className={`infinite-slider-wrapper ${className}`}>
      <div
        className={`infinite-slider-track${reverse ? ' reverse' : ''}${pauseOnHover ? ' pause-on-hover' : ''}`}
        style={{
          '--slider-duration': `${duration}s`,
          gap: `${gap}px`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
