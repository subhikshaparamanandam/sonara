import React from 'react';
import { VolumeX, Activity, ArrowRight } from 'lucide-react';
import './NoiseCancellation.css';

export default function NoiseCancellation() {
  return (
    <section className="section-anc" id="anc">
      <div className="container anc-container">
        {/* Section Header */}
        <div className="anc-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>HYBRID NOISE CANCELLATION // 04</span>
          </div>

          <h2 className="section-heading">
            SILENCE,<br />
            <span className="text-gradient">ENGINEERED.</span>
          </h2>

          <p className="section-description">
            The world fades.<br />
            What matters stays. Experience instant acoustic isolation.
          </p>

          {/* Acoustic Isolation Architecture Matrix */}
          <div className="anc-specs-matrix">
            <div className="anc-spec-row">
              <span className="anc-spec-index">01</span>
              <div className="anc-spec-meta">
                <span className="anc-spec-label">AMBIENT ATTENUATION</span>
                <span className="anc-spec-value">-42 dB Active Noise Suppression</span>
              </div>
            </div>

            <div className="anc-spec-row">
              <span className="anc-spec-index">02</span>
              <div className="anc-spec-meta">
                <span className="anc-spec-label">SAMPLING FREQUENCY</span>
                <span className="anc-spec-value">500,000 Real-Time Corrections / Sec</span>
              </div>
            </div>

            <div className="anc-spec-row">
              <span className="anc-spec-index">03</span>
              <div className="anc-spec-meta">
                <span className="anc-spec-label">MICROPHONE ARRAY</span>
                <span className="anc-spec-value">8x Acoustic Transducers (4 Feedforward + 4 Feedback)</span>
              </div>
            </div>

            <div className="anc-spec-row">
              <span className="anc-spec-index">04</span>
              <div className="anc-spec-meta">
                <span className="anc-spec-label">PRESSURE BALANCING</span>
                <span className="anc-spec-value">Zero Eardrum Occlusion Effect</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
