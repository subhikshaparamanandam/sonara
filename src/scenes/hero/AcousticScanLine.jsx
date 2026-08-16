import React from 'react';
import './AcousticField.css';

/**
 * AcousticScanLine.jsx
 *
 * Signature Electric-Blue Acoustic Laser Scanning Beam.
 * Sweeps smoothly across the 3D headphone during the Hero → InsideSound transition,
 * highlighting internal acoustic components and triggering technical annotations.
 *
 * Driven by GSAP ScrollTrigger via CSS variables (--scan-y, --scan-opacity).
 */
export default function AcousticScanLine() {
  return (
    <div className="acoustic-scan-container" aria-hidden="true">
      <div className="acoustic-scan-beam">
        <div className="scan-line-laser"></div>
        <div className="scan-line-glow"></div>
        <div className="scan-line-readout">
          <span className="readout-dot"></span>
          <span className="readout-text">ACOUSTIC SCAN // TRANSDUCER ANALYSIS</span>
        </div>
      </div>
    </div>
  );
}
