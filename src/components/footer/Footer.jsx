import React, { useState } from 'react';
import { ArrowRight, Instagram, Twitter, Linkedin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Brand Column */}
        <div className="footer-brand">
          <a href="/" className="footer-logo">SONARA</a>
          <p className="footer-tagline">Sound, reimagined.</p>
          
          <div className="footer-socials">
            <a href="#instagram" aria-label="Instagram" className="social-icon">
              <Instagram size={18} />
            </a>
            <a href="#twitter" aria-label="Twitter / X" className="social-icon">
              <Twitter size={18} />
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="social-icon">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="footer-nav-grid">
          {/* Column 1: Product */}
          <div className="footer-col">
            <h4 className="footer-heading">Product</h4>
            <ul className="footer-list">
              <li><a href="#home">X1 Headphones</a></li>
              <li><a href="#accessories">Accessories</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-list">
              <li><a href="#inside-sound">About</a></li>
              <li><a href="#technology">Technology</a></li>
              <li><a href="#materials">Sustainability</a></li>
            </ul>
          </div>

          {/* Column 3: Stay Connected */}
          <div className="footer-col footer-newsletter-col">
            <h4 className="footer-heading">Stay Connected</h4>
            <p className="footer-info">
              Subscribe for exclusive technical insights and early availability updates.
            </p>

            <form onSubmit={handleSubmit} className="footer-email-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="email-input"
              />
              <button type="submit" className="email-submit-btn" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
            {submitted && <span className="newsletter-success">Subscribed to SONARA updates.</span>}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} SONARA Audio Inc. All rights reserved.
        </p>
        <p className="footer-signature">
          Designed for Those Who Listen.
        </p>
      </div>
    </footer>
  );
}
