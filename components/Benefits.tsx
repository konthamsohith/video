import React from 'react';
import './Benefits.css';

const benefits = [
  { id: 1, title: 'Trading Foundations', description: 'Master the basics of market analysis and trading psychology.' },
  { id: 2, title: 'Winning Strategies', description: 'Deploy proven tactics used by professional traders.' },
  { id: 3, title: 'Market Insights', description: 'Get access to real-time data and actionable insights.' },
  { id: 4, title: 'Growth Tools', description: 'Leverage advanced software to maximize your portfolio.' },
];

export const Benefits = () => {
  return (
    <section className="benefits-section">
      <div className="benefits-header">
        <span className="accent-subtitle">Trade Smarter.</span>
        <h2 className="section-title">Benefits</h2>
      </div>
      <div className="benefits-grid">
        {benefits.map((b) => (
          <div key={b.id} className="benefit-card">
            <div className="benefit-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <h3>{b.title}</h3>
            <p>{b.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
