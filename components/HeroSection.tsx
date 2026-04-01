import React, { memo } from 'react';

export const HeroSection = memo(() => {
  return (
    <div className="hero-content">
      <div className="award-badge">
        <svg width="16" height="40" viewBox="0 0 16 40" fill="none" className="wreath left-wreath">
          <path d="M14 2C9 8 5 15 5 22C5 28 8 34 12 38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M9 12L5 15L8 18" fill="currentColor"/>
          <path d="M7 22L3 24L6 28" fill="currentColor"/>
          <path d="M9 32L6 35L10 37" fill="currentColor"/>
        </svg>
        <div className="award-text">
          <span className="award-title">Coursera Editor's</span>
          <span className="award-subtitle">Choice 2022</span>
        </div>
        <svg width="16" height="40" viewBox="0 0 16 40" fill="none" className="wreath right-wreath">
          <path d="M2 2C7 8 11 15 11 22C11 28 8 34 4 38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M7 12L11 15L8 18" fill="currentColor"/>
          <path d="M9 22L13 24L10 28" fill="currentColor"/>
          <path d="M7 32L10 35L6 37" fill="currentColor"/>
        </svg>
      </div>

      <h1 className="hero-title">
        Master Finance.<br />
        <span className="highlight-text">Trade Smarter.</span>
      </h1>

      <p className="hero-description">
        Learn proven strategies from industry experts, sharpen your<br />
        trading skills, and take control of your financial future.
      </p>

      <div className="hero-actions">
        <button className="primary-btn">
          <span>&rarr;</span> ENROLL TODAY
        </button>
        <button className="secondary-btn">
          LEARN MORE
        </button>
      </div>

      <div className="social-proof">
        <div className="avatar-group">
          <img src="https://i.pravatar.cc/100?img=11" alt="Student" className="avatar" />
          <img src="https://i.pravatar.cc/100?img=12" alt="Student" className="avatar" />
          <img src="https://i.pravatar.cc/100?img=33" alt="Student" className="avatar" />
          <img src="https://i.pravatar.cc/100?img=44" alt="Student" className="avatar" />
        </div>
        <span className="social-proof-text">
          <strong>500+</strong> Happy students in the program
        </span>
      </div>
    </div>
  );
});
