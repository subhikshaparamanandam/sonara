/**
 * ScrollController.jsx
 *
 * Bridge component living inside <Canvas>.
 * 1. Tracks live PerspectiveCamera & passes all 3D subsystem refs to useHeroScrollAnimation.
 * 2. Implements subtle desktop cursor parallax with smooth damping (disabled on mobile & reduced-motion).
 */

import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useHeroScrollAnimation } from '../../hooks/useHeroScrollAnimation';

export default function ScrollController({
  modelRef,
  rimLightRef,
  explodedProgressRef,
  calloutsVisibleRef,
  spatialOpacityRef,
  noiseOpacityRef,
  collapseProgressRef,
}) {
  const { camera } = useThree();
  const cameraRef = useRef(camera);

  // Normalized mouse coordinates (-1 to 1)
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isParallaxEnabled = useRef(true);

  // Sync camera reference
  useEffect(() => {
    cameraRef.current = camera;
  }, [camera]);

  // Detect mobile & prefers-reduced-motion for cursor parallax
  useEffect(() => {
    const checkParallax = () => {
      const isMobile = window.innerWidth < 768;
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      isParallaxEnabled.current = !isMobile && !isReduced;
    };

    checkParallax();
    window.addEventListener('resize', checkParallax);

    const handleMouseMove = (e) => {
      if (!isParallaxEnabled.current) return;
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = normX;
      mouseRef.current.targetY = normY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', checkParallax);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Smooth micro-parallax in useFrame
  useFrame(() => {
    if (!isParallaxEnabled.current || !modelRef?.current) return;

    // Smooth lerp damping
    mouseRef.current.x = THREE.MathUtils.lerp(
      mouseRef.current.x,
      mouseRef.current.targetX,
      0.05
    );
    mouseRef.current.y = THREE.MathUtils.lerp(
      mouseRef.current.y,
      mouseRef.current.targetY,
      0.05
    );

    // Micro rotation and position offsets on the model group
    const rotOffsetX = mouseRef.current.y * 0.05;
    const rotOffsetY = mouseRef.current.x * 0.08;

    const model = modelRef.current;
    model.userData = model.userData || {};
    const baseRotX = model.userData.baseRotX ?? 0.08;
    const baseRotY = model.userData.baseRotY ?? -0.45;
    const basePosX = model.userData.basePosX ?? 0;
    const basePosY = model.userData.basePosY ?? 0;

    model.rotation.x = baseRotX + rotOffsetX;
    model.rotation.y = baseRotY + rotOffsetY;
    model.position.x = basePosX + mouseRef.current.x * 0.015;
    model.position.y = basePosY + mouseRef.current.y * 0.015;
  });

  // Activate master scroll choreography hook
  useHeroScrollAnimation({
    modelRef,
    cameraRef,
    rimLightRef,
    explodedProgressRef,
    calloutsVisibleRef,
    spatialOpacityRef,
    noiseOpacityRef,
    collapseProgressRef,
  });

  return null;
}
