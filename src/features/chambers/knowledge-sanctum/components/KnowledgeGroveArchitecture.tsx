'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface KnowledgeGroveArchitectureProps {
  simplified: boolean;
  reducedMotion: boolean;
}

const BUSH_CLUSTERS = [
  { pos: [-5.8, 0.35, -3.2], scale: 1.1 },
  { pos: [-7.2, 0.4, -1.0], scale: 1.35 },
  { pos: [5.9, 0.35, -2.8], scale: 1.15 },
  { pos: [7.4, 0.45, -0.4], scale: 1.3 },
  { pos: [-4.2, 0.3, -6.5], scale: 1.4 },
  { pos: [4.5, 0.3, -6.2], scale: 1.35 },
  { pos: [0.2, 0.35, -7.8], scale: 1.5 },
  { pos: [-8.6, 0.4, -4.8], scale: 1.25 },
  { pos: [8.5, 0.4, -4.6], scale: 1.25 },
] as const;

const MOUNTAIN_PEAKS = [
  { pos: [-22, 4.5, -26], radius: 11, height: 13, color: '#0d221c' },
  { pos: [-11, 6.2, -30], radius: 13, height: 16.5, color: '#0b1c18' },
  { pos: [1, 5.4, -32], radius: 14, height: 15, color: '#0f2620' },
  { pos: [13, 6.8, -29], radius: 13, height: 17.5, color: '#0b1c18' },
  { pos: [24, 4.8, -25], radius: 11, height: 13.5, color: '#0d221c' },
  { pos: [-28, 3.8, -16], radius: 10, height: 11, color: '#0a1915' },
  { pos: [28, 4.0, -16], radius: 10, height: 11.5, color: '#0a1915' },
] as const;

function createFireflyGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = i * 2.39996;
    const radius = 1.6 + ((i * 37) % 100) * 0.09;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = 0.8 + ((i * 53) % 100) * 0.065;
    positions[i * 3 + 2] = Math.sin(angle) * radius - 1.5;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geo;
}

export function KnowledgeGroveArchitecture({
  simplified,
  reducedMotion,
}: KnowledgeGroveArchitectureProps) {
  const fireflyRef = useRef<THREE.Points>(null);

  const fireflyGeo = useMemo(
    () => createFireflyGeometry(reducedMotion ? 0 : simplified ? 45 : 110),
    [reducedMotion, simplified]
  );

  useEffect(() => {
    return () => {
      fireflyGeo.dispose();
    };
  }, [fireflyGeo]);

  useFrame((state, delta) => {
    if (fireflyRef.current && !reducedMotion) {
      fireflyRef.current.rotation.y += delta * 0.025;
      fireflyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.14;
    }
  });

  const bushes = simplified ? BUSH_CLUSTERS.slice(0, 6) : BUSH_CLUSTERS;

  return (
    <group position={[0, -0.35, 0]}>
      {/* Open-ground natural grassy meadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]} receiveShadow>
        <circleGeometry args={[38, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#1f5940" roughness={0.9} metalness={0.04} />
      </mesh>

      {/* Mossy earth mound beneath the foreground Knowledge Tree */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 4.8, 0.7, simplified ? 20 : 36]} />
        <meshStandardMaterial color="#276e4f" roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Natural stone pebbles around the tree mound */}
      {[-2.8, -1.9, 2.1, 3.0].map((x, idx) => (
        <mesh
          key={idx}
          position={[x, 0.14, idx % 2 === 0 ? 1.6 : -1.2]}
          rotation={[0.2, idx * 0.9, 0.1]}
        >
          <dodecahedronGeometry args={[0.32 + (idx % 2) * 0.14, 0]} />
          <meshStandardMaterial color="#2a3b35" roughness={0.88} metalness={0.08} />
        </mesh>
      ))}

      {/* Natural Bushes & Shrubs surrounding the open meadow */}
      {bushes.map((bush, idx) => (
        <group
          key={idx}
          position={[bush.pos[0], bush.pos[1], bush.pos[2]]}
          scale={bush.scale}
        >
          <mesh position={[0, 0.25, 0]}>
            <dodecahedronGeometry args={[0.72, 1]} />
            <meshStandardMaterial color="#266e4e" roughness={0.85} />
          </mesh>
          <mesh position={[-0.48, 0.12, 0.22]}>
            <dodecahedronGeometry args={[0.52, 1]} />
            <meshStandardMaterial color="#2f825c" roughness={0.85} />
          </mesh>
          <mesh position={[0.45, 0.15, -0.15]}>
            <dodecahedronGeometry args={[0.55, 1]} />
            <meshStandardMaterial color="#205d42" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Distant Natural Fantasy Mountain Range on the Horizon */}
      {MOUNTAIN_PEAKS.map((peak, idx) => (
        <mesh
          key={idx}
          position={[peak.pos[0], peak.pos[1], peak.pos[2]]}
          rotation={[0, idx * 0.45, 0]}
        >
          <coneGeometry args={[peak.radius, peak.height, simplified ? 5 : 7]} />
          <meshStandardMaterial color={peak.color} roughness={0.95} metalness={0.05} />
        </mesh>
      ))}

      {/* Soft twilight sky glow behind mountains */}
      <mesh position={[0, 12, -34]}>
        <circleGeometry args={[28, 32]} />
        <meshBasicMaterial
          color="#133d33"
          transparent
          opacity={0.35}
          fog={false}
          depthWrite={false}
        />
      </mesh>

      {/* Gentle glowing fireflies / nature pollen */}
      {!reducedMotion && (
        <points ref={fireflyRef} geometry={fireflyGeo}>
          <pointsMaterial
            color="#70DCCF"
            size={simplified ? 0.11 : 0.095}
            transparent
            opacity={0.72}
            sizeAttenuation
            depthWrite={false}
            fog={false}
          />
        </points>
      )}
    </group>
  );
}
