import React from 'react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main-container">
        
        <div className="footer-newsletter">
          <h3 className="footer-heading">Need more content ?</h3>
          <div className="newsletter-input-group">
            <input type="email" placeholder="Email Address" className="newsletter-input" />
            <button className="newsletter-submit">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="footer-info-grid">
          <div className="footer-col">
            <h4 className="footer-subheading">Location</h4>
            <p>1342 Sunset Blvd, Los Angeles<br/>CA 90026, United States</p>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-subheading">Contact</h4>
            <a href="mailto:hello@tradelab.com">hello@tradelab.com</a>
            <a href="tel:+0011111222">+001 1111 222</a>
          </div>

          <div className="footer-col">
            <h4 className="footer-subheading">Socials</h4>
            <div className="social-links-grid">
              <a href="#"><span className="social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></span> Instagram</a>
              <a href="#"><span className="social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg></span> Youtube</a>
              <a href="#"><span className="social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></span> Twitter</a>
              <a href="#"><span className="social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12c0-4.97-4.03-9-9-9s-9 4.03-9 9c0 3.82 2.36 7.15 5.76 8.46V15.4c-1.3-.85-2-2.3-2-3.9 0-3.35 2.5-6.5 6.5-6.5 3.5 0 5.5 1.7 5.5 4.5 0 2.85-1.5 5.5-4 5.5-1.4 0-2.3-1.1-2.05-2.5l1.05-4.5c.2-1 .7-2 .7-2.3 0-1.15-1.75-2.2-3.25-.9-1.9 1.6-1.5 4.3-.25 5.7.5.55.7 1.5.25 2.1-.5.7-1.4.9-2 .6-2.5-1.3-3-4.5-2.2-7.5 1-3.6 4.3-5.8 8.1-5.8 4 0 7 2.4 7 6 0 3.7-2 7.5-5.5 7.5-1.8 0-3.4-1-3.9-2l-1.3 5c-.4 1.5-1.1 3-1.8 4 1.2.4 2.6.6 4 .6 5 0 9-4.03 9-9z"></path></svg></span> Pinterest</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-subheading">Pages</h4>
            <div className="pages-links">
              <a href="#">Home</a>
              <a href="#">Testimonials</a>
              <a href="#">Pricing</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>

      </div>

      <div className="footer-bottom-bar">
        <span>2023 Copyright © TradeLab</span>
        <span>Privacy Policy</span>
        <span>Terms & Conditions</span>
        <span>Made by Caleb S.</span>
      </div>

      <div className="footer-giant-brand">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="giant-logo-icon"
        >
          <path d="M4 12L10 6L16 12L10 18L4 12Z" fill="currentColor" />
          <path d="M10 6L16 0L22 6L16 12L10 6Z" fill="currentColor" opacity="0.3" />
        </svg>
        <span>TRADELAB</span>
      </div>
    </footer>
  );
};
