import React, { memo } from 'react';

export const Marquee = memo(() => {
  return (
    <div className="top-banner">
      <div className="scrolling-text">
        <span>SUMMER SALE IN PROGRESS — GET UP TO 20% OFF</span>
        <span className="dot">•</span>
        <span>LIMITED SEATS AVAILABLE — SECURE YOUR SPOT NOW!</span>
        <span className="dot">•</span>
        <span>SUMMER SALE IN PROGRESS — GET UP TO 20% OFF</span>
        <span className="dot">•</span>
        <span>LIMITED SEATS AVAILABLE — SECURE YOUR SPOT NOW!</span>
      </div>
    </div>
  );
});
