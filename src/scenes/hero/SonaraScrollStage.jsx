import React from 'react';
import './SonaraScrollStage.css';

/**
 * SonaraScrollStage.jsx
 *
 * Sticky 3D Canvas Scroll Narrative for SONARA X1.
 * Wraps Hero, InsideSound, SpatialAudio, NoiseCancellation with a single,
 * persistent React Three Fiber Canvas that stays sticky in the viewport
 * across all 4 sections.
 */
import AcousticField from './AcousticField';
import SpatialField from './SpatialField';
import ANCField from './ANCField';
import AcousticScanLine from './AcousticScanLine';
import InsideSoundCallouts from './InsideSoundCallouts';

export default function SonaraScrollStage({ canvas, children }) {
  return (
    <div id="sonara-scroll-narrative" className="sonara-scroll-narrative sonara-3d-stage">
      {/* LEFT (Desktop/Tablet): Scrolling section content */}
      <div className="scroll-stage-content-col">
        {children}
      </div>

      {/* RIGHT (Desktop/Tablet) / TOP (Mobile): Sticky 3D canvas with Acoustic Instrument Overlays */}
      <div className="scroll-stage-canvas-col" aria-hidden="true">
        <div className="scroll-stage-sticky">
          {/* State 01 & 02: Acoustic Measurement Field */}
          <AcousticField />

          {/* State 03: 360° Spatial Soundstage Field */}
          <SpatialField />

          {/* State 04: Ambient Noise Field & Pure Silence Indicator */}
          <ANCField />

          {/* Single Persistent React Three Fiber Canvas */}
          {canvas}

          {/* State 02: Laser Scanning Beam & Specimen Callouts */}
          <AcousticScanLine />
          <InsideSoundCallouts />
        </div>
      </div>
    </div>
  );
}
