'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { IntroPhase, IntroTimelineValues } from '@/features/intro/types/intro.types';

interface WorldLightingProps {
  phase: IntroPhase;
  timelineValuesRef: React.MutableRefObject<IntroTimelineValues>;
}

export function WorldLighting({ phase, timelineValuesRef }: WorldLightingProps) {
  const entranceLightRef = useRef<THREE.PointLight | null>(null);
  const thresholdGlowRef = useRef<THREE.PointLight | null>(null);

  useFrame(() => {
    const doorP = phase === 'idle' ? 0 : timelineValuesRef.current.doorProgress;
    if (entranceLightRef.current) {
      entranceLightRef.current.intensity = 24 + doorP * 38;
    }
    if (thresholdGlowRef.current) {
      thresholdGlowRef.current.intensity = 8 + doorP * 68;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#0b1527', 0.0028]} />

      {/* Cool celestial hemisphere fill so dark sides never vanish */}
      <hemisphereLight args={['#a9c1dc', '#141e2c', 1.15]} />

      {/* Cool moonlight key light aligned with the moon & upper-left */}
      <directionalLight position={[-32, 54, 42]} intensity={2.15} color="#dce8f6" />

      {/* Gentle cool fill from front-right */}
      <directionalLight position={[38, 30, 36]} intensity={0.95} color="#96b0cc" />

      {/* Cool rim light from the moon behind the castle */}
      <directionalLight position={[8, 42, -65]} intensity={1.5} color="#8ba9c6" />

      {/* Subtle upward bounce light so the floating island underside & medallion stay legible */}
      <directionalLight position={[0, -32, 12]} intensity={0.75} color="#7e9bb8" />

      {/* Warm golden entrance light (brightens as the visitor enters) */}
      <pointLight
        ref={entranceLightRef}
        position={[0, 20.5, 17.8]}
        intensity={24}
        distance={26}
        decay={1.55}
        color="#e7b978"
      />

      {/* Warm golden-white threshold glow revealed behind the opening double doors */}
      <pointLight
        ref={thresholdGlowRef}
        position={[0, 20.5, 13.8]}
        intensity={8}
        distance={22}
        decay={1.45}
        color="#ffe0ad"
      />

      {/* Grand Hall central oculus downlight */}
      <pointLight position={[0, 31.5, 0]} intensity={55} distance={38} decay={1.4} color="#a4c2e0" />

      {/* Grand Hall north dais sanctuary glow */}
      <pointLight position={[0, 21.5, -11.0]} intensity={28} distance={26} decay={1.5} color="#9bb8d6" />
    </>
  );
}
