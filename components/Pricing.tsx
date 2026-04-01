import React, { useState } from 'react';
import './Pricing.css';

const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter Tier',
    price: '$99',
    period: '/month',
    features: ['Access to basic courses', 'Weekly market updates', 'Community text chat', '1 Trading Blueprint'],
    highlighted: false
  },
  {
    id: 'pro',
    name: 'Pro Trader',
    price: '$199',
    period: '/month',
    features: ['Everything in Starter', 'Live daily trading sessions', '1-on-1 monthly mentoring', 'Proprietary indicators', 'Direct Q&A access'],
    highlighted: true
  },
  {
    id: 'elite',
    name: 'Elite Mastermind',
    price: '$499',
    period: '/month',
    features: ['Everything in Pro', 'Weekly private mastermind', 'VIP in-person events', 'Personal portfolio review', 'Funded account opportunity'],
    highlighted: false
  }
];

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-header">
          <span className="accent-subtitle text-center">Pricing</span>
          <h2 className="section-title text-center">Choose Your Path</h2>
          
          <div className="billing-toggle">
            <span className={!isYearly ? 'active' : ''}>Monthly</span>
            <button 
              className={`toggle-switch ${isYearly ? 'toggled' : ''}`}
              onClick={() => setIsYearly(!isYearly)}
            >
              <div className="toggle-slider"></div>
            </button>
            <span className={isYearly ? 'active' : ''}>Yearly (Save 20%)</span>
          </div>
        </div>

        <div className="pricing-cards">
          {pricingPlans.map(plan => (
            <div key={plan.id} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
              {plan.highlighted && <div className="popular-badge">MOST POPULAR</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="amount">{isYearly ? `$${(parseInt(plan.price.replace('$', '')) * 0.8 * 12).toFixed(0)}` : plan.price}</span>
                <span className="period">{isYearly ? '/year' : plan.period}</span>
              </div>
              <button className={`plan-btn ${plan.highlighted ? 'primary-btn' : 'secondary-btn'} w-100`}>
                GET STARTED {plan.highlighted && <span>&rarr;</span>}
              </button>
              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
