'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface IdentityCompassProps {
  scrollProgressRef: React.MutableRefObject<number>;
  targetBearingAngleRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

export function IdentityCompass({
  scrollProgressRef,
  targetBearingAngleRef,
  reducedMotion,
  isMobile,
}: IdentityCompassProps) {
  const outerRingRef = useRef<THREE.Mesh | null>(null);
  const needleRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current;

    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z = THREE.MathUtils.lerp(
        outerRingRef.current.rotation.z,
        p * Math.PI * 0.75,
        0.06,
      );
    }

    if (needleRef.current) {
      const subtleOsc = reducedMotion ? 0 : Math.sin(state.clock.getElapsedTime() * 1.1) * 0.06;
      const desired = targetBearingAngleRef.current + p * 1.4 + subtleOsc;
      needleRef.current.rotation.y = THREE.MathUtils.lerp(
        needleRef.current.rotation.y,
        desired,
        0.08 + delta * 0.5,
      );
    }
  });

  const markers = isMobile ? 8 : 12;

  return (
    <group position={[isMobile ? 0 : 1.55, 1.4, -3.2]} rotation={[0.52, -0.22, 0]}>
      {/* Stone & Bronze Pedestal */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.32, 0.52, 1.6, 12]} />
        <meshStandardMaterial color="#343d4a" roughness={0.82} metalness={0.15} />
      </mesh>

      {/* Circular Outer Housing */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.11, 14, 48]} />
        <meshStandardMaterial color="#806747" metalness={0.78} roughness={0.34} />
      </mesh>

      {/* Dark Glass Compass Dial Base */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[1.32, 1.32, 0.08, 36]} />
        <meshStandardMaterial color="#121720" roughness={0.25} metalness={0.4} />
      </mesh>

      {/* Rotating Metallic Compass Ring */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.12, 0.045, 10, 42]} />
        <meshStandardMaterial color="#c2a36a" metalness={0.85} roughness={0.26} />
      </mesh>

      {/* Engraved Directional Markers */}
      {Array.from({ length: markers }, (_, i) => {
        const ang = (i / markers) * Math.PI * 2;
        const r = 1.16;
        return (
          <mesh key={i} position={[Math.cos(ang) * r, 0.03, Math.sin(ang) * r]} rotation={[0, -ang, 0]}>
            <boxGeometry args={[i % 3 === 0 ? 0.16 : 0.09, 0.04, 0.04]} />
            <meshStandardMaterial color="#f2efe8" metalness={0.6} roughness={0.3} />
          </mesh>
        );
      })}

      {/* Central Directional Needle */}
      <group ref={needleRef} position={[0, 0.1, 0]}>
        {/* North pointer (Brass/Gold) */}
        <mesh position={[0, 0, -0.48]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.11, 0.96, 4]} />
          <meshStandardMaterial color="#c2a36a" emissive="#806747" emissiveIntensity={0.45} metalness={0.85} roughness={0.22} />
        </mesh>
        {/* South counterweight (Silver-steel) */}
        <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.09, 0.84, 4]} />
          <meshStandardMaterial color="#788995" metalness={0.78} roughness={0.32} />
        </mesh>
      </group>

      {/* Softly Illuminated Central Core Jewel & Pulsing Halo Ring */}
      <mesh position={[0, 0.14, 0]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#f2efe8" emissive="#b89a68" emissiveIntensity={1.6} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.018, 8, 48]} />
        <meshStandardMaterial color="#8ba9c6" emissive="#8ba9c6" emissiveIntensity={1.1} transparent opacity={0.7} />
      </mesh>
      <pointLight position={[0, 0.75, 0]} intensity={12} distance={7} color="#b89a68" />
    </group>
  );
}
