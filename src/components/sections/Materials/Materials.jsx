import React from 'react';
import './Materials.css';

const materials = [
  {
    index: '01',
    spec: 'MATERIAL SPEC #01',
    title: 'AEROSPACE\nALUMINIUM',
    description: 'Precision-milled for strength and elegance.',
    detail: 'Anodized grade-7075 aluminium structure offering ultra-lightweight rigidity and timeless metallic luster.',
    texture: 'aluminium',
    align: 'left',
  },
  {
    index: '02',
    spec: 'MATERIAL SPEC #02',
    title: 'PREMIUM\nLEATHER',
    description: 'Soft, breathable, durable.',
    detail: 'Sustainably sourced full-grain protein leather engineered to resist wear while maintaining supple touch.',
    texture: 'leather',
    align: 'right',
  },
  {
    index: '03',
    spec: 'MATERIAL SPEC #03',
    title: 'ACOUSTIC\nMESH',
    description: 'Engineered for optimal sound flow.',
    detail: 'Custom woven micro-filament mesh that allows maximum acoustic transparency with total dust protection.',
    texture: 'mesh',
    align: 'left',
  },
  {
    index: '04',
    spec: 'MATERIAL SPEC #04',
    title: 'MEMORY\nFOAM',
    description: 'Contours that adapt to you.',
    detail: 'Viscoelastic heat-sensitive foam that redistributes clamping force evenly across acoustic contact points.',
    texture: 'foam',
    align: 'right',
  }
];

export default function Materials() {
  return (
    <section className="section-materials" id="design">
      <div className="container materials-container">

        {/* Editorial Header */}
        <div className="materials-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            <span>MATERIAL SCIENCE // 06</span>
          </div>

          <h2 className="section-heading">
            CRAFTED<br />
            <span className="text-gradient">TO ENDURE.</span>
          </h2>

          <p className="section-description">
            Where form meets function.
          </p>
        </div>

        {/* Asymmetric Editorial Material Rows */}
        <div className="materials-editorial">
          {materials.map((mat, index) => (
            <div
              className={`material-row material-row--${mat.align}`}
              key={index}
            >
              {/* Large editorial number */}
              <div className="material-large-index" aria-hidden="true">
                {mat.index}
              </div>

              {/* Material content block */}
              <div className="material-content-block">
                <span className="material-spec-label">{mat.spec}</span>
                <h3 className="material-title">{mat.title}</h3>
                <p className="material-subtitle">{mat.description}</p>
                <p className="material-detail">{mat.detail}</p>
              </div>

              {/* Physical texture swatch */}
              <div className={`material-swatch material-swatch--${mat.texture}`} aria-hidden="true">
                <div className="swatch-inner"></div>
              </div>

              {/* Separator */}
              <div className="material-sep" aria-hidden="true"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
