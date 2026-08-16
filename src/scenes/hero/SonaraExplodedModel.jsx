import React, { forwardRef, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Html } from '@react-three/drei';
import * as THREE from 'three';
import modelUrl from '../../assets/models/sonara-x1-optimized.glb?url';

useGLTF.preload(modelUrl);

/**
 * SonaraExplodedModel — Phase 5
 *
 * Phase 5 upgrades:
 * - Wider, more perceptible separation distances
 * - Staged sequential animation: shell first → cushion → driver → chamber → hinges
 * - 4 engineering callout pins with precise 3D coordinates
 * - Smooth 60fps lerp at 0.08 (slightly tighter for cinematic feel)
 */
const SonaraExplodedModel = forwardRef(function SonaraExplodedModel(
  { scale = 3.5, explodedProgressRef, calloutsVisibleRef },
  ref
) {
  const { scene } = useGLTF(modelUrl);

  const partsRef = useRef({
    cushion: null,
    driver: null,
    chamber: null,
    shell: null,
    hingeRight: null,
    sliderRight: null,
    hingeLeft: null,
    headband: null,
  });

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      // Hide audio cables
      if (
        child.name.includes('014') ||
        child.name.includes('015') ||
        child.name.includes('016') ||
        child.name.includes('017')
      ) {
        child.visible = false;
      }

      // Map mesh groups to named parts
      if (child.name.includes('006_low')) partsRef.current.cushion = child;
      if (child.name.includes('013_low')) partsRef.current.driver = child;
      if (child.name.includes('004_low')) partsRef.current.chamber = child;
      if (child.name.includes('002_low')) partsRef.current.shell = child;
      if (child.name.includes('007_low')) partsRef.current.hingeRight = child;
      if (child.name.includes('008_low')) partsRef.current.sliderRight = child;
      if (child.name.includes('009_low')) partsRef.current.hingeLeft = child;
      if (child.name.includes('001_low')) partsRef.current.headband = child;
    });

    return clone;
  }, [scene]);

  const currentProgress = useRef(0);

  useFrame(() => {
    const targetProgress = explodedProgressRef?.current ?? 0;

    // Smooth cinematic lerp
    currentProgress.current = THREE.MathUtils.lerp(
      currentProgress.current,
      targetProgress,
      0.08
    );

    const p = currentProgress.current;
    const parts = partsRef.current;

    // Staged sequential separation — each part leads the next
    // Phase 1 (0-0.3): shell opens, headband lifts
    // Phase 2 (0.2-0.6): cushion peels outward
    // Phase 3 (0.4-0.8): driver emerges
    // Phase 4 (0.6-1.0): chamber & hinges expand

    const stageSmoothstep = (p, start, end) => {
      const t = Math.max(0, Math.min(1, (p - start) / (end - start)));
      return t * t * (3 - 2 * t); // smoothstep
    };

    const shellP   = stageSmoothstep(p, 0.0, 0.4);
    const cushionP = stageSmoothstep(p, 0.15, 0.55);
    const driverP  = stageSmoothstep(p, 0.3, 0.7);
    const chamberP = stageSmoothstep(p, 0.45, 0.85);
    const hingeP   = stageSmoothstep(p, 0.55, 1.0);

    if (parts.shell)        parts.shell.position.z        =  3.2 * shellP;
    if (parts.cushion)      parts.cushion.position.z      = -4.2 * cushionP;
    if (parts.driver)       parts.driver.position.z       = -2.8 * driverP;
    if (parts.chamber)      parts.chamber.position.z      = -1.4 * chamberP;
    if (parts.hingeRight)   parts.hingeRight.position.x   =  2.2 * hingeP;
    if (parts.sliderRight)  parts.sliderRight.position.x  =  1.6 * hingeP;
    if (parts.hingeLeft)    parts.hingeLeft.position.x    = -2.2 * hingeP;
    if (parts.headband)     parts.headband.position.y     =  1.2 * shellP;
  });

  return (
    <group ref={ref} scale={scale} rotation={[0.08, -0.45, 0.02]} position={[0, -0.01, 0]}>
      {/* Geometric center compensation */}
      <group position={[0, 0.0576, 0]}>
        <primitive object={clonedScene} />
        <ExplodedCallouts visibleRef={calloutsVisibleRef} />
      </group>
    </group>
  );
});

/**
 * ExplodedCallouts
 * 4 engineering pins with strict phase-gated visibility.
 * Labels appear sequentially as their component emerges.
 */
function ExplodedCallouts({ visibleRef }) {
  const domRefs = useRef([]);
  const setDomRef = (i) => (el) => { domRefs.current[i] = el; };

  useFrame(() => {
    const val = visibleRef?.current ?? 0;
    const isVisible = val > 0.05;
    domRefs.current.forEach((el, i) => {
      if (!el) return;
      // Stagger each callout appearing
      const staggeredVal = Math.max(0, Math.min(1, (val - i * 0.15) / 0.4));
      el.style.opacity = staggeredVal;
      el.style.display = isVisible ? 'flex' : 'none';
    });
  });

  const callouts = [
    {
      pos: [-0.16, -0.04, -0.04],
      tag: 'ENGINEERING SPEC',
      title: '40MM TITANIUM DRIVER',
      desc: 'High-Flux NdFeB · 32Ω',
    },
    {
      pos: [-0.14, 0.05, 0.05],
      tag: 'ACOUSTIC CAVITY',
      title: 'SEALED CHAMBER',
      desc: '18cm³ Zero-Resonance',
    },
    {
      pos: [-0.15, -0.13, -0.06],
      tag: 'CONTACT SURFACE',
      title: 'ACOUSTIC FOAM',
      desc: 'Memory Contour · 40mm',
    },
    {
      pos: [0.15, 0.09, 0.01],
      tag: 'MECHANICS',
      title: 'PRECISION HINGE',
      desc: 'Grade-7075 Aluminium',
    },
  ];

  return (
    <group>
      {callouts.map((c, i) => (
        <mesh key={i} position={c.pos}>
          <Html distanceFactor={2.5} transform={false}>
            <div
              ref={setDomRef(i)}
              className="r3f-3d-callout"
              style={{ opacity: 0, display: 'none' }}
            >
              <span className="r3f-callout-dot" />
              <div className="r3f-callout-card">
                <span className="r3f-callout-tag">{c.tag}</span>
                <span className="r3f-callout-title">{c.title}</span>
                <span className="r3f-callout-desc">{c.desc}</span>
              </div>
            </div>
          </Html>
        </mesh>
      ))}
    </group>
  );
}

export default SonaraExplodedModel;
