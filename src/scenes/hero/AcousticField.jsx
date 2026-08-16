import React from 'react';
import './AcousticField.css';

/**
 * AcousticField.jsx
 *
 * Precision Acoustic Measurement Field for SONARA X1.
 * Renders ultra-thin concentric sound-wave rings, radial measurement ticks,
 * coordinate crosshairs, and frequency reticles around the sticky 3D headphone.
 *
 * Aesthetics:
 * NASA acoustic instrumentation + high-end audio engineering + luxury editorial.
 */
export default function AcousticField() {
  return (
    <div className="acoustic-field-wrapper" aria-hidden="true">
      <svg
        className="acoustic-field-svg"
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="fieldRadialFade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5aa9ff" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#5aa9ff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5aa9ff" stopOpacity="0" />
            <stop offset="25%" stopColor="#5aa9ff" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#5aa9ff" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#5aa9ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#5aa9ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient Radial Gradient Glow */}
        <circle cx="400" cy="400" r="380" fill="url(#fieldRadialFade)" />

        {/* Coordinate Crosshairs (Dashed Hairlines) */}
        <line x1="40" y1="400" x2="350" y2="400" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.75" strokeDasharray="3 6" />
        <line x1="450" y1="400" x2="760" y2="400" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.75" strokeDasharray="3 6" />
        <line x1="400" y1="40" x2="400" y2="350" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.75" strokeDasharray="3 6" />
        <line x1="400" y1="450" x2="400" y2="760" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.75" strokeDasharray="3 6" />

        {/* Concentric Acoustic Measurement Rings */}
        {/* Ring 1: Inner Core Resonator Ring */}
        <circle
          className="ring-inner-core"
          cx="400"
          cy="400"
          r="140"
          stroke="rgba(90, 169, 255, 0.22)"
          strokeWidth="0.75"
          strokeDasharray="2 6"
        />

        {/* Ring 2: Primary Acoustic Field Ring */}
        <circle
          className="ring-primary-field"
          cx="400"
          cy="400"
          r="230"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="0.75"
        />

        {/* Ring 3: Spatial Measurement Perimeter with 15° Ticks */}
        <circle
          className="ring-spatial-meas"
          cx="400"
          cy="400"
          r="310"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="0.75"
          strokeDasharray="4 8"
        />

        {/* Ring 4: Outer Sound Boundary */}
        <circle
          className="ring-outer-boundary"
          cx="400"
          cy="400"
          r="380"
          stroke="rgba(90, 169, 255, 0.1)"
          strokeWidth="0.75"
          strokeDasharray="1 12"
        />

        {/* 4 Cardinal Reticle Crosshair Ticks */}
        <g stroke="rgba(90, 169, 255, 0.5)" strokeWidth="1">
          <line x1="394" y1="90" x2="406" y2="90" />
          <line x1="400" y1="84" x2="400" y2="96" />

          <line x1="394" y1="710" x2="406" y2="710" />
          <line x1="400" y1="704" x2="400" y2="716" />

          <line x1="90" y1="394" x2="90" y2="406" />
          <line x1="84" y1="400" x2="96" y2="400" />

          <line x1="710" y1="394" x2="710" y2="406" />
          <line x1="704" y1="400" x2="716" y2="400" />
        </g>

        {/* Precision Measurement Labels */}
        <text x="400" y="74" textAnchor="middle" className="field-svg-text text-accent">
          000° // AXIS N
        </text>
        <text x="730" y="404" textAnchor="start" className="field-svg-text">
          090° E
        </text>
        <text x="400" y="736" textAnchor="middle" className="field-svg-text">
          180° S
        </text>
        <text x="70" y="404" textAnchor="end" className="field-svg-text">
          270° W
        </text>

        {/* Corner Telemetry Indicators */}
        <text x="50" y="60" className="field-svg-mono">
          BANDWIDTH: 5Hz — 40,000Hz
        </text>
        <text x="750" y="60" textAnchor="end" className="field-svg-mono">
          STAGE: 360° SPATIAL REF
        </text>
        <text x="50" y="755" className="field-svg-mono">
          CAL: ±0.5dB TOLERANCE
        </text>
        <text x="750" y="755" textAnchor="end" className="field-svg-mono">
          CH: L/R TRANSDUCERS
        </text>
      </svg>
    </div>
  );
}
