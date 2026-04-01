import React from 'react';
import './Testimonial.css';

export const Testimonial = () => {
  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        <span className="accent-subtitle text-center">Success Story</span>
        <h2 className="section-title text-center">From Beginner to<br/>Confident Trader</h2>
        
        <div className="testimonial-card">
          <div className="quote-icon">"</div>
          <p className="testimonial-quote">
            "Before Tradelab, I was completely lost in the markets. The strategies and community here gave me the exact blueprint I needed to finally become consistently profitable."
          </p>
          <div className="testimonial-author">
            <img src="https://i.pravatar.cc/150?img=11" alt="Sarah J." className="author-img" />
            <div className="author-details">
              <strong>Sarah J.</strong>
              <span>Full-time Trader</span>
            </div>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <h3>85%</h3>
            <p>Win Rate</p>
          </div>
          <div className="stat-card">
            <h3>$12k</h3>
            <p>Monthly Profit</p>
          </div>
          <div className="stat-card">
            <h3>6 Mo</h3>
            <p>To Consistency</p>
          </div>
        </div>
      </div>
    </section>
  );
};
