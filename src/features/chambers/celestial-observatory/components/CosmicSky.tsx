'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CosmicSkyProps {
  simplified: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

function createStarBuffer(count: number, minRadius: number, maxRadius: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Deterministic golden-ratio distribution with seeded jitter
    const u = (i + 0.5) / count;
    const theta = i * 2.39996323;
    const phi = Math.acos(1 - 1.65 * u); // Upper hemisphere + horizon
    const r = minRadius + ((i * 7919) % 100) * 0.01 * (maxRadius - minRadius);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) - 2;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 6;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geo;
}

export function CosmicSky({
  simplified,
  reducedMotion,
  scrollProgressRef,
}: CosmicSkyProps) {
  const farStarsRef = useRef<THREE.Points>(null);
  const nearStarsRef = useRef<THREE.Points>(null);
  const nebulaRingRef = useRef<THREE.Group>(null);

  const farStarGeo = useMemo(
    () => createStarBuffer(simplified ? 260 : 620, 22, 42),
    [simplified]
  );
  const nearStarGeo = useMemo(
    () => createStarBuffer(simplified ? 90 : 220, 14, 24),
    [simplified]
  );

  useEffect(() => {
    return () => {
      farStarGeo.dispose();
      nearStarGeo.dispose();
    };
  }, [farStarGeo, nearStarGeo]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const scrollOffset = scrollProgressRef.current;
    if (farStarsRef.current) {
      farStarsRef.current.rotation.y += delta * 0.008;
      farStarsRef.current.position.y = -scrollOffset * 0.6;
    }
    if (nearStarsRef.current) {
      nearStarsRef.current.rotation.y -= delta * 0.014;
      nearStarsRef.current.position.y = -scrollOffset * 1.1;
    }
    if (nebulaRingRef.current) {
      nebulaRingRef.current.rotation.z += delta * 0.012;
    }
  });

  return (
    <group>
      {/* Distant star layer (fog={false} keeps stars visible across all scroll depths) */}
      <points ref={farStarsRef} geometry={farStarGeo}>
        <pointsMaterial
          color="#F2F6FF"
          size={simplified ? 0.2 : 0.18}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          fog={false}
        />
      </points>

      {/* Closer icy-cyan & stellar-blue parallax stars */}
      <points ref={nearStarsRef} geometry={nearStarGeo}>
        <pointsMaterial
          color="#8CAEF6"
          size={simplified ? 0.22 : 0.2}
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
          fog={false}
        />
      </points>

      {/* Restrained deep celestial nebula arcs */}
      {!simplified && (
        <group ref={nebulaRingRef}>
          <mesh position={[0, 7.5, -24]} rotation={[0.42, 0.25, 0]}>
            <torusGeometry args={[14, 1.4, 8, 48]} />
            <meshBasicMaterial
              color="#252C60"
              transparent
              opacity={0.32}
              depthWrite={false}
              fog={false}
            />
          </mesh>
          <mesh position={[0, 8.2, -26]} rotation={[-0.35, -0.2, 0.4]}>
            <torusGeometry args={[11.5, 0.45, 8, 48]} />
            <meshBasicMaterial
              color="#72D6F2"
              transparent
              opacity={0.14}
              depthWrite={false}
              fog={false}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
