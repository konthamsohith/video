import React, { memo } from 'react';
import { Link } from 'react-router-dom';

export const Navbar = memo(() => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="logo-icon"
        >
          <path d="M4 12L10 6L16 12L10 18L4 12Z" fill="white" />
          <path d="M10 6L16 0L22 6L16 12L10 6Z" fill="var(--primary)" />
        </svg>
        <span>TRADELAB</span>
      </div>
      
      <div className="nav-center">
        <div className="availability-badge">
          <span className="pulsing-dot"></span>
          4 SPOTS AVAILABLE
        </div>
        <a href="#testimonials" className="nav-link">TESTIMONIALS</a>
        <a href="#contact" className="nav-link">CONTACT</a>
      </div>

      <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link 
          to="/dashboard"
          style={{ background: 'transparent', border: 'none', color: 'var(--text-light)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none' }}
        >
          SIGN IN
        </Link>
        <button className="hamburger-menu" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </nav>
  );
});
