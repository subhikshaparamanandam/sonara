import React from 'react';
import { Compass, Volume2 } from 'lucide-react';
import './SpatialAudio.css';

export default function SpatialAudio() {
  return (
    <section className="section-spatial-audio" id="spatial-audio">
      <div className="container spatial-audio-container">
        {/* Section Header */}
        <div className="spatial-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>360° ACOUSTIC ARCHITECTURE // 03</span>
          </div>

          <h2 className="section-heading">
            HEAR BEYOND<br />
            <span className="text-gradient">YOUR WORLD.</span>
          </h2>

          <p className="section-description">
            Sound moves with you.<br />
            Experience a wider, deeper soundstage designed to feel completely three-dimensional.
          </p>

          {/* Spatial Soundstage Architecture Matrix */}
          <div className="spatial-specs-matrix">
            <div className="spatial-spec-row">
              <span className="spatial-spec-index">01</span>
              <div className="spatial-spec-meta">
                <span className="spatial-spec-label">DYNAMIC HEAD TRACKING</span>
                <span className="spatial-spec-value">1,000Hz Gyroscopic Sound Field Alignment</span>
              </div>
            </div>

            <div className="spatial-spec-row">
              <span className="spatial-spec-index">02</span>
              <div className="spatial-spec-meta">
                <span className="spatial-spec-label">BINAURAL HRTF ENGINE</span>
                <span className="spatial-spec-value">Individualized Anatomical Sound Modeling</span>
              </div>
            </div>

            <div className="spatial-spec-row">
              <span className="spatial-spec-index">03</span>
              <div className="spatial-spec-meta">
                <span className="spatial-spec-label">SOUNDSTAGE VOLUME</span>
                <span className="spatial-spec-value">12.4m³ Virtual Acoustic Aperture</span>
              </div>
            </div>

            <div className="spatial-spec-row">
              <span className="spatial-spec-index">04</span>
              <div className="spatial-spec-meta">
                <span className="spatial-spec-label">LATENCY PROFILE</span>
                <span className="spatial-spec-value">&lt; 5ms Ultra-Low Jitter Signal Path</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
