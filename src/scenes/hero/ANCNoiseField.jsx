import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 90;

export default function ANCNoiseField({ noiseOpacityRef, collapseProgressRef }) {
  const pointsRef = useRef(null);
  const waveMeshRef = useRef(null);

  // Generate deterministic noise particle positions
  const [positions, initialPositions] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const init = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 0.45 + Math.random() * 0.45;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      init[i * 3] = x;
      init[i * 3 + 1] = y;
      init[i * 3 + 2] = z;
    }
    return [pos, init];
  }, []);

  const pointGeom = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [positions]);

  useFrame((state, delta) => {
    const opacity = noiseOpacityRef?.current ?? 0;
    const collapse = collapseProgressRef?.current ?? 0;

    if (pointsRef.current) {
      pointsRef.current.visible = opacity > 0.01 && collapse < 0.99;
      pointsRef.current.material.opacity = opacity * (1 - collapse);

      const posAttr = pointsRef.current.geometry.attributes.position;
      const currentArr = posAttr.array;

      // Animate noise particles drifting and collapsing toward center
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const factor = Math.max(0, 1 - collapse * 1.5);
        const jitter = Math.sin(state.clock.elapsedTime * 8 + i) * 0.003 * (1 - collapse);

        currentArr[i * 3] = initialPositions[i * 3] * factor + jitter;
        currentArr[i * 3 + 1] = initialPositions[i * 3 + 1] * factor + jitter;
        currentArr[i * 3 + 2] = initialPositions[i * 3 + 2] * factor + jitter;
      }
      posAttr.needsUpdate = true;
    }

    // Inverse cancellation shockwave ring expanding
    if (waveMeshRef.current) {
      const isWaveActive = collapse > 0.05 && collapse < 0.95;
      waveMeshRef.current.visible = isWaveActive;
      if (isWaveActive) {
        const waveScale = 0.2 + collapse * 1.8;
        waveMeshRef.current.scale.setScalar(waveScale);
        waveMeshRef.current.material.opacity = Math.sin(collapse * Math.PI) * 0.6;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 3D Noise Frequency Particles */}
      <points ref={pointsRef} geometry={pointGeom}>
        <pointsMaterial
          size={0.015}
          color="#94a3b8"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* Inverse Cancellation Wavefront Sphere */}
      <mesh ref={waveMeshRef} scale={0.2}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color="#5aa9ff"
          transparent
          opacity={0.0}
          wireframe
        />
      </mesh>
    </group>
  );
}
