import React from 'react';
import './ANCField.css';

/**
 * ANCField.jsx
 *
 * Adaptive Active Noise Cancellation Visualization for SONARA X1.
 * Represents NOISE → CANCELLATION → PURE ACOUSTIC SILENCE.
 *
 * Left side: Dense chaotic ambient noise frequency field.
 * As user scrolls, the noise field progressively collapses into the headphone,
 * fading into pure obsidian darkness with a single subtle rim light and
 * a restrained "ADAPTIVE ANC ACTIVE // -42dB" indicator.
 *
 * Driven by GSAP ScrollTrigger via CSS variables:
 *   --anc-noise-opacity
 *   --anc-collapse-progress
 *   --anc-silence-opacity
 */
export default function ANCField() {
  return (
    <div className="anc-field-wrapper" aria-hidden="true">
      {/* 1. Chaotic Ambient Noise Field (Collapses on Scroll) */}
      <div className="anc-noise-container">
        <svg
          className="anc-noise-svg"
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="noiseGradient" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#86868b" stopOpacity="0.6" />
              <stop offset="45%" stopColor="#86868b" stopOpacity="0.3" />
              <stop offset="70%" stopColor="#5aa9ff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#5aa9ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Chaotic High-Frequency Waveforms (Ambient Urban Noise: Traffic, Wind, Machinery) */}
          <path
            d="M 20 280 Q 80 230 140 310 T 260 270 T 360 330 T 460 250 T 560 310"
            stroke="url(#noiseGradient)"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M 20 340 Q 90 410 160 310 T 280 370 T 380 290 T 480 370 T 580 330"
            stroke="url(#noiseGradient)"
            strokeWidth="0.8"
            strokeDasharray="2 4"
            fill="none"
          />
          <path
            d="M 20 400 Q 70 340 130 440 T 250 360 T 350 430 T 450 370 T 550 410"
            stroke="url(#noiseGradient)"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M 20 460 Q 100 520 180 430 T 300 480 T 400 410 T 500 490 T 600 440"
            stroke="url(#noiseGradient)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            fill="none"
          />
          <path
            d="M 20 520 Q 80 470 150 560 T 270 500 T 370 550 T 470 480 T 570 530"
            stroke="url(#noiseGradient)"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Noise Telemetry Tag */}
          <text x="40" y="240" className="anc-svg-noise-tag">
            AMBIENT NOISE FIELD: 85 dB (UNFILTERED)
          </text>
        </svg>
      </div>

      {/* 2. Pure Acoustic Silence Indicator Badge (Appears when noise completely collapses) */}
      <div className="anc-silence-badge-container">
        <div className="anc-silence-badge">
          <span className="anc-badge-dot"></span>
          <span className="anc-badge-title">ADAPTIVE ANC</span>
          <span className="anc-badge-separator">|</span>
          <span className="anc-badge-state">ACTIVE</span>
          <span className="anc-badge-spec">-42 dB ISOLATED SILENCE</span>
        </div>
      </div>
    </div>
  );
}
