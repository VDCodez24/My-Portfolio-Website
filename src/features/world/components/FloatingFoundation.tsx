'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface FloatingFoundationProps {
  castleWidth?: number;
  castleDepth?: number;
  reducedMotion: boolean;
}

export function FloatingFoundation({
  castleWidth = 53.0,
  castleDepth = 48.2,
  reducedMotion,
}: FloatingFoundationProps) {
  const fragmentsRef = useRef<THREE.InstancedMesh | null>(null);

  const baseRadius = Math.max(castleWidth, castleDepth) * 0.54; // ~28.6 DU

  const fragmentData = useMemo(() => {
    const rng = seededRandom(90125);
    return Array.from({ length: 18 }, (_, i) => {
      const ang = (i / 18) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      const r = baseRadius * (0.35 + rng() * 0.72);
      const y = -4.5 + rng() * 7.5;
      const s = 0.7 + rng() * 1.45;
      return {
        x: Math.cos(ang) * r,
        y,
        z: Math.sin(ang) * r,
        rx: rng() * Math.PI,
        ry: rng() * Math.PI,
        sx: s * (0.8 + rng() * 0.5),
        sy: s * (0.6 + rng() * 0.8),
        sz: s * (0.8 + rng() * 0.5),
        phase: rng() * Math.PI * 2,
      };
    });
  }, [baseRadius]);

  useEffect(() => {
    const mesh = fragmentsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    fragmentData.forEach((f, idx) => {
      dummy.position.set(f.x, f.y, f.z);
      dummy.rotation.set(f.rx, f.ry, 0);
      dummy.scale.set(f.sx, f.sy, f.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [fragmentData]);

  useFrame((state) => {
    const mesh = fragmentsRef.current;
    if (!mesh || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    for (let i = 0; i < fragmentData.length; i++) {
      const f = fragmentData[i];
      dummy.position.set(f.x, f.y + Math.sin(t * 0.45 + f.phase) * 0.28, f.z);
      dummy.rotation.set(f.rx, f.ry + t * 0.04, 0);
      dummy.scale.set(f.sx, f.sy, f.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group name="Celestial_Floating_Foundation" raycast={() => null}>
      {/* Upper octagonal ancient stone collar just below the castle's rock shoulder */}
      <mesh position={[0, 8.8, 0]} rotation={[0, Math.PI / 8, 0]}>
        <cylinderGeometry args={[baseRadius, baseRadius * 0.94, 1.4, 8]} />
        <meshStandardMaterial color="#1f2836" roughness={0.86} metalness={0.08} />
      </mesh>

      {/* Secondary stepped stone ring */}
      <mesh position={[0, 7.5, 0]} rotation={[0, Math.PI / 8, 0]}>
        <cylinderGeometry args={[baseRadius * 0.92, baseRadius * 0.72, 1.3, 8]} />
        <meshStandardMaterial color="#161d28" roughness={0.9} metalness={0.06} />
      </mesh>

      {/* Lower tapering rock core */}
      <mesh position={[0, 4.1, 0]} rotation={[0, Math.PI / 8, 0]}>
        <coneGeometry args={[baseRadius * 0.71, 5.6, 8]} />
        <meshStandardMaterial color="#101620" roughness={0.95} metalness={0.04} />
      </mesh>

      {/* Restrained antique-gold engraved ring border */}
      <mesh position={[0, 9.52, 0]} rotation={[Math.PI / 2, 0, Math.PI / 8]}>
        <torusGeometry args={[baseRadius * 0.96, 0.14, 8, 8]} />
        <meshStandardMaterial color="#9e8252" roughness={0.42} metalness={0.72} />
      </mesh>

      {/* Subtle cool blue atmospheric rim glow around outer foundation */}
      <mesh position={[0, 8.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[baseRadius * 1.01, 0.22, 8, 48]} />
        <meshBasicMaterial color="#4e749e" transparent opacity={0.18} depthWrite={false} />
      </mesh>

      {/* Detached floating stone fragments underneath */}
      <instancedMesh
        ref={fragmentsRef}
        args={[undefined, undefined, fragmentData.length]}
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#1c2430" roughness={0.92} metalness={0.05} />
      </instancedMesh>
    </group>
  );
}
