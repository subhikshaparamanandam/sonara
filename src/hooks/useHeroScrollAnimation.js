/**
 * useHeroScrollAnimation.js — PHASE 5
 *
 * CINEMATIC SCROLL NARRATIVE: SONARA X1 AS INTERACTIVE PRODUCT FILM
 *
 * 6-act continuous 3D story:
 * 0.0 → 0.5  ACT 1: HERO — Wide heroic product reveal, cursor parallax
 * 0.5 → 1.0  ACT 2: ENTER THE SOUND — Camera macro push-in toward earcup
 * 1.0 → 1.5  ACT 3: EXPLODED ENGINEERING — Sequential component separation + callouts
 * 1.5 → 2.0  ACT 4: SPATIAL AUDIO — 3D orbiting soundstage, camera orbits
 * 2.0 → 2.5  ACT 5: NOISE INFLUX — Dense chaotic ANC noise field builds
 * 2.5 → 3.0  ACT 6: CANCELLATION → OBSIDIAN SILENCE — Inverse wave collapse
 *
 * Zero React state in animation loop. Direct Three.js ref mutation.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { audioEngine } from '../audio/SonaraAudioEngine';

gsap.registerPlugin(ScrollTrigger);

function getResponsiveConfig() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
  if (w >= 1024) {
    return { rot: 1.0, cam: 1.0, pos: 1.0, scrub: 1.8, baseScale: 3.5 };
  } else if (w >= 768) {
    return { rot: 0.7, cam: 0.6, pos: 0.7, scrub: 1.8, baseScale: 3.2 };
  } else {
    return { rot: 0.45, cam: 0.35, pos: 0.45, scrub: 2.2, baseScale: 2.6 };
  }
}

export function useHeroScrollAnimation({
  modelRef,
  cameraRef,
  rimLightRef,
  explodedProgressRef,
  calloutsVisibleRef,
  spatialOpacityRef,
  noiseOpacityRef,
  collapseProgressRef,
  techModeRef,
}) {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.__SONARA_DISABLE_SCROLL_ANIM) return;

    let cancelled = false;
    let st = null;
    let tl = null;
    let rafId = null;
    let resizeTimer = null;

    function buildTimeline() {
      if (cancelled) return;

      const model = modelRef?.current;
      const camera = cameraRef?.current;
      const rimLight = rimLightRef?.current;
      const stageEl =
        document.querySelector('.sonara-3d-stage') ||
        document.getElementById('sonara-scroll-narrative');

      if (!model || !camera || !stageEl) {
        rafId = requestAnimationFrame(buildTimeline);
        return;
      }

      if (tl) { tl.kill(); tl = null; }
      if (st) { st.kill(); st = null; }

      const cfg = getResponsiveConfig();

      // ── Proxy: all animated values live here, never in React state ──────────
      const proxy = {
        // Model
        rotY: -0.45,
        rotX: 0.08,
        rotZ: 0.02,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 1.0,
        // Camera
        camX: 0.0,
        camY: 0.0,
        camZ: 2.4,
        camFov: 35,
        // Lighting
        rimIntensity: 3.2,
        keyIntensity: 2.6,
        fillIntensity: 0.45,
        ambientIntensity: 0.36,
        // Subsystems
        explodedProgress: 0.0,
        calloutsVisible: 0.0,
        spatialOpacity: 0.0,
        noiseOpacity: 0.0,
        collapseProgress: 0.0,
        // 2D Overlay
        fieldOpacity: 0.4,
        fieldScale: 1.0,
        fieldRot: 0,
      };

      const stickyEl = stageEl.querySelector('.scroll-stage-sticky') || stageEl;

      // ── Key, fill, and ambient light refs (grabbed once) ────────────────────
      // We'll find these dynamically during apply
      let keyLight = null;
      let fillLight = null;
      let ambientLight = null;

      // Search the scene for extra lights after model loads
      const findSceneLights = () => {
        const canvas = stickyEl.querySelector('canvas');
        // We mutate via rimLightRef for the blue rim; other lights are handled via proxy
        // to animate them we'll forward values as CSS vars for now
      };
      findSceneLights();

      // ── Apply proxy → Three.js objects ──────────────────────────────────────
      function applyProxy() {
        if (!model || !camera || cancelled) return;

        // Store base values so cursor parallax can blend on top
        model.userData = model.userData || {};
        model.userData.baseRotY = proxy.rotY;
        model.userData.baseRotX = proxy.rotX;
        model.userData.baseRotZ = proxy.rotZ;
        model.userData.basePosX = proxy.posX;
        model.userData.basePosY = proxy.posY;

        model.rotation.y = proxy.rotY;
        model.rotation.x = proxy.rotX;
        model.rotation.z = proxy.rotZ;
        model.position.x = proxy.posX;
        model.position.y = proxy.posY;
        model.scale.setScalar(cfg.baseScale * proxy.scaleRel);

        camera.position.z = proxy.camZ;
        camera.position.y = proxy.camY;
        camera.position.x = proxy.camX;
        camera.fov = proxy.camFov;
        camera.updateProjectionMatrix();

        if (rimLight) rimLight.intensity = proxy.rimIntensity;

        // Forward subsystem refs
        if (explodedProgressRef) explodedProgressRef.current = proxy.explodedProgress;
        if (calloutsVisibleRef)  calloutsVisibleRef.current  = proxy.calloutsVisible;
        if (spatialOpacityRef)   spatialOpacityRef.current   = proxy.spatialOpacity;
        if (noiseOpacityRef)     noiseOpacityRef.current     = proxy.noiseOpacity;
        if (collapseProgressRef) collapseProgressRef.current = proxy.collapseProgress;

        // CSS vars for 2D overlays
        if (stickyEl) {
          stickyEl.style.setProperty('--field-opacity', proxy.fieldOpacity);
          stickyEl.style.setProperty('--field-scale', proxy.fieldScale);
          stickyEl.style.setProperty('--field-rotation', `${proxy.fieldRot}deg`);
          stickyEl.style.setProperty('--spatial-opacity', proxy.spatialOpacity);
          stickyEl.style.setProperty('--anc-noise-opacity', proxy.noiseOpacity);
          stickyEl.style.setProperty('--anc-collapse-progress', proxy.collapseProgress);
          // Expose ambient and key for Canvas lighting via CSS vars
          stickyEl.style.setProperty('--ambient-intensity', proxy.ambientIntensity);
          stickyEl.style.setProperty('--key-intensity', proxy.keyIntensity);
        }

        // Audio
        if (proxy.noiseOpacity > 0.05) {
          const effectiveNoise = proxy.noiseOpacity * (1 - proxy.collapseProgress);
          audioEngine.setANCNoiseLevel(effectiveNoise);
        } else {
          audioEngine.setANCNoiseLevel(0);
        }
      }

      applyProxy();

      tl = gsap.timeline({ paused: true, onUpdate: applyProxy });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 1 — HERO: 0.0 → 0.5
      // Wide studio presentation. Model breathes. Rim light shimmers.
      // Camera very slowly approaches to build anticipation.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.5,
        rotY: -0.45 + 0.12 * cfg.rot,       // gentle counter-clockwise sweep
        rotX: 0.08 - 0.015 * cfg.rot,
        rotZ: 0.02,
        posX: -0.015 * cfg.pos,
        posY: 0.012 * cfg.pos,
        scaleRel: 0.99,
        camX: 0.0,
        camY: 0.02 * cfg.cam,
        camZ: 2.4 - 0.08 * cfg.cam,         // very subtle approach
        camFov: 35,
        rimIntensity: 3.8,
        ambientIntensity: 0.30,
        keyIntensity: 2.8,
        fieldOpacity: 0.55,
        fieldScale: 0.95,
        fieldRot: 4,
        explodedProgress: 0,
        calloutsVisible: 0,
        spatialOpacity: 0,
        noiseOpacity: 0,
        collapseProgress: 0,
        ease: 'power1.inOut',
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 2a — ENTER THE SOUND: 0.5 → 0.75
      // Camera begins its push-in toward the right earcup.
      // Model rotates to present the earcup driver face.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.25,
        rotY: -0.45 + 0.28 * cfg.rot,       // earcup faces viewer
        rotX: 0.06 - 0.012 * cfg.rot,
        rotZ: 0.01,
        posX: 0.025 * cfg.pos,
        posY: -0.02 * cfg.pos,
        scaleRel: 0.97,
        camX: 0.02 * cfg.cam,
        camY: 0.03 * cfg.cam,
        camZ: 2.4 - 0.3 * cfg.cam,          // push in
        camFov: 33.5,                        // slight FOV tighten = optical zoom
        rimIntensity: 4.2,
        ambientIntensity: 0.28,
        keyIntensity: 3.0,
        fieldOpacity: 0.85,
        fieldScale: 0.88,
        fieldRot: 10,
        calloutsVisible: 0,
        spatialOpacity: 0,
        noiseOpacity: 0,
        collapseProgress: 0,
        ease: 'power2.in',
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 2b — INSIDE THE SOUND: 0.75 → 1.0
      // Camera is now very close. Acoustic field fully surrounds earcup.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.25,
        rotY: -0.45 + 0.38 * cfg.rot,
        rotX: 0.04 - 0.008 * cfg.rot,
        rotZ: 0.0,
        posX: 0.03 * cfg.pos,
        posY: -0.035 * cfg.pos,
        scaleRel: 0.96,
        camX: 0.03 * cfg.cam,
        camY: 0.04 * cfg.cam,
        camZ: 2.4 - 0.36 * cfg.cam,         // macro inspection depth
        camFov: 32.5,
        rimIntensity: 4.6,
        ambientIntensity: 0.24,
        keyIntensity: 3.2,
        fieldOpacity: 0.70,
        fieldScale: 1.15,
        fieldRot: 18,
        calloutsVisible: 0,
        spatialOpacity: 0,
        noiseOpacity: 0,
        collapseProgress: 0,
        ease: 'power2.out',
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 3a — EXPLODED VIEW INITIATED: 1.0 → 1.25
      // Camera pulls back slightly for a better engineering overview.
      // Components begin to separate.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.25,
        rotY: -0.45 + 0.52 * cfg.rot,       // rotated for better component separation view
        rotX: 0.07 * cfg.rot,
        rotZ: -0.01,
        posX: 0.01 * cfg.pos,
        posY: -0.01 * cfg.pos,
        scaleRel: 0.95,
        camX: -0.04 * cfg.cam,              // slight left shift for composition
        camY: 0.05 * cfg.cam,
        camZ: 2.4 - 0.24 * cfg.cam,        // slightly back from macro to show separation
        camFov: 33,
        rimIntensity: 5.0,
        ambientIntensity: 0.32,
        keyIntensity: 3.4,
        fieldOpacity: 0.15,
        explodedProgress: 0.55,             // half-separated
        calloutsVisible: 0,
        spatialOpacity: 0,
        noiseOpacity: 0,
        collapseProgress: 0,
        ease: 'power2.inOut',
        onStart: () => audioEngine.playMechanicalClick(),
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 3b — FULL EXPLODED + CALLOUTS: 1.25 → 1.5
      // Full separation. Engineering callouts appear. Camera does slow orbit.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.25,
        rotY: -0.45 + 0.72 * cfg.rot,       // slow inspection orbit
        rotX: 0.09 * cfg.rot,
        rotZ: -0.015,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 0.94,
        camX: -0.06 * cfg.cam,
        camY: 0.06 * cfg.cam,
        camZ: 2.4 - 0.18 * cfg.cam,
        camFov: 34,
        rimIntensity: 5.2,
        ambientIntensity: 0.35,
        keyIntensity: 3.6,
        fieldOpacity: 0.0,
        explodedProgress: 1.0,              // maximum separation
        calloutsVisible: 1.0,
        spatialOpacity: 0.0,
        noiseOpacity: 0.0,
        collapseProgress: 0.0,
        ease: 'power1.inOut',
        onStart: () => audioEngine.playMechanicalClick(),
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 4a — RECONVERGENCE: 1.5 → 1.7
      // Components reassemble. Camera widens.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.2,
        rotY: -0.45 + 0.82 * cfg.rot,
        rotX: 0.04,
        rotZ: 0.0,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 0.95,
        camX: 0.0,
        camY: 0.02 * cfg.cam,
        camZ: 2.38,
        camFov: 34.5,
        rimIntensity: 4.0,
        ambientIntensity: 0.30,
        keyIntensity: 2.8,
        explodedProgress: 0.0,              // reconverge
        calloutsVisible: 0.0,
        spatialOpacity: 0.3,               // spatial field starts bleeding in
        noiseOpacity: 0.0,
        collapseProgress: 0.0,
        ease: 'power2.inOut',
        onStart: () => audioEngine.playSpatialPing(-0.4),
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 4b — SPATIAL AUDIO SOUNDSTAGE: 1.7 → 2.0
      // Full 3D spatial sphere visible. Model at center. Camera orbiting.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.3,
        rotY: -0.45 + 1.1 * cfg.rot,        // continued slow orbit
        rotX: 0.035,
        rotZ: 0.0,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 0.93,
        camX: 0.04 * cfg.cam,
        camY: 0.03 * cfg.cam,
        camZ: 2.42,                          // slightly back for full sphere view
        camFov: 36,                          // slightly wider FOV to see full acoustic sphere
        rimIntensity: 3.5,
        ambientIntensity: 0.28,
        keyIntensity: 2.5,
        explodedProgress: 0.0,
        calloutsVisible: 0.0,
        spatialOpacity: 1.0,
        noiseOpacity: 0.0,
        collapseProgress: 0.0,
        ease: 'power1.inOut',
        onStart: () => audioEngine.playSpatialPing(0.6),
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 5 — NOISE INTRUSION: 2.0 → 2.5
      // Spatial field collapses. Environmental noise floods in.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.5,
        rotY: -0.45 + 1.18 * cfg.rot,
        rotX: 0.04,
        rotZ: 0.005,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 0.955,
        camX: 0.0,
        camY: 0.01 * cfg.cam,
        camZ: 2.38,
        camFov: 35,
        rimIntensity: 2.6,
        ambientIntensity: 0.22,
        keyIntensity: 2.2,
        spatialOpacity: 0.0,                // sphere fades out
        noiseOpacity: 1.0,                  // noise floods in
        collapseProgress: 0.12,
        ease: 'power2.in',
      });

      // ═══════════════════════════════════════════════════════════════════════
      // ACT 6 — ANC CANCELLATION → OBSIDIAN SILENCE: 2.5 → 3.0
      // Inverse wave emits from headphone. Noise collapses inward.
      // Lighting dims to near-zero. X1 isolated in near-darkness.
      // ═══════════════════════════════════════════════════════════════════════
      tl.to(proxy, {
        duration: 0.5,
        rotY: -0.45 + 1.26 * cfg.rot,       // final locked orientation
        rotX: 0.05,
        rotZ: 0.0,
        posX: 0.0,
        posY: 0.0,
        scaleRel: 0.96,
        camX: 0.0,
        camY: 0.0,
        camZ: 2.45,                          // slight pull-back into silence
        camFov: 34,
        rimIntensity: 1.6,                   // near-off, isolated
        ambientIntensity: 0.12,              // very dark
        keyIntensity: 1.2,
        fieldOpacity: 0.0,
        explodedProgress: 0.0,
        calloutsVisible: 0.0,
        spatialOpacity: 0.0,
        noiseOpacity: 0.0,
        collapseProgress: 1.0,              // complete silence
        ease: 'power2.out',
      });

      // ── ScrollTrigger mapped to sticky stage wrapper ─────────────────────
      st = ScrollTrigger.create({
        trigger: stageEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: cfg.scrub,
        animation: tl,
        invalidateOnRefresh: true,
      });

      ScrollTrigger.refresh();
      initializedRef.current = true;
      console.info('[SONARA P5] Cinematic scroll narrative initialized.', cfg);
    }

    buildTimeline();

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!cancelled) buildTimeline();
      }, 150);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      if (st) st.kill();
      if (tl) tl.kill();
      initializedRef.current = false;
    };
  }, [modelRef, cameraRef]);
}
