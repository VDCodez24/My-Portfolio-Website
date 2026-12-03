'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { Component, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { CHAMBERS, type ChamberDefinition } from '@/config/chambers.config';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

interface MapSceneProps {
  activeSlug: string;
  onHoverSlug: (slug: string) => void;
  onSelectSlug: (slug: string) => void;
  reducedMotion: boolean;
}

function CelestialMapModel({
  activeSlug,
  onHoverSlug,
  onSelectSlug,
  reducedMotion,
}: MapSceneProps) {
  const ringGroupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);

  const nodePositions = useMemo(() => {
    const r = 3.15;
    return CHAMBERS.map((c) => {
      const x = Math.cos(c.mapAngleRad) * r;
      const z = Math.sin(c.mapAngleRad) * r;
      return { chamber: c, pos: [x, 0, z] as [number, number, number] };
    });
  }, []);

  useFrame((_, delta) => {
    if (!reducedMotion && ringGroupRef.current) {
      ringGroupRef.current.rotation.y += delta * 0.06;
    }
    if (!reducedMotion && coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#788995" />
      <directionalLight position={[4, 8, 5]} intensity={1.25} color="#f2efe8" />
      <pointLight position={[0, 1.5, 0]} intensity={14} distance={12} color="#b89a68" />

      <group rotation={[0.42, 0, 0]}>
        <group ref={ringGroupRef}>
          {/* Central Archive Core */}
          <mesh ref={coreRef} position={[0, 0.2, 0]}>
            <octahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color="#f2efe8"
              emissive="#b89a68"
              emissiveIntensity={1.1}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {/* Outer Orbital Rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.15, 0.035, 10, 72]} />
            <meshStandardMaterial color="#b89a68" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.65, 0.022, 8, 48]} />
            <meshStandardMaterial color="#788995" metalness={0.75} roughness={0.35} />
          </mesh>

          {/* 9 Chamber Nodes + Illuminated Connecting Routes */}
          {nodePositions.map(({ chamber, pos }) => {
            const isActive = chamber.slug === activeSlug;
            return (
              <group key={chamber.slug}>
                <Line
                  points={[
                    [0, 0.1, 0],
                    [pos[0], pos[1], pos[2]],
                  ]}
                  color={isActive ? chamber.accentHex : '#465260'}
                  lineWidth={isActive ? 2.2 : 1}
                  transparent
                  opacity={isActive ? 0.95 : 0.4}
                />

                <mesh
                  position={pos}
                  scale={isActive ? 1.38 : 1.0}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = 'pointer';
                    onHoverSlug(chamber.slug);
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = 'auto';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSlug(chamber.slug);
                  }}
                >
                  <octahedronGeometry args={[0.24, 0]} />
                  <meshStandardMaterial
                    color={isActive ? '#f2efe8' : chamber.accentHex}
                    emissive={chamber.accentHex}
                    emissiveIntensity={isActive ? 1.5 : 0.45}
                    metalness={0.75}
                    roughness={0.25}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>
    </>
  );
}

class MapErrorBoundary extends Component<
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

interface CelestialArchiveMapProps {
  reducedMotion: boolean;
}

export function CelestialArchiveMap({ reducedMotion }: CelestialArchiveMapProps) {
  const router = useRouter();
  const [activeSlug, setActiveSlug] = useState<string>(CHAMBERS[0].slug);
  const webglOk = useSyncExternalStore(noopSubscribe, hasWebGL, () => true);

  const activeChamber: ChamberDefinition =
    CHAMBERS.find((c) => c.slug === activeSlug) ?? CHAMBERS[0];

  const handleNavigate = (slug: string) => {
    router.push(`/chambers/${slug}`);
  };

  const fallbackVisual = (
    <div className="flex h-full min-h-[340px] items-center justify-center border border-[#788995]/25 bg-[#0b0e13]/80 p-6 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.22em] text-[#b89a68] uppercase">
          Celestial Archive Hub
        </p>
        <p className="mt-2 text-xs text-[#aaa69c]">
          Select any of the nine chambers from the accessible directory beside this instrument.
        </p>
      </div>
    </div>
  );

  return (
    <ChamberFrame
      id="archive-map"
      chamberNumber="02"
      label="Interactive Navigation Instrument"
      title="The Celestial Archive Map"
      purpose="One central archive surrounded by nine independent chambers. Hover or select any node or route to inspect and enter directly."
      accentHex="#8ba9c6"
      futureChamberNote="9 Connected Chambers"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Interactive 3D Celestial Map Canvas + Active Preview Card */}
        <RevealOnScroll className="flex flex-col gap-4 lg:col-span-7">
          <div className="relative h-[340px] w-full overflow-hidden border border-[#8ba9c6]/30 bg-[#0b0d11]/85 sm:h-[390px]">
            {webglOk ? (
              <MapErrorBoundary fallback={fallbackVisual}>
                <Canvas dpr={[1, 1.6]} camera={{ position: [0, 3.2, 6.4], fov: 42 }}>
                  <CelestialMapModel
                    activeSlug={activeSlug}
                    onHoverSlug={setActiveSlug}
                    onSelectSlug={handleNavigate}
                    reducedMotion={reducedMotion}
                  />
                </Canvas>
              </MapErrorBoundary>
            ) : (
              fallbackVisual
            )}

            <span className="pointer-events-none absolute top-3 left-3 border border-[rgba(225,215,195,0.16)] bg-[#0d0f12]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#aaa69c] uppercase">
              Interactive 3D Map &bull; Click Node to Enter
            </span>
          </div>

          {/* Active Chamber Live Preview Strip */}
          <div
            className="flex flex-col justify-between gap-4 border bg-[#14181d]/85 p-5 sm:flex-row sm:items-center"
            style={{ borderColor: `${activeChamber.accentHex}55` }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center border bg-[#0d0f12]"
                style={{
                  borderColor: `${activeChamber.accentHex}66`,
                  color: activeChamber.accentHex,
                }}
              >
                <ChamberSymbol slug={activeChamber.slug} className="h-6 w-6" />
              </div>
              <div>
                <p
                  className="font-mono text-[10px] tracking-[0.22em] uppercase"
                  style={{ color: activeChamber.accentHex }}
                >
                  Chamber {activeChamber.number} &bull; {activeChamber.symbolDescription}
                </p>
                <h3
                  className="mt-0.5 text-lg font-medium text-[#f2efe8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeChamber.name}
                </h3>
                <p className="text-xs text-[#aaa69c]">{activeChamber.subtitle}</p>
              </div>
            </div>

            <Link
              href={`/chambers/${activeChamber.slug}`}
              className="shrink-0 border border-[#b89a68]/70 bg-[#b89a68]/15 px-4 py-2.5 text-center font-mono text-[11px] tracking-[0.18em] text-[#f2efe8] uppercase transition-colors hover:bg-[#b89a68]/28"
            >
              Enter Chamber &rarr;
            </Link>
          </div>
        </RevealOnScroll>

        {/* Right: Accessible Parallel 9-Chamber List (Keyboard & Touch Friendly) */}
        <RevealOnScroll className="lg:col-span-5" delayMs={90}>
          <div className="flex h-full flex-col justify-between border border-[rgba(225,215,195,0.12)] bg-[#12161c]/82 p-5">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#8ba9c6] uppercase">
                Accessible Destination Index (01–09)
              </p>
              <ul className="space-y-1.5">
                {CHAMBERS.map((chamber) => {
                  const isActive = chamber.slug === activeSlug;
                  return (
                    <li key={chamber.slug}>
                      <Link
                        href={`/chambers/${chamber.slug}`}
                        onMouseEnter={() => setActiveSlug(chamber.slug)}
                        onFocus={() => setActiveSlug(chamber.slug)}
                        className={`flex items-center justify-between border px-3 py-2 text-xs transition-all ${
                          isActive
                            ? 'border-[#b89a68]/65 bg-[#1b2026] text-[#f2efe8]'
                            : 'border-transparent bg-[#0d0f12]/60 text-[#aaa69c] hover:border-[rgba(225,215,195,0.16)] hover:text-[#f2efe8]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 font-medium">
                          <span
                            className="font-mono text-[10px]"
                            style={{ color: chamber.accentHex }}
                          >
                            {chamber.number}
                          </span>
                          <span>{chamber.name}</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#788995] uppercase">
                          {chamber.implemented ? 'Open' : `Step ${chamber.stepNumber}`}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </ChamberFrame>
  );
}
