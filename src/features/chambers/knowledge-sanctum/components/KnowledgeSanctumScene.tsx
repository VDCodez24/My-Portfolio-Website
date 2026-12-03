'use client';

import { Component, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  KNOWLEDGE_BRANCHES,
  KNOWLEDGE_SKILLS,
  type SkillCategoryId,
} from '@/config/knowledgeSanctum.config';
import { KnowledgeGroveArchitecture } from './KnowledgeGroveArchitecture';
import { LivingKnowledgeTree } from './LivingKnowledgeTree';

interface KnowledgeSanctumSceneProps {
  activeCategory: SkillCategoryId | 'all';
  hoveredSkillId: string | null;
  selectedSkillId: string | null;
  highlightedSkillIds: Set<string>;
  reducedMotion: boolean;
  onSelectSkill: (skillId: string) => void;
  onHoverSkill: (skillId: string | null) => void;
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

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function SanctumCameraRig({
  activeCategory,
  selectedSkillId,
  reducedMotion,
}: {
  activeCategory: SkillCategoryId | 'all';
  selectedSkillId: string | null;
  reducedMotion: boolean;
}) {
  const targetPos = useRef(new THREE.Vector3(0, 2.85, 9.8));
  const lookAtTarget = useRef(new THREE.Vector3(0, 2.55, 0));

  useFrame((state, delta) => {
    if (selectedSkillId) {
      const skill = KNOWLEDGE_SKILLS.find((s) => s.id === selectedSkillId);
      if (skill) {
        targetPos.current.set(skill.leafPosition3D[0] * 0.22, 2.35, 8.6);
        lookAtTarget.current.set(0, 2.25, 0.8);
      }
    } else if (activeCategory !== 'all') {
      const branch = KNOWLEDGE_BRANCHES.find((b) => b.id === activeCategory);
      if (branch) {
        targetPos.current.set(branch.tipPosition3D[0] * 0.34, branch.tipPosition3D[1] * 0.72, 8.9);
        lookAtTarget.current.set(
          branch.tipPosition3D[0] * 0.36,
          branch.tipPosition3D[1] * 0.7,
          branch.tipPosition3D[2] * 0.25
        );
      }
    } else {
      targetPos.current.set(0, 2.85, 9.8);
      lookAtTarget.current.set(0, 2.55, 0);
    }

    const damp = reducedMotion ? 1 : Math.min(1, delta * 2.8);
    state.camera.position.lerp(targetPos.current, damp);
    state.camera.lookAt(lookAtTarget.current);
  });

  return null;
}

export function KnowledgeSanctumScene({
  activeCategory,
  hoveredSkillId,
  selectedSkillId,
  highlightedSkillIds,
  reducedMotion,
  onSelectSkill,
  onHoverSkill,
}: KnowledgeSanctumSceneProps) {
  const webglReady = useSyncExternalStore(
    () => () => {},
    () => canUseWebGL(),
    () => true
  );
  const [viewportTier, setViewportTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 640) setViewportTier('mobile');
      else if (w < 1024) setViewportTier('tablet');
      else setViewportTier('desktop');
    };
    const raf = window.requestAnimationFrame(updateTier);
    window.addEventListener('resize', updateTier);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateTier);
    };
  }, []);

  const fallback = (
    <div
      aria-hidden="true"
      className="flex h-[420px] w-full items-center justify-center border border-[#39D6A0]/30 bg-[#081310] text-center text-xs text-[#B4C8C1]"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(57,214,160,0.18), rgba(13,28,24,0.88) 60%, #081310 100%)',
      }}
    >
      Interactive 3D Knowledge Tree requires WebGL. Use the skill leaves below to inspect every skill.
    </div>
  );

  if (!webglReady) return fallback;

  const simplified = viewportTier !== 'desktop';

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="relative h-[460px] w-full overflow-hidden border border-[#5be0a9]/35 bg-[#143027] shadow-[0_0_55px_-18px_rgba(79,219,165,0.32)] sm:h-[580px] lg:h-[650px]">
        <Canvas
          dpr={simplified ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 2.85, 9.8], fov: simplified ? 52 : 46, near: 0.1, far: 85 }}
          gl={{ antialias: !simplified, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#143027']} />
          <fog attach="fog" args={['#143027', 22, 65]} />

          <ambientLight intensity={0.78} color="#cceee0" />
          <directionalLight position={[6, 12, 8]} intensity={1.45} color="#f5fbf7" />
          <pointLight position={[0, 4.5, 4.5]} intensity={12} distance={22} color="#39D6A0" />
          <pointLight position={[-5, 3, -4]} intensity={9} distance={20} color="#70DCCF" />

          <Suspense fallback={null}>
            <SanctumCameraRig
              activeCategory={activeCategory}
              selectedSkillId={selectedSkillId}
              reducedMotion={reducedMotion}
            />
            <KnowledgeGroveArchitecture
              simplified={simplified}
              reducedMotion={reducedMotion}
            />
            <LivingKnowledgeTree
              activeCategory={activeCategory}
              hoveredSkillId={hoveredSkillId}
              selectedSkillId={selectedSkillId}
              highlightedSkillIds={highlightedSkillIds}
              simplified={simplified}
              reducedMotion={reducedMotion}
              onSelectSkill={onSelectSkill}
              onHoverSkill={onHoverSkill}
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI * 0.28}
              maxPolarAngle={Math.PI * 0.52}
              minAzimuthAngle={-Math.PI * 0.28}
              maxAzimuthAngle={Math.PI * 0.28}
            />
          </Suspense>
        </Canvas>

        {/* Subtle interaction hint in foreground corner */}
        <div className="pointer-events-none absolute right-3 bottom-3 border border-[#39D6A0]/30 bg-[#081310]/82 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#B4C8C1] uppercase backdrop-blur-sm">
          Drag to orbit tree &bull; Click any hanging leaf
        </div>
      </div>
    </SceneErrorBoundary>
  );
}
