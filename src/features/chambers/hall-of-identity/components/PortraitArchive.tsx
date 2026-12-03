'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface PortraitArchiveProps {
  scrollProgressRef: React.MutableRefObject<number>;
  portraitFocus: boolean;
  isMobile: boolean;
}

export function PortraitArchive({
  scrollProgressRef,
  portraitFocus,
  isMobile,
}: PortraitArchiveProps) {
  const texture = useTexture('/images/vanshaj-profile.jpg', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
  });
  const lightRef = useRef<THREE.PointLight | null>(null);

  useFrame(() => {
    const p = scrollProgressRef.current;
    if (lightRef.current) {
      // Warm emphasis during Entrance (0-20%) and Portrait Alcove (40-60%)
      const alcoveFocus = 1.0 - Math.min(1.0, Math.abs(p - 0.5) * 3.5);
      lightRef.current.intensity = (portraitFocus ? 16 : 9) + alcoveFocus * 9;
    }
  });

  // Natural 3:4 portrait aspect ratio (1.8 wide x 2.4 tall)
  return (
    <group position={[isMobile ? 0 : 1.75, 2.05, 1.4]} rotation={[0, -0.28, 0]}>
      <pointLight ref={lightRef} position={[0, 1.2, 2.2]} intensity={12} distance={8} color="#f0d3a2" />

      {/* Stone Supporting Plinth */}
      <mesh position={[0, -1.75, 0]}>
        <boxGeometry args={[2.3, 0.6, 0.65]} />
        <meshStandardMaterial color="#343d4a" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Dark Walnut Outer Architectural Frame */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[2.16, 2.76, 0.16]} />
        <meshStandardMaterial color="#2b1e16" roughness={0.72} metalness={0.12} />
      </mesh>

      {/* Brushed Antique Brass Inner Bezel */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[1.94, 2.54, 0.08]} />
        <meshStandardMaterial color="#b89a68" roughness={0.34} metalness={0.8} />
      </mesh>

      {/* Top Arched Brass Crown */}
      <mesh position={[0, 1.38, -0.02]} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.02, 0.065, 10, 28, Math.PI]} />
        <meshStandardMaterial color="#b89a68" roughness={0.32} metalness={0.82} />
      </mesh>

      {/* Real Approved Portrait Surface (3:4 exact aspect ratio) */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[1.8, 2.4]} />
        <meshStandardMaterial map={texture} roughness={0.55} metalness={0.04} />
      </mesh>
    </group>
  );
}
