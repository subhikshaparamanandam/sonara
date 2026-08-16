import React from 'react';
import Navbar from './components/navigation/Navbar';
import Hero from './components/hero/Hero';
import InsideSound from './components/sections/InsideSound/InsideSound';
import SpatialAudio from './components/sections/SpatialAudio/SpatialAudio';
import NoiseCancellation from './components/sections/NoiseCancellation/NoiseCancellation';
import RealLife from './components/sections/RealLife/RealLife';
import Materials from './components/sections/Materials/Materials';
import Technology from './components/sections/Technology/Technology';
import Engineering from './components/sections/Engineering/Engineering';
import FinalCTA from './components/sections/FinalCTA/FinalCTA';
import Footer from './components/footer/Footer';
import SonaraScrollStage from './scenes/hero/SonaraScrollStage';
import HeroScene from './scenes/hero/HeroScene';
import SoundToggle from './scenes/hero/SoundToggle';
import heroImage from './assets/images/sonara-x1-hero.png';
import './App.css';

/**
 * App — SONARA X1 Product Page
 *
 * Layout:
 *   Navbar
 *   Hero (mobile: contains 3D canvas; desktop: canvas hidden, sticky stage takes over)
 *   SonaraScrollStage [Mode B sticky canvas narrative]
 *     Left col: sticky HeroScene (desktop/tablet only)
 *     Right col: InsideSound, SpatialAudio, NoiseCancellation
 *   RealLife, Materials, Technology, Engineering, FinalCTA
 *   Footer
 *
 * GLB loading: useGLTF.preload() runs once. Both instances share the cached asset.
 * Active WebGL contexts: 1 on desktop (sticky), 1 on mobile (hero).
 */
export default function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        {/* 01-04 — STICKY SCROLL NARRATIVE (Single 3D Canvas across Hero + 3 Sections) */}
        <SonaraScrollStage
          canvas={<HeroScene fallbackImage={heroImage} />}
        >
          {/* 01 — HERO */}
          <Hero />

          {/* 02 — INSIDE THE SOUND */}
          <InsideSound />

          {/* 03 — SPATIAL AUDIO */}
          <SpatialAudio />

          {/* 04 — ADAPTIVE NOISE CANCELLATION */}
          <NoiseCancellation />
        </SonaraScrollStage>

        {/* 05 — BUILT FOR REAL LIFE */}
        <RealLife />

        {/* 06 — MATERIALS */}
        <Materials />

        {/* 07 — TECHNOLOGY */}
        <Technology />

        {/* 08 — ENGINEERING */}
        <Engineering />

        {/* 09 — FINAL CTA */}
        <FinalCTA />
      </main>

      {/* 10 — FOOTER */}
      <Footer />

      {/* 11 — INTERACTIVE AUDIO EXPERIENCE CONTROLLER */}
      <SoundToggle />
    </div>
  );
}
