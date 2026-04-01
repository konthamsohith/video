import React from 'react';
import './InstructorBio.css';

export const InstructorBio = () => {
  return (
    <section className="instructor-section">
      <div className="instructor-container">
        <div className="instructor-image">
          <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=800" alt="Instructor" />
          <div className="glow-behind-image"></div>
        </div>
        <div className="instructor-content">
          <span className="accent-subtitle">The Professor</span>
          <h2 className="section-title">Meet Your<br/>Pro Instructor</h2>
          <p className="instructor-bio-text">
            With over 15 years of institutional trading experience, I've seen every market cycle. My proprietary methodologies are designed to demystify the complex financial world, giving you the clarity and tools to trade like a professional.
          </p>
          <ul className="instructor-credentials">
            <li>✓ Ex-Hedge Fund Manager</li>
            <li>✓ Managed $50M+ in Assets</li>
            <li>✓ Featured in Bloomberg & WSJ</li>
          </ul>
          <button className="primary-btn mt-4">
            <span>&rarr;</span> ENROLL TODAY
          </button>
        </div>
      </div>
    </section>
  );
};
