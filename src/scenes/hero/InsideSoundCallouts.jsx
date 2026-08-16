import React from 'react';
import './AcousticField.css';

/**
 * InsideSoundCallouts.jsx
 *
 * Minimal Engineering Specimen Callouts for Inside the Sound.
 * Anchored around the 3D model with ultra-thin hairline leader lines
 * and precision laboratory annotations.
 *
 * Driven by GSAP ScrollTrigger via CSS variables (--callouts-opacity, --callouts-offset).
 */
export default function InsideSoundCallouts() {
  return (
    <div className="inside-sound-callouts" aria-hidden="true">
      {/* Callout 01: Acoustic Canopy / Damping Cavity */}
      <div className="specimen-callout callout-canopy">
        <div className="callout-reticle">
          <span className="reticle-dot"></span>
          <span className="reticle-leader"></span>
        </div>
        <div className="callout-data">
          <div className="callout-index">01 / ACOUSTIC CANOPY</div>
          <div className="callout-label">Sealed Damping Cavity</div>
          <div className="callout-spec">18cm³ Resonance Volume</div>
        </div>
      </div>

      {/* Callout 02: 40mm Titanium Transducer */}
      <div className="specimen-callout callout-transducer">
        <div className="callout-reticle">
          <span className="reticle-dot"></span>
          <span className="reticle-leader"></span>
        </div>
        <div className="callout-data">
          <div className="callout-index">02 / 40MM TRANSDUCER</div>
          <div className="callout-label">Titanium Composite Diaphragm</div>
          <div className="callout-spec">High-Flux NdFeB • 32Ω Impedance</div>
        </div>
      </div>

      {/* Callout 03: Aerospace Chassis */}
      <div className="specimen-callout callout-chassis">
        <div className="callout-reticle">
          <span className="reticle-dot"></span>
          <span className="reticle-leader"></span>
        </div>
        <div className="callout-data">
          <div className="callout-index">03 / AEROSPACE CHASSIS</div>
          <div className="callout-label">Graphite Matrix Shell</div>
          <div className="callout-spec">Zero Harmonic Resonance</div>
        </div>
      </div>

      {/* Callout 04: Laboratory Calibration */}
      <div className="specimen-callout callout-calibration">
        <div className="callout-reticle">
          <span className="reticle-dot"></span>
          <span className="reticle-leader"></span>
        </div>
        <div className="callout-data">
          <div className="callout-index">04 / CALIBRATION</div>
          <div className="callout-label">Acoustic Curve Alignment</div>
          <div className="callout-spec">±0.5 dB Laboratory Tolerance</div>
        </div>
      </div>
    </div>
  );
}
