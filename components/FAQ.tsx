import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  { question: 'Do I need any prior trading experience?', answer: 'No, this course is designed for both complete beginners and intermediate traders looking to refine their strategy.' },
  { question: 'How much starting capital do I need?', answer: 'We recommend starting with at least $500, though the strategies taught can be applied to accounts of any size. The focus is on percentage returns and risk management.' },
  { question: 'Do you offer refunds?', answer: 'Yes, we have a 14-day no-questions-asked money-back guarantee. If you don\'t find value in the program, just email us.' },
  { question: 'How long do I get access to the materials?', answer: 'You get lifetime access to all core curriculum materials and any future updates for the tier you purchase.' }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <span className="accent-subtitle text-center">Frequent Questions</span>
          <h2 className="section-title text-center">Got Questions?</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
