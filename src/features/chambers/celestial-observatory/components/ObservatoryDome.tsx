'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ObservatoryDomeProps {
  simplified: boolean;
  reducedMotion: boolean;
}

const RIB_COUNT_DESKTOP = 12;
const RIB_COUNT_SIMPLE = 6;
const COLUMN_ANGLES = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * Math.PI * 2);

export function ObservatoryDome({ simplified, reducedMotion }: ObservatoryDomeProps) {
  const shutterLeftRef = useRef<THREE.Mesh>(null);
  const shutterRightRef = useRef<THREE.Mesh>(null);
  const entranceProgressRef = useRef(reducedMotion ? 1 : 0);

  useFrame((_, delta) => {
    if (!shutterLeftRef.current || !shutterRightRef.current) return;
    if (entranceProgressRef.current < 1) {
      entranceProgressRef.current = Math.min(1, entranceProgressRef.current + delta * 0.45);
    }
    const openOffset = THREE.MathUtils.smoothstep(entranceProgressRef.current, 0, 1) * 1.45;
    shutterLeftRef.current.position.x = -1.1 - openOffset;
    shutterRightRef.current.position.x = 1.1 + openOffset;
  });

  const ribCount = simplified ? RIB_COUNT_SIMPLE : RIB_COUNT_DESKTOP;
  const ribIndices = Array.from({ length: ribCount }, (_, i) => i);
  const columns = simplified ? COLUMN_ANGLES.filter((_, i) => i % 2 === 0) : COLUMN_ANGLES;

  return (
    <group position={[0, -3.4, -1.5]}>
      {/* Matte dark stone observatory floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[15.5, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#0b1224" roughness={0.86} metalness={0.22} />
      </mesh>

      {/* Curved elevated observation walkway ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <ringGeometry args={[7.4, 10.6, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#131e3b" roughness={0.62} metalness={0.45} />
      </mesh>

      {/* Brushed silver & brass floor calibration rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[4.4, 4.52, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#9D8966" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[7.35, 7.45, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#AAB8CA" roughness={0.38} metalness={0.78} />
      </mesh>

      {/* Tall architectural support columns around the perimeter */}
      {columns.map((angle, idx) => {
        const radius = 12.2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <group key={idx} position={[x, 4.2, z]} rotation={[0, -angle, 0]}>
            <mesh>
              <boxGeometry args={[0.55, 8.4, 0.85]} />
              <meshStandardMaterial color="#101A35" roughness={0.5} metalness={0.62} />
            </mesh>
            {/* Subtle vertical silver trim */}
            <mesh position={[-0.29, 0, 0]}>
              <boxGeometry args={[0.04, 8.2, 0.2]} />
              <meshStandardMaterial
                color="#72D6F2"
                emissive="#72D6F2"
                emissiveIntensity={0.22}
                roughness={0.3}
                metalness={0.7}
              />
            </mesh>
          </group>
        );
      })}

      {/* Upper structural ring beam supporting the dome */}
      <mesh position={[0, 8.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[12.3, 0.28, 12, simplified ? 32 : 64]} />
        <meshStandardMaterial color="#1c2749" roughness={0.42} metalness={0.72} />
      </mesh>

      {/* Smoked glass segmented dome */}
      <mesh position={[0, 8.2, 0]}>
        <sphereGeometry
          args={[12.25, simplified ? 20 : 36, simplified ? 12 : 20, 0, Math.PI * 2, 0, Math.PI * 0.48]}
        />
        <meshPhysicalMaterial
          color="#101A35"
          transparent
          opacity={0.22}
          roughness={0.18}
          metalness={0.2}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Layered metallic structural dome ribs */}
      {ribIndices.map((idx) => {
        const rotY = (idx / ribCount) * Math.PI * 2;
        return (
          <mesh key={idx} position={[0, 8.2, 0]} rotation={[0, rotY, 0]}>
            <torusGeometry args={[12.28, 0.08, 8, simplified ? 24 : 40, Math.PI * 0.48]} />
            <meshStandardMaterial color="#384973" roughness={0.38} metalness={0.78} />
          </mesh>
        );
      })}

      {/* Controlled aperture shutters at the zenith */}
      <mesh ref={shutterLeftRef} position={[-1.1, 18.2, -2.5]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[2.1, 0.14, 7.5]} />
        <meshStandardMaterial color="#192547" roughness={0.45} metalness={0.75} />
      </mesh>
      <mesh ref={shutterRightRef} position={[1.1, 18.2, -2.5]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[2.1, 0.14, 7.5]} />
        <meshStandardMaterial color="#192547" roughness={0.45} metalness={0.75} />
      </mesh>
    </group>
  );
}
