'use client';

import React, { Component, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AtriumArchitectureProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

const SECTION_ACCENTS = [
  new THREE.Color('#b89a68'), // 01 Grand Welcome (Antique Brass)
  new THREE.Color('#8ba9c6'), // 02 Celestial Archive Map (Architectural Blue-Grey)
  new THREE.Color('#b89a68'), // 03 About the Architect (Brass)
  new THREE.Color('#5ca4a9'), // 04 Featured Creations (Teal)
  new THREE.Color('#4fa8a0'), // 05 Current Explorations (Lab Teal)
  new THREE.Color('#c2a36a'), // 06 Milestones & Recognition (Gold)
  new THREE.Color('#93a8c8'), // 07 Chamber Directory (Silver-Indigo)
];

function AtriumArchitecture({
  scrollProgressRef,
  reducedMotion,
  isMobile,
}: AtriumArchitectureProps) {
  const orreryRef = useRef<THREE.Group | null>(null);
  const ring1Ref = useRef<THREE.Mesh | null>(null);
  const ring2Ref = useRef<THREE.Mesh | null>(null);
  const ring3Ref = useRef<THREE.Mesh | null>(null);
  const ring4Ref = useRef<THREE.Mesh | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const columnsRef = useRef<THREE.InstancedMesh | null>(null);
  const keyLightRef = useRef<THREE.PointLight | null>(null);

  const columnCount = isMobile ? 8 : 12;

  useEffect(() => {
    const mesh = columnsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < columnCount; i++) {
      const ang = (i / columnCount) * Math.PI * 2;
      const r = 8.8;
      dummy.position.set(Math.cos(ang) * r, -0.5, Math.sin(ang) * r - 2.0);
      dummy.rotation.set(0, -ang, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [columnCount]);

  const dustGeo = useMemo(() => {
    const count = reducedMotion ? 0 : isMobile ? 20 : 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / Math.max(1, count)) * Math.PI * 2;
      const r = 3.0 + (i % 6) * 0.9;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = ((i % 7) - 3) * 0.85;
      positions[i * 3 + 2] = Math.sin(a) * r - 1.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      dustGeo.dispose();
    };
  }, [dustGeo]);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current; // 0..1 across 7 sections
    const t = state.clock.getElapsedTime();

    const scaled = p * (SECTION_ACCENTS.length - 1);
    const idx = Math.min(SECTION_ACCENTS.length - 2, Math.floor(scaled));
    const frac = scaled - idx;

    if (keyLightRef.current) {
      keyLightRef.current.color.lerpColors(SECTION_ACCENTS[idx], SECTION_ACCENTS[idx + 1], frac);
      keyLightRef.current.intensity = 20 + Math.sin(p * Math.PI * 2) * 5;
    }

    if (orreryRef.current) {
      const targetX = isMobile ? 0 : Math.cos(p * Math.PI * 2.2) * 1.45;
      const targetY = 0.35 - Math.sin(p * Math.PI) * 0.45;
      const targetScale = 1.0 + Math.sin(p * Math.PI) * 0.16;

      orreryRef.current.position.x = THREE.MathUtils.lerp(orreryRef.current.position.x, targetX, 0.055);
      orreryRef.current.position.y = THREE.MathUtils.lerp(orreryRef.current.position.y, targetY, 0.055);
      const nextS = THREE.MathUtils.lerp(orreryRef.current.scale.x, targetScale, 0.055);
      orreryRef.current.scale.setScalar(nextS);

      if (!reducedMotion) {
        orreryRef.current.rotation.y = THREE.MathUtils.lerp(
          orreryRef.current.rotation.y,
          p * Math.PI * 1.8 + t * 0.06,
          0.055,
        );
        orreryRef.current.rotation.x = THREE.MathUtils.lerp(
          orreryRef.current.rotation.x,
          0.22 + Math.sin(p * Math.PI * 1.5) * 0.28,
          0.055,
        );
      }
    }

    if (!reducedMotion) {
      const boost = 1 + Math.sin(p * Math.PI) * 0.65;
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.12 * boost;
      if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.10 * boost;
      if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.08 * boost;
      if (ring4Ref.current) ring4Ref.current.rotation.z -= delta * 0.06 * boost;
      if (coreRef.current) {
        coreRef.current.rotation.y -= delta * 0.22;
        coreRef.current.rotation.x += delta * 0.11;
      }
    }

    // Coordinated 7-section camera choreography (reversible on backward scroll)
    const camX = isMobile ? 0 : Math.sin(p * Math.PI * 2) * 0.75;
    const camY = 0.4 + Math.sin(p * Math.PI) * 0.6;
    const camZ = 9.2 - Math.sin(p * Math.PI) * 1.8;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, camX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.05);
    state.camera.lookAt(0, 0.1, -1.5);
  });

  return (
    <>
      <color attach="background" args={['#0d0f12']} />
      <fog attach="fog" args={['#0d0f12', 8.5, 24]} />

      <ambientLight intensity={0.55} color="#788995" />
      <directionalLight position={[6, 10, 6]} intensity={1.35} color="#f2efe8" />
      <directionalLight position={[-6, -3, -5]} intensity={0.8} color="#788995" />
      <pointLight ref={keyLightRef} position={[0, 0.5, 2.5]} intensity={20} distance={18} color="#b89a68" />

      {/* Grand Atrium Architectural Floor & Brass Inlay Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.6, -2.0]}>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial color="#14181d" roughness={0.78} metalness={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.58, -2.0]}>
        <ringGeometry args={[5.8, 6.05, 48]} />
        <meshStandardMaterial color="#806747" roughness={0.42} metalness={0.72} />
      </mesh>

      {/* Celestial Ceiling Oculus Ring Overhead */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.2, -2.0]}>
        <torusGeometry args={[7.8, 0.16, 12, 48]} />
        <meshStandardMaterial color="#343d4a" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.3, -2.0]}>
        <torusGeometry args={[4.8, 0.08, 10, 48]} />
        <meshStandardMaterial color="#b89a68" roughness={0.35} metalness={0.78} />
      </mesh>

      {/* Tall Silver-Grey Stone Columns around the Atrium Perimeter */}
      <instancedMesh ref={columnsRef} args={[undefined, undefined, columnCount]}>
        <cylinderGeometry args={[0.26, 0.34, 9.6, 12]} />
        <meshStandardMaterial color="#3b434f" roughness={0.82} metalness={0.08} />
      </instancedMesh>

      {/* Main Suspended Celestial Orrery */}
      <group ref={orreryRef} position={[isMobile ? 0 : 1.4, 0.35, -0.8]}>
        {/* Outer Engraved Antique Brass Ring */}
        <mesh ref={ring1Ref} rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[3.15, 0.045, 14, 84]} />
          <meshStandardMaterial color="#b89a68" emissive="#5e4925" emissiveIntensity={0.35} metalness={0.82} roughness={0.28} />
          <mesh position={[3.15, 0, 0]}>
            <sphereGeometry args={[0.13, 14, 14]} />
            <meshStandardMaterial color="#f2efe8" emissive="#b89a68" emissiveIntensity={1.2} />
          </mesh>
        </mesh>

        {/* Second Architectural Blue-Grey Ring */}
        <mesh ref={ring2Ref} rotation={[-0.65, 0.5, 0.3]}>
          <torusGeometry args={[2.45, 0.038, 14, 72]} />
          <meshStandardMaterial color="#788995" emissive="#2a3d4f" emissiveIntensity={0.4} metalness={0.75} roughness={0.32} />
          <mesh position={[0, 2.45, 0]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color="#b89a68" emissive="#b89a68" emissiveIntensity={1.2} />
          </mesh>
        </mesh>

        {/* Third Muted Bronze Ring */}
        <mesh ref={ring3Ref} rotation={[0.9, -0.4, 0.2]}>
          <torusGeometry args={[1.82, 0.032, 12, 64]} />
          <meshStandardMaterial color="#806747" emissive="#40301a" emissiveIntensity={0.35} metalness={0.78} roughness={0.32} />
        </mesh>

        {/* Fourth Fine Gimbal Ring */}
        <mesh ref={ring4Ref} rotation={[0.15, 0.85, -0.4]}>
          <torusGeometry args={[1.3, 0.024, 10, 48]} />
          <meshStandardMaterial color="#b89a68" metalness={0.84} roughness={0.26} />
        </mesh>

        {/* Smoked Translucent Glass Shell */}
        <mesh>
          <icosahedronGeometry args={[0.98, 1]} />
          <meshStandardMaterial
            color="#788995"
            transparent
            opacity={0.18}
            roughness={0.15}
            metalness={0.25}
            wireframe
          />
        </mesh>

        {/* Illuminated Geometric Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial
            color="#f2efe8"
            emissive="#b89a68"
            emissiveIntensity={1.15}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>

      {!reducedMotion && (
        <points geometry={dustGeo}>
          <pointsMaterial size={0.048} color="#b89a68" transparent opacity={0.42} depthWrite={false} />
        </points>
      )}
    </>
  );
}

class AtriumErrorBoundary extends Component<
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

interface GrandAtriumSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function GrandAtriumScene({ scrollProgressRef, reducedMotion }: GrandAtriumSceneProps) {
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
          'radial-gradient(circle at 70% 30%, rgba(184, 154, 104, 0.14) 0%, #14181d 48%, #0d0f12 100%)',
      }}
    />
  );

  if (!webglOk) return fallback;

  return (
    <AtriumErrorBoundary fallback={fallback}>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0.4, 9.2], fov: 44, near: 0.1, far: 48 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <AtriumArchitecture
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </AtriumErrorBoundary>
  );
}
