import React from 'react';
import './FinalCTA.css';

export const FinalCTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-glow"></div>
      <div className="cta-container">
        <h2 className="cta-title">Start Your Trading Journey Today</h2>
        <p className="cta-subtitle">Join 500+ students who transformed their trading.</p>
        <button className="primary-btn cta-btn">
          <span>&rarr;</span> ENROLL TODAY
        </button>
      </div>
    </section>
  );
};
