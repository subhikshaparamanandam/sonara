import React, { useState } from 'react';
import './Technology.css';

const techItems = [
  {
    title: 'DYNAMIC HEAD TRACKING',
    subtitle: '1,000Hz Gyroscopic Sound Field Alignment',
    desc: 'Continuous orientation sensing realigns the spatial audio field in real-time as you move.',
  },
  {
    title: 'BINAURAL HRTF ENGINE',
    subtitle: 'Individualized Anatomical Sound Modeling',
    desc: 'Head-related transfer function modeling that simulates precisely how sound reaches each ear.',
  },
  {
    title: 'ADAPTIVE ANC',
    subtitle: 'Real-Time Environmental Cancellation',
    desc: 'Eight microphone array measures ambient noise 48,000 times per second. Cancelled before it reaches you.',
  },
  {
    title: 'HI-RES AUDIO',
    subtitle: '24-Bit / 40kHz Frequency Response',
    desc: 'Studio-grade titanium diaphragm delivering zero audible distortion from 5Hz to 40,000Hz.',
  },
  {
    title: 'BLUETOOTH 5.3 LE',
    subtitle: 'Ultra-Low Latency Multi-Point',
    desc: 'LE Audio protocol with simultaneous pairing across two devices. Sub-20ms signal path.',
  },
  {
    title: 'QUICK CHARGE',
    subtitle: '10 Minutes → 5 Hours',
    desc: 'USB-C rapid charge architecture. Full battery in 55 minutes. Up to 45 hours continuous playback.',
  },
  {
    title: 'MULTI-DEVICE',
    subtitle: 'Seamless Hardware Switching',
    desc: 'Instant handoff between laptop, phone, and tablet without manual re-pairing.',
  },
  {
    title: 'SONARA COMPANION APP',
    subtitle: 'Parametric Tuning & Firmware',
    desc: 'Personalized 10-band parametric EQ, custom soundscapes, and over-the-air firmware updates.',
  }
];

export default function Technology() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-technology" id="technology">
      <div className="container technology-container">

        {/* Editorial Header */}
        <div className="technology-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>INTELLIGENT HARDWARE &amp; SOFTWARE // 07</span>
          </div>

          <h2 className="section-heading">
            MORE THAN<br />
            <span className="text-gradient">MUSIC.</span>
          </h2>
        </div>

        {/* Technical Index */}
        <div className="tech-index">
          {techItems.map((item, idx) => (
            <button
              key={idx}
              className={`tech-index-row${active === idx ? ' tech-index-row--active' : ''}`}
              onClick={() => setActive(idx)}
              aria-expanded={active === idx}
            >
              {/* Separator */}
              <div className="tech-row-sep" aria-hidden="true"></div>

              <div className="tech-row-inner">
                <span className="tech-row-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="tech-row-text">
                  <span className="tech-row-title">{item.title}</span>
                  <span className="tech-row-subtitle">{item.subtitle}</span>
                </div>

                <div className="tech-row-detail">
                  <p className="tech-row-desc">{item.desc}</p>
                </div>
              </div>
            </button>
          ))}

          {/* Bottom separator */}
          <div className="tech-index-bottom-sep" aria-hidden="true"></div>
        </div>

      </div>
    </section>
  );
}
