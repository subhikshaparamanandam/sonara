import React from 'react';
import heroImage from '../../../assets/images/sonara-x1-hero.png';
import './Engineering.css';

const specs = [
  { value: '40+', label: 'HOURS', desc: 'Continuous Playback' },
  { value: '32Ω', label: 'DRIVER', desc: 'Precision Tuning' },
  { value: '24-BIT', label: 'AUDIO', desc: 'Hi-Res Certified' },
  { value: '360°', label: 'SOUND', desc: 'Spatial Audio Field' }
];

export default function Engineering() {
  return (
    <section className="section-engineering" id="specs">
      <div className="container engineering-container">

        {/* Editorial Header */}
        <div className="engineering-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>ACOUSTIC BENCHMARKS // 08</span>
          </div>

          <h2 className="section-heading">
            PERFORMANCE<br />
            <span className="text-gradient">IN DETAIL.</span>
          </h2>
        </div>

        {/* Large Spec Stats Row */}
        <div className="specs-row">
          {specs.map((spec, i) => (
            <div className="spec-stat" key={i}>
              <div className="spec-stat-inner">
                <div className="spec-value">{spec.value}</div>
                <div className="spec-label">{spec.label}</div>
              </div>
              <div className="spec-desc">{spec.desc}</div>
              {i < specs.length - 1 && (
                <div className="spec-divider" aria-hidden="true"></div>
              )}
            </div>
          ))}
        </div>

        {/* Engineering annotation separator */}
        <div className="engineering-rule" aria-hidden="true">
          <span></span>
          <span className="engineering-rule-label">X1 // ENGINEERING PRECISION</span>
          <span></span>
        </div>

        {/* Macro Product Detail Visual */}
        <div className="engineering-macro-showcase">
          <div className="macro-frame">
            <img
              src={heroImage}
              alt="SONARA X1 Precision Earcup Engineering Detail"
              className="macro-product-img"
            />
            <div className="macro-gradient-overlay"></div>

            {/* Engineering Annotation Pins */}
            <div className="callout-pin pin-earcup">
              <span className="pin-dot"></span>
              <div className="pin-leader"></div>
              <div className="pin-box">
                <span className="pin-title">TITANIUM DRIVER CHAMBER</span>
                <span className="pin-subtitle">32Ω · Zero harmonic resonance</span>
              </div>
            </div>

            <div className="callout-pin pin-hinge">
              <span className="pin-dot"></span>
              <div className="pin-leader"></div>
              <div className="pin-box">
                <span className="pin-title">AEROSPACE HINGE</span>
                <span className="pin-subtitle">Grade-7075 Al · Zero-friction pivot</span>
              </div>
            </div>

            <div className="callout-pin pin-band">
              <span className="pin-dot"></span>
              <div className="pin-leader"></div>
              <div className="pin-box">
                <span className="pin-title">MEMORY FOAM ARCH</span>
                <span className="pin-subtitle">±4N balanced clamping force</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
