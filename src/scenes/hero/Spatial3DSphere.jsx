import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const SOUND_NODES = [
  { id: 'voice', label: 'VOICE // CENTER', position: [0.35, 0.30, 0.35], color: '#5aa9ff' },
  { id: 'guitar', label: 'GUITAR // LEFT 45°', position: [-0.48, 0.12, 0.28], color: '#80bfff' },
  { id: 'bass', label: 'SUB-BASS // OMNI', position: [-0.25, -0.40, -0.25], color: '#3b82f6' },
  { id: 'ambience', label: 'AMBIENCE // HEIGHT +90°', position: [0.15, 0.52, -0.32], color: '#93c5fd' },
  { id: 'drums', label: 'DRUMS // RIGHT 60°', position: [0.46, -0.18, 0.30], color: '#60a5fa' },
];

export default function Spatial3DSphere({ opacityRef }) {
  const groupRef = useRef(null);
  const domRefs = useRef([]);

  const setDomRef = (i) => (el) => {
    domRefs.current[i] = el;
  };

  const orbitLines = useMemo(() => {
    const lines = [];

    const curve1 = new THREE.EllipseCurve(0, 0, 0.75, 0.75, 0, 2 * Math.PI, false, 0);
    const points1 = curve1.getPoints(64).map(p => new THREE.Vector3(p.x, 0, p.y));
    lines.push(new THREE.BufferGeometry().setFromPoints(points1));

    const curve2 = new THREE.EllipseCurve(0, 0, 0.85, 0.85, 0, 2 * Math.PI, false, 0);
    const points2 = curve2.getPoints(64).map(p => {
      const v = new THREE.Vector3(p.x, p.y * Math.sin(Math.PI / 4), p.y * Math.cos(Math.PI / 4));
      return v;
    });
    lines.push(new THREE.BufferGeometry().setFromPoints(points2));

    const curve3 = new THREE.EllipseCurve(0, 0, 0.70, 0.70, 0, 2 * Math.PI, false, 0);
    const points3 = curve3.getPoints(64).map(p => new THREE.Vector3(0, p.x, p.y));
    lines.push(new THREE.BufferGeometry().setFromPoints(points3));

    return lines;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const opacity = opacityRef?.current ?? 0;
    const isVisible = opacity > 0.05;
    groupRef.current.visible = isVisible;

    domRefs.current.forEach((el) => {
      if (el) {
        el.style.opacity = opacity;
        el.style.display = isVisible ? 'inline-flex' : 'none';
      }
    });

    if (isVisible) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} visible={false}>
      {/* 3D Orbit Curve Rings */}
      {orbitLines.map((geom, idx) => (
        <lineLoop key={idx} geometry={geom}>
          <lineBasicMaterial
            color="#5aa9ff"
            transparent
            opacity={0.25}
            linewidth={1}
          />
        </lineLoop>
      ))}

      {/* 5 Spatial Audio Sound Source Nodes */}
      {SOUND_NODES.map((node, i) => (
        <group key={node.id} position={node.position}>
          {/* Glowing node sphere */}
          <mesh>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshBasicMaterial color={node.color} />
          </mesh>

          {/* Pulse Halo */}
          <mesh scale={1.8}>
            <sphereGeometry args={[0.02, 12, 12]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.25} wireframe />
          </mesh>

          {/* 3D Technical Label */}
          <Html distanceFactor={2.6} position={[0.03, 0.02, 0]} transform={false}>
            <div
              ref={setDomRef(i)}
              className="spatial-3d-node-label"
              style={{ opacity: 0, display: 'none' }}
            >
              <span className="spatial-node-dot"></span>
              <span className="spatial-node-text">{node.label}</span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}
