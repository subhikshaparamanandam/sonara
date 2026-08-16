import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import './InsideSound.css';

export default function InsideSound() {
  return (
    <section className="section-inside-sound" id="experience">
      <div className="container inside-sound-container">
        {/* Left: Engineering Philosophy & Technical Spec Sheet */}
        <div className="inside-sound-content">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>ACOUSTIC ARCHITECTURE // 02</span>
          </div>

          <h2 className="section-heading">
            INSIDE THE<br />
            <span className="text-gradient">SOUND.</span>
          </h2>

          <p className="section-description">
            Every component has a purpose.<br />
            Every layer is engineered for clarity, comfort, and acoustic precision.
          </p>

          {/* Laboratory Specification Matrix */}
          <div className="inside-sound-specs">
            <div className="inside-spec-row">
              <span className="inside-spec-index">01</span>
              <div className="inside-spec-meta">
                <span className="inside-spec-label">TRANSDUCER</span>
                <span className="inside-spec-value">40mm High-Flux Titanium Diaphragm</span>
              </div>
            </div>

            <div className="inside-spec-row">
              <span className="inside-spec-index">02</span>
              <div className="inside-spec-meta">
                <span className="inside-spec-label">ACOUSTIC CAVITY</span>
                <span className="inside-spec-value">18cm³ Sealed Low-Resonance Chamber</span>
              </div>
            </div>

            <div className="inside-spec-row">
              <span className="inside-spec-index">03</span>
              <div className="inside-spec-meta">
                <span className="inside-spec-label">FREQUENCY RESPONSE</span>
                <span className="inside-spec-value">5 Hz — 40,000 Hz Hi-Res Spec</span>
              </div>
            </div>

            <div className="inside-spec-row">
              <span className="inside-spec-index">04</span>
              <div className="inside-spec-meta">
                <span className="inside-spec-label">TOTAL HARMONIC DISTORTION</span>
                <span className="inside-spec-value">&lt; 0.05% @ 1kHz (94dB SPL)</span>
              </div>
            </div>
          </div>

          <a href="#engineering" className="btn-text-action">
            <span>Explore Engineering</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
