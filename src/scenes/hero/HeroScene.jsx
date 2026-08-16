import React, { Suspense, Component, useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, useProgress } from '@react-three/drei';
import SonaraExplodedModel from './SonaraExplodedModel';
import Spatial3DSphere from './Spatial3DSphere';
import ANCNoiseField from './ANCNoiseField';
import ScrollController from './ScrollController';
import './HeroScene.css';

/**
 * StudioLighting
 * Dark obsidian studio aesthetic with directional key, fill, and signature electric-blue rim.
 */
function StudioLighting({ rimLightRef }) {
  return (
    <>
      <ambientLight intensity={0.36} />

      {/* Soft Front Key Light */}
      <directionalLight position={[-3, 3.5, 4]} intensity={2.6} color="#ffffff" />

      {/* Low-Intensity Fill Light */}
      <directionalLight position={[4, -1, -2]} intensity={0.45} color="#94a3b8" />

      {/* Signature Electric Blue Rim Light */}
      <directionalLight
        ref={rimLightRef}
        position={[3.5, 1.8, -3.2]}
        intensity={3.6}
        color="#5aa9ff"
      />

      {/* Overhead Soft Highlight */}
      <pointLight position={[0, 3.5, 0.5]} intensity={1.0} color="#ffffff" />

      {/* Studio Environment Map for Specular Reflection */}
      <Environment preset="studio" environmentIntensity={0.25} />
    </>
  );
}

/**
 * Premium Loading Progress Overlay
 * Reveals the X1 as an acoustic awaken discovery rather than a generic spinner.
 */
function LoadingOverlay() {
  const { progress, active } = useProgress();
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) {
      const timer = setTimeout(() => setIsFadingOut(true), 300);
      const doneTimer = setTimeout(() => setIsDone(true), 900);
      return () => { clearTimeout(timer); clearTimeout(doneTimer); };
    }
  }, [active, progress]);

  if (isDone) return null;

  return (
    <div className={`hero-3d-loader ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="loader-content">
        <div className="loader-brand">
          <span className="loader-dot"></span>
          <span className="loader-title">SONARA X1</span>
        </div>
        <div className="loader-subtitle">ACOUSTIC INSTRUMENT // AWAKENING</div>
        <div className="loader-progress-bar-wrap">
          <div
            className="loader-progress-bar-fill"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          ></div>
        </div>
        <div className="loader-percent">{Math.round(progress)}%</div>
      </div>
    </div>
  );
}

/**
 * WebGL Error Boundary
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, errorInfo) {
    console.warn('HeroScene WebGL rendering failed, using static fallback:', error, errorInfo);
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/**
 * WebGL Capability Check
 */
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

/**
 * HeroScene — Unified 3D Canvas
 *
 * Encapsulates:
 * 1. Single GLB load (SonaraExplodedModel) with separable mesh animations
 * 2. 3D Spatial Audio Sphere (Spatial3DSphere)
 * 3. 3D ANC Noise-to-Silence Field (ANCNoiseField)
 * 4. ScrollController coordinating GSAP timeline & cursor parallax
 */
export default function HeroScene({ fallbackImage }) {
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // 3D Subsystem Animation Refs (zero React state overhead)
  const modelGroupRef = useRef(null);
  const rimLightRef = useRef(null);
  const explodedProgressRef = useRef(0);
  const calloutsVisibleRef = useRef(0);
  const spatialOpacityRef = useRef(0);
  const noiseOpacityRef = useRef(0);
  const collapseProgressRef = useRef(0);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fallbackVisual = (
    <div className="hero-product-mask">
      <img
        src={fallbackImage}
        alt="SONARA X1 Premium Wireless Headphones"
        className="hero-product-image"
        loading="eager"
      />
    </div>
  );

  if (!webGLSupported) return fallbackVisual;

  const modelScale = isMobile ? 2.6 : 3.5;

  return (
    <WebGLErrorBoundary fallback={fallbackVisual}>
      <div className="hero-scene-container">
        <LoadingOverlay />
        <Canvas
          camera={{ position: [0, 0, 2.4], fov: 35 }}
          dpr={[1, Math.min(2, window.devicePixelRatio || 1)]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          className="hero-3d-canvas"
        >
          <StudioLighting rimLightRef={rimLightRef} />

          <ScrollController
            modelRef={modelGroupRef}
            rimLightRef={rimLightRef}
            explodedProgressRef={explodedProgressRef}
            calloutsVisibleRef={calloutsVisibleRef}
            spatialOpacityRef={spatialOpacityRef}
            noiseOpacityRef={noiseOpacityRef}
            collapseProgressRef={collapseProgressRef}
          />

          <Suspense fallback={null}>
            {/* 01-04: Single GLB Headphone Model with Exploded View Capability */}
            <SonaraExplodedModel
              ref={modelGroupRef}
              scale={modelScale}
              explodedProgressRef={explodedProgressRef}
              calloutsVisibleRef={calloutsVisibleRef}
            />

            {/* 05: 3D Spatial Audio Sphere with 5 Sound Source Nodes */}
            <Spatial3DSphere opacityRef={spatialOpacityRef} />

            {/* 06: 3D ANC Noise Interference & Inverse Waveform Collapse */}
            <ANCNoiseField
              noiseOpacityRef={noiseOpacityRef}
              collapseProgressRef={collapseProgressRef}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
