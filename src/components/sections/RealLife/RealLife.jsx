import React from 'react';
import './RealLife.css';

const features = [
  {
    index: '01',
    tag: 'FEATHER LIGHT',
    title: 'Lightweight Construction',
    description: 'Ultra-durable lightweight chassis engineered to eliminate head pressure during marathon listening sessions.',
    spec: '261g'
  },
  {
    index: '02',
    tag: 'MEMORY FOAM',
    title: 'Adaptive Ear Cushions',
    description: 'Custom acoustic foam that perfectly contours to your head shape for natural sound isolation.',
    spec: '40mm Contact'
  },
  {
    index: '03',
    tag: 'FOLDABLE',
    title: 'Designed for Travel',
    description: 'Precision metal hinges fold compact for effortless storage in the custom protective hardshell case.',
    spec: '±180° Pivot'
  },
  {
    index: '04',
    tag: 'ALL DAY',
    title: 'Extended Comfort',
    description: 'Weight-balanced headband distribution engineered for seamless 24+ hour continuous wear.',
    spec: '40h Playback'
  }
];

export default function RealLife() {
  return (
    <section className="section-reallife" id="reallife">
      <div className="container reallife-container">

        {/* Editorial Header */}
        <div className="reallife-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>ERGONOMIC MASTERY // 05</span>
          </div>

          <h2 className="section-heading">
            BUILT FOR<br />
            <span className="text-gradient">REAL LIFE.</span>
          </h2>

          <p className="section-description">
            All-day comfort. Timeless design. Premium materials.
          </p>
        </div>

        {/* Editorial Specification List */}
        <div className="reallife-spec-list">
          {features.map((item, index) => (
            <div className="reallife-spec-item" key={index}>
              <span className="reallife-spec-index">{item.index}</span>

              <div className="reallife-spec-body">
                <div className="reallife-spec-top">
                  <span className="reallife-spec-tag">{item.tag}</span>
                  <span className="reallife-spec-value">{item.spec}</span>
                </div>
                <h3 className="reallife-spec-title">{item.title}</h3>
                <p className="reallife-spec-desc">{item.description}</p>
              </div>

              <div className="reallife-spec-sep" aria-hidden="true"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
