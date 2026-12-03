'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LivingManuscriptProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

export function LivingManuscript({
  scrollProgressRef,
  reducedMotion,
  isMobile,
}: LivingManuscriptProps) {
  const rootRef = useRef<THREE.Group | null>(null);
  const leftCoverRef = useRef<THREE.Group | null>(null);
  const rightCoverRef = useRef<THREE.Group | null>(null);
  const pageRefs = useRef<(THREE.Group | null)[]>([null, null, null, null]);
  const lampRef = useRef<THREE.PointLight | null>(null);

  useFrame((state) => {
    const p = scrollProgressRef.current; // 0..1
    const t = state.clock.getElapsedTime();

    if (rootRef.current && !reducedMotion) {
      rootRef.current.position.y = 1.38 + Math.sin(t * 1.1) * 0.05;
    }
    // Book opens between p=0.05..0.28, pages turn sequentially p=0.22..0.58, settles p=0.82..1.0
    let openAmount = 1.0;
    if (!reducedMotion) {
      if (p < 0.28) {
        openAmount = THREE.MathUtils.smoothstep(p, 0.04, 0.28);
      } else if (p > 0.85) {
        openAmount = 1.0 - THREE.MathUtils.smoothstep(p, 0.85, 1.0) * 0.65;
      }
    }

    // Left cover opens from 0 (vertical closed) to -1.28 rad (open flat-ish)
    // Right cover opens from 0 to +1.28 rad
    const targetOpenAngle = 1.28 * openAmount;
    if (leftCoverRef.current) {
      leftCoverRef.current.rotation.z = THREE.MathUtils.lerp(
        leftCoverRef.current.rotation.z,
        targetOpenAngle,
        0.08,
      );
    }
    if (rightCoverRef.current) {
      rightCoverRef.current.rotation.z = THREE.MathUtils.lerp(
        rightCoverRef.current.rotation.z,
        -targetOpenAngle,
        0.08,
      );
    }

    // Individual sequential page turns (never all pages at once)
    const pageWindows: [number, number][] = [
      [0.20, 0.30],
      [0.30, 0.40],
      [0.40, 0.50],
      [0.50, 0.60],
    ];
    pageRefs.current.forEach((pg, idx) => {
      if (!pg) return;
      const [start, end] = pageWindows[idx];
      const turn = reducedMotion ? 0.5 : THREE.MathUtils.smoothstep(p, start, end);
      // Turn from right side (-1.18 rad) over to left side (+1.18 rad)
      const angle = THREE.MathUtils.lerp(-1.12 + idx * 0.04, 1.12 - idx * 0.04, turn) * openAmount;
      pg.rotation.z = THREE.MathUtils.lerp(pg.rotation.z, angle, 0.09);
    });

    if (lampRef.current) {
      const focusBoost = 1.0 - Math.min(1.0, Math.abs(p - 0.28) * 3.0);
      lampRef.current.intensity = 6 + focusBoost * 10;
    }
  });

  return (
    <group ref={rootRef} position={[isMobile ? 0 : -1.55, 1.38, 5.2]} rotation={[0.38, 0.25, 0]}>
      {/* Warm focused manuscript illumination */}
      <pointLight ref={lampRef} position={[0, 1.8, 0.8]} intensity={10} distance={7} color="#e7b978" />

      {/* Antique Wood & Brass Lectern Pedestal */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.24, 0.42, 1.6, 12]} />
        <meshStandardMaterial color="#2b1e16" roughness={0.78} metalness={0.12} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[2.1, 0.12, 1.55]} />
        <meshStandardMaterial color="#36251b" roughness={0.7} metalness={0.18} />
      </mesh>

      {/* Book Spine */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[0.16, 0.12, 1.28]} />
        <meshStandardMaterial color="#806747" roughness={0.45} metalness={0.65} />
      </mesh>

      {/* Left Hinged Cover */}
      <group ref={leftCoverRef} position={[-0.06, 0.04, 0]}>
        <mesh position={[-0.52, 0.02, 0]}>
          <boxGeometry args={[1.04, 0.06, 1.28]} />
          <meshStandardMaterial color="#261a14" roughness={0.68} metalness={0.15} />
        </mesh>
        {/* Brass Corner Clasps */}
        <mesh position={[-0.98, 0.055, 0.56]}>
          <boxGeometry args={[0.14, 0.025, 0.14]} />
          <meshStandardMaterial color="#c2a36a" roughness={0.32} metalness={0.82} />
        </mesh>
        <mesh position={[-0.98, 0.055, -0.56]}>
          <boxGeometry args={[0.14, 0.025, 0.14]} />
          <meshStandardMaterial color="#c2a36a" roughness={0.32} metalness={0.82} />
        </mesh>
      </group>

      {/* Right Hinged Cover */}
      <group ref={rightCoverRef} position={[0.06, 0.04, 0]}>
        <mesh position={[0.52, 0.02, 0]}>
          <boxGeometry args={[1.04, 0.06, 1.28]} />
          <meshStandardMaterial color="#261a14" roughness={0.68} metalness={0.15} />
        </mesh>
        <mesh position={[0.98, 0.055, 0.56]}>
          <boxGeometry args={[0.14, 0.025, 0.14]} />
          <meshStandardMaterial color="#c2a36a" roughness={0.32} metalness={0.82} />
        </mesh>
        <mesh position={[0.98, 0.055, -0.56]}>
          <boxGeometry args={[0.14, 0.025, 0.14]} />
          <meshStandardMaterial color="#c2a36a" roughness={0.32} metalness={0.82} />
        </mesh>
      </group>

      {/* 4 Individually Modelled Ivory Pages with Metallic Gold Edges */}
      {[0, 1, 2, 3].map((idx) => (
        <group
          key={idx}
          ref={(el) => {
            pageRefs.current[idx] = el;
          }}
          position={[0, 0.09 + idx * 0.008, 0]}
        >
          <mesh position={[0.48, 0, 0]}>
            <boxGeometry args={[0.94, 0.015, 1.18]} />
            <meshStandardMaterial
              color="#f2efe8"
              emissive="#b89a68"
              emissiveIntensity={idx === 1 ? 0.18 : 0.06}
              roughness={0.65}
            />
          </mesh>
          {/* Metallic Gold Page Edge */}
          <mesh position={[0.955, 0, 0]}>
            <boxGeometry args={[0.02, 0.018, 1.18]} />
            <meshStandardMaterial color="#c2a36a" metalness={0.85} roughness={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
