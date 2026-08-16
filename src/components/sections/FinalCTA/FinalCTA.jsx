import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroImage from '../../../assets/images/sonara-x1-hero.png';
import './FinalCTA.css';

export default function FinalCTA() {
  return (
    <section className="section-final-cta" id="preorder">

      {/* Quiet Product Presentation */}
      <div className="final-product-stage">
        <div className="final-product-fade-top" aria-hidden="true"></div>
        <img
          src={heroImage}
          alt="SONARA X1"
          className="final-product-img"
        />
        <div className="final-product-fade-bottom" aria-hidden="true"></div>
      </div>

      {/* Content Block */}
      <div className="container final-cta-container">

        {/* Section label */}
        <div className="section-eyebrow final-eyebrow-row">
          <span className="eyebrow-line"></span>
          <span>SONARA X1 // 09</span>
        </div>

        <h2 className="final-heading">
          HEAR<br />
          <span className="text-gradient">EVERYTHING.</span>
        </h2>

        <p className="final-description">
          Experience sound differently.
        </p>

        <div className="final-actions">
          <a href="#preorder" className="btn-primary btn-large" id="final-preorder-btn">
            <span>Pre-Order Now</span>
            <ArrowRight size={18} />
          </a>

          <a href="#experience" className="final-secondary-link" id="final-experience-link">
            Explore the Experience
          </a>
        </div>

        {/* Footer rule */}
        <div className="final-footer-rule" aria-hidden="true">
          <span></span>
          <span className="final-footer-rule-text">SONARA // SOUND, REIMAGINED</span>
          <span></span>
        </div>

      </div>

    </section>
  );
}
