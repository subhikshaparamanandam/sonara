import React from 'react';
import './SpatialField.css';

/**
 * SpatialField.jsx
 *
 * 360° Multi-Dimensional Spatial Soundstage Field for SONARA X1.
 * Renders thin 3D orbital sound rings, directional sound paths,
 * acoustic propagation arcs, and spatial nodes around the sticky headphone.
 *
 * Driven by GSAP ScrollTrigger via CSS variables (--spatial-opacity, --spatial-scale, --spatial-rot).
 */
export default function SpatialField() {
  return (
    <div className="spatial-field-wrapper" aria-hidden="true">
      <svg
        className="spatial-field-svg"
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="spatialCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5aa9ff" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#5aa9ff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Core Soundstage Radial Glow */}
        <circle cx="400" cy="400" r="360" fill="url(#spatialCoreGlow)" />

        {/* 3D Inclined Spatial Sound Orbit 1 (Horizontal Sound Plane) */}
        <ellipse
          cx="400"
          cy="400"
          rx="340"
          ry="140"
          stroke="rgba(90, 169, 255, 0.28)"
          strokeWidth="0.8"
          strokeDasharray="4 6"
          transform="rotate(-15 400 400)"
        />

        {/* 3D Inclined Spatial Sound Orbit 2 (Height / Elevation Sound Plane) */}
        <ellipse
          cx="400"
          cy="400"
          rx="340"
          ry="140"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="0.8"
          strokeDasharray="2 8"
          transform="rotate(45 400 400)"
        />

        {/* Primary 360° Spherical Perimeter */}
        <circle
          cx="400"
          cy="400"
          r="300"
          stroke="rgba(90, 169, 255, 0.18)"
          strokeWidth="0.75"
        />

        {/* Directional Wavefront Propagation Arcs */}
        <path
          d="M 220 220 A 260 260 0 0 1 580 220"
          stroke="rgba(90, 169, 255, 0.4)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 180 180 A 320 320 0 0 1 620 180"
          stroke="rgba(90, 169, 255, 0.2)"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeDasharray="3 6"
        />
        <path
          d="M 220 580 A 260 260 0 0 0 580 580"
          stroke="rgba(90, 169, 255, 0.3)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Spatial Coordinate Nodes */}
        {/* Node: Height Channel (+Z Axis) */}
        <g transform="translate(400, 100)">
          <circle cx="0" cy="0" r="4" fill="#5aa9ff" />
          <circle cx="0" cy="0" r="10" stroke="rgba(90, 169, 255, 0.4)" strokeWidth="0.75" />
          <line x1="0" y1="10" x2="0" y2="28" stroke="rgba(90, 169, 255, 0.5)" strokeWidth="0.75" />
          <text x="0" y="-14" textAnchor="middle" className="spatial-svg-label">HEIGHT CHANNEL // +90°</text>
        </g>

        {/* Node: Left Surround (-X Axis) */}
        <g transform="translate(90, 420)">
          <circle cx="0" cy="0" r="4" fill="#5aa9ff" />
          <circle cx="0" cy="0" r="10" stroke="rgba(90, 169, 255, 0.4)" strokeWidth="0.75" />
          <text x="16" y="4" textAnchor="start" className="spatial-svg-label">LEFT SURROUND // -90°</text>
        </g>

        {/* Node: Right Surround (+X Axis) */}
        <g transform="translate(710, 380)">
          <circle cx="0" cy="0" r="4" fill="#5aa9ff" />
          <circle cx="0" cy="0" r="10" stroke="rgba(90, 169, 255, 0.4)" strokeWidth="0.75" />
          <text x="-16" y="4" textAnchor="end" className="spatial-svg-label">RIGHT SURROUND // +90°</text>
        </g>

        {/* Node: Sub-Bass Binaural Field (-Z Axis) */}
        <g transform="translate(400, 700)">
          <circle cx="0" cy="0" r="4" fill="#5aa9ff" />
          <circle cx="0" cy="0" r="10" stroke="rgba(90, 169, 255, 0.4)" strokeWidth="0.75" />
          <line x1="0" y1="-10" x2="0" y2="-28" stroke="rgba(90, 169, 255, 0.5)" strokeWidth="0.75" />
          <text x="0" y="24" textAnchor="middle" className="spatial-svg-label">SUB-BASS FIELD // 360° DYNAMIC</text>
        </g>

        {/* Soundstage Dimension Telemetry */}
        <text x="60" y="760" className="spatial-svg-mono">
          SOUNDSTAGE: 12.4m³ BINAURAL APERTURE
        </text>
        <text x="740" y="760" textAnchor="end" className="spatial-svg-mono">
          LATENCY: &lt; 5ms ULTRA-LOW JITTER
        </text>
      </svg>
    </div>
  );
}
