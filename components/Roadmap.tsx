import React, { useRef, useState, UIEvent } from 'react';
import './Roadmap.css';

const roadmapSteps = [
  {
    id: 1,
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      </svg>
    ),
    title: 'Learn',
    description: 'Grasp the fundamentals and understand markets'
  },
  {
    id: 2,
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 6 6 .5-4.5 4 1.5 6-6-3.5-6 3.5 1.5-6-4.5-4 6-.5z"/>
      </svg>
    ),
    title: 'Plan',
    description: 'Design strategies and set clear trading rules.'
  },
  {
    id: 3,
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M12 8v4"/>
        <path d="M10 10h4"/>
      </svg>
    ),
    title: 'Grow',
    description: 'Build lasting skills for consistent, long-term success.'
  },
  {
    id: 4,
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="18" y="3" width="4" height="18"/>
        <rect x="10" y="8" width="4" height="13"/>
        <rect x="2" y="13" width="4" height="8"/>
      </svg>
    ),
    title: 'Execute',
    description: 'Apply tools, analyze charts, and trade with discipline.'
  }
];

export const Roadmap = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const scrollLeft = trackRef.current.scrollLeft;
    const cardWidth = trackRef.current.clientWidth / 2; // Assuming 2 cards per view
    const newIndex = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.min(newIndex, roadmapSteps.length - 1));
  };

  const nextSlide = () => {
    if (trackRef.current) {
      const cardWidth = trackRef.current.clientWidth / 2;
      trackRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
    }
  };

  const prevSlide = () => {
    if (trackRef.current) {
      const cardWidth = trackRef.current.clientWidth / 2;
      trackRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
    }
  };

  return (
    <section className="roadmap-section">
      <div className="roadmap-container">
        
        {/* Left Text Column */}
        <div className="roadmap-left">
          <span className="accent-subtitle">FIELDS</span>
          <h2 className="section-title">Your Path to<br/>Trading Confidence</h2>
          <p className="roadmap-desc">
            Follow a clear, structured roadmap designed to take you from the fundamentals to advanced strategies — at your own pace.
          </p>
        </div>

        {/* Right Carousel Column */}
        <div className="roadmap-right">
          
          <div className="carousel-controls">
            <button className="carousel-arrow" onClick={prevSlide}>
              &larr;
            </button>
            <button className="carousel-arrow" onClick={nextSlide}>
              &rarr;
            </button>
          </div>

          <div className="carousel-track-container">
            <div 
              className="carousel-track" 
              ref={trackRef} 
              onScroll={handleScroll}
            >
              {roadmapSteps.map((step) => (
                <div key={step.id} className="carousel-card-wrapper">
                  <div className="carousel-card">
                    <div className="card-top-accent"></div>
                    <div className="card-icon-wrapper">
                      <div className="icon-glow"></div>
                      <div className="step-icon">{step.icon}</div>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
              
              {/* Vertical Enroll Button */}
              <div className="carousel-enroll-wrapper">
                <div className="carousel-enroll-btn">
                  ENROLL TODAY &rarr;
                </div>
              </div>

            </div>
          </div>

          <div className="carousel-indicators">
            {roadmapSteps.map((_, index) => (
              <div 
                key={index} 
                className={`indicator-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => {
                  if (trackRef.current) {
                    const cardWidth = trackRef.current.clientWidth / 2;
                    trackRef.current.scrollTo({ left: index * (cardWidth + 12), behavior: 'smooth' });
                  }
                }}
              ></div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
