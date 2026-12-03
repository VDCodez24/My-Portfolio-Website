'use client';

import React, { Component, Suspense, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { IdentityCompass } from './IdentityCompass';
import { LivingManuscript } from './LivingManuscript';
import { PortraitArchive } from './PortraitArchive';

interface ArchiveArchitectureProps {
  scrollProgressRef: React.MutableRefObject<number>;
  targetBearingAngleRef: React.MutableRefObject<number>;
  portraitFocus: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
}

function ArchiveArchitecture({
  scrollProgressRef,
  targetBearingAngleRef,
  portraitFocus,
  reducedMotion,
  isMobile,
}: ArchiveArchitectureProps) {
  const columns = isMobile ? 7 : 9;
  const embersRef = useRef<THREE.Points | null>(null);

  const emberGeo = useMemo(() => {
    const count = reducedMotion ? 0 : isMobile ? 36 : 84;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = ((i % 9) - 4) * 1.15;
      positions[i * 3 + 1] = 0.4 + ((i * 7) % 10) * 0.48;
      positions[i * 3 + 2] = 10.0 - (i % 16) * 1.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    return () => emberGeo.dispose();
  }, [emberGeo]);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current; // 0..1 across 5 compositions
    // 5-zone non-clipping camera profile keeping architecture & artefacts framed at every scroll depth
    const targetZ = 10.6 - p * 8.0;
    const targetY = 2.55 + (portraitFocus ? 0.25 : Math.sin(p * Math.PI) * 0.28);
    const targetX = portraitFocus
      ? 0.65
      : p < 0.4
        ? -0.35 * THREE.MathUtils.smoothstep(p, 0.15, 0.35)
        : 0.4 * THREE.MathUtils.smoothstep(p, 0.4, 0.85);

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.06);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06);
    state.camera.lookAt(0, 1.65, targetZ - 6.0);

    if (embersRef.current && !reducedMotion) {
      embersRef.current.rotation.y += delta * 0.015;
      embersRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={['#0b0d11']} />
      <fog attach="fog" args={['#0b0d11', 12, 36]} />

      <ambientLight intensity={0.52} color="#788995" />
      <directionalLight position={[4, 9, 6]} intensity={1.2} color="#f2efe8" />
      <pointLight position={[0, 4.5, 5]} intensity={16} distance={20} color="#b89a68" />
      <pointLight position={[0, 4.2, -3.5]} intensity={16} distance={22} color="#8ba9c6" />
      <pointLight position={[0, 3.8, -11.5]} intensity={14} distance={20} color="#b89a68" />

      {/* Patterned Stone Archive Floor + Brass Inlay Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5]}>
        <planeGeometry args={[18, 42]} />
        <meshStandardMaterial color="#12161c" roughness={0.76} metalness={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -5]}>
        <planeGeometry args={[2.2, 38]} />
        <meshStandardMaterial color="#2a2219" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 1.4]}>
        <ringGeometry args={[2.8, 2.92, 48]} />
        <meshStandardMaterial color="#806747" roughness={0.4} metalness={0.72} />
      </mesh>

      {/* Back Archive Apse Focal Ring so the horizon stays rich at p=1.0 */}
      <group position={[0, 3.2, -14.5]}>
        <mesh>
          <torusGeometry args={[2.6, 0.09, 10, 48]} />
          <meshStandardMaterial color="#b89a68" emissive="#b89a68" emissiveIntensity={0.45} metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.65, 0.05, 8, 40]} />
          <meshStandardMaterial color="#8ba9c6" emissive="#8ba9c6" emissiveIntensity={0.55} metalness={0.75} roughness={0.28} />
        </mesh>
      </group>

      {/* Symmetrical Stone Columns, Gothic Arches & Dark Walnut Wall Panels */}
      {Array.from({ length: columns }, (_, i) => {
        const z = 9.0 - i * 3.8;
        return (
          <group key={i} position={[0, 0, z]}>
            {[-4.4, 4.4].map((x) => (
              <group key={x} position={[x, 0, 0]}>
                <mesh position={[0, 2.7, 0]}>
                  <cylinderGeometry args={[0.28, 0.34, 5.4, 12]} />
                  <meshStandardMaterial color="#4e5663" roughness={0.82} metalness={0.08} />
                </mesh>
                <mesh position={[0, 0.2, 0]}>
                  <boxGeometry args={[0.9, 0.4, 0.9]} />
                  <meshStandardMaterial color="#343d4a" roughness={0.85} />
                </mesh>
                <mesh position={[0, 5.4, 0]}>
                  <boxGeometry args={[0.85, 0.35, 0.85]} />
                  <meshStandardMaterial color="#806747" roughness={0.45} metalness={0.65} />
                </mesh>
                {/* Dark Walnut Recessed Archival Shelf Panel */}
                <mesh position={[x > 0 ? 0.55 : -0.55, 2.2, 0]}>
                  <boxGeometry args={[0.25, 3.6, 2.8]} />
                  <meshStandardMaterial color="#221812" roughness={0.75} metalness={0.1} />
                </mesh>
                {/* Glowing Warm Amber Sconce Lantern */}
                <mesh position={[x > 0 ? -0.38 : 0.38, 3.0, 0]}>
                  <octahedronGeometry args={[0.14, 0]} />
                  <meshStandardMaterial color="#f2efe8" emissive="#e7b978" emissiveIntensity={1.6} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 5.5, 0]}>
              <torusGeometry args={[4.4, 0.18, 8, 28, Math.PI]} />
              <meshStandardMaterial color="#3c4452" roughness={0.82} metalness={0.1} />
            </mesh>
          </group>
        );
      })}

      {/* Primary 3D Model 01: The Living Manuscript */}
      <LivingManuscript
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      {/* Primary 3D Model 02: The Identity Compass */}
      <IdentityCompass
        scrollProgressRef={scrollProgressRef}
        targetBearingAngleRef={targetBearingAngleRef}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      {/* Primary 3D Model 03: The Portrait Archive */}
      <Suspense fallback={null}>
        <PortraitArchive
          scrollProgressRef={scrollProgressRef}
          portraitFocus={portraitFocus}
          isMobile={isMobile}
        />
      </Suspense>

      {/* Drifting Warm Archival Embers */}
      {!reducedMotion && (
        <points ref={embersRef} geometry={emberGeo}>
          <pointsMaterial size={0.06} color="#e7b978" transparent opacity={0.55} depthWrite={false} />
        </points>
      )}
    </>
  );
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};
function subscribeResize(cb: () => void) {
  window.addEventListener('resize', cb);
  return () => window.removeEventListener('resize', cb);
}

interface HallOfIdentitySceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  targetBearingAngleRef: React.MutableRefObject<number>;
  portraitFocus: boolean;
  reducedMotion: boolean;
}

export function HallOfIdentityScene({
  scrollProgressRef,
  targetBearingAngleRef,
  portraitFocus,
  reducedMotion,
}: HallOfIdentitySceneProps) {
  const isMobile = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false,
  );
  const webglOk = useSyncExternalStore(noopSubscribe, hasWebGL, () => true);

  const fallback = (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, rgba(184, 154, 104, 0.14) 0%, #0b0d11 72%)',
      }}
    />
  );

  if (!webglOk) return fallback;

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.3] : [1, 1.75]}
          camera={{ position: [0, 2.55, 10.6], fov: isMobile ? 52 : 44, near: 0.1, far: 45 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <ArchiveArchitecture
            scrollProgressRef={scrollProgressRef}
            targetBearingAngleRef={targetBearingAngleRef}
            portraitFocus={portraitFocus}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
