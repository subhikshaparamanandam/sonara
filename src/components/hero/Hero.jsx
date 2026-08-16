import React from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import './Hero.css';

/**
 * Hero section.
 * Renders editorial text, eyebrow, CTAs, and scroll indicator.
 * The 3D headphone Canvas is rendered in SonaraScrollStage and positioned
 * alongside the Hero content, persisting through the scroll narrative.
 */
export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">
        {/* Left: Text & Editorial Hierarchy */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot"></span>
            <span>SONARA X1 // ACOUSTIC INSTRUMENT</span>
          </div>

          <h1 className="hero-heading">
            SOUND,<br />
            <span className="text-gradient">REIMAGINED.</span>
          </h1>

          <p className="hero-description">
            A new dimension of sound.<br />
            Engineered for clarity, immersion, and focus.
          </p>

          <div className="hero-actions">
            <a href="#preorder" className="btn-primary" id="hero-explore-cta">
              <span>Explore X1</span>
              <ArrowRight size={16} />
            </a>

            <button className="btn-secondary" id="hero-watch-cta">
              <div className="play-icon-wrapper">
                <Play size={12} fill="currentColor" />
              </div>
              <span>Watch Film</span>
            </button>
          </div>

          <div className="hero-acoustic-status">
            <span className="status-indicator"></span>
            <span className="status-text">ACOUSTIC SPECIFICATION // 40MM TRANSDUCER</span>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Prompt */}
      <a href="#inside-sound" className="hero-scroll-indicator" aria-label="Enter Sound Field">
        <span className="scroll-text">ENTER SOUND FIELD</span>
        <ChevronDown size={14} className="scroll-arrow" />
      </a>
    </section>
  );
}
