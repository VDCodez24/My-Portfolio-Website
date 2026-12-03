'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getCategoryAccentHex,
  OBSERVATORY_MILESTONES,
  type ChronoMilestone,
} from '@/config/celestialObservatory.config';

interface ChronoConstellationProps {
  activeIndex: number;
  hoveredIndex: number | null;
  simplified: boolean;
  reducedMotion: boolean;
  onSelectMilestone: (index: number) => void;
  onHoverMilestone: (index: number | null) => void;
}

interface SegmentItem {
  index: number;
  geometry: THREE.TubeGeometry;
}

function StarNode({
  milestone,
  index,
  isActive,
  isCompleted,
  isHovered,
  simplified,
  reducedMotion,
  onSelect,
  onHover,
}: {
  milestone: ChronoMilestone;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  isHovered: boolean;
  simplified: boolean;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Mesh>(null);
  const accentHex = getCategoryAccentHex(milestone.category);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.38 : isHovered ? 1.24 : isCompleted ? 1.0 : 0.85;
    const nextScale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale,
      reducedMotion ? 1 : Math.min(1, delta * 8)
    );
    groupRef.current.scale.setScalar(nextScale);

    if (!reducedMotion) {
      if (haloRef.current) {
        haloRef.current.rotation.z += delta * (isActive ? 0.8 : 0.25);
      }
      if (orbitRef.current) {
        const t = state.clock.elapsedTime * (isActive ? 1.7 : 0.9) + index * 1.1;
        orbitRef.current.position.x = Math.cos(t) * 0.42;
        orbitRef.current.position.y = Math.sin(t * 0.8) * 0.16;
        orbitRef.current.position.z = Math.sin(t) * 0.42;
      }
    }
  });

  const emissiveIntensity = isActive
    ? 1.55
    : isHovered
      ? 1.25
      : milestone.status === 'future'
        ? 0.55
        : isCompleted
          ? 0.78
          : 0.35;

  return (
    <group ref={groupRef} position={milestone.position3D}>
      {/* Clickable/Hoverable star core */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(index);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover(null);
        }}
      >
        {milestone.category === 'academic' ? (
          <octahedronGeometry args={[0.24, 0]} />
        ) : milestone.category === 'professional' ? (
          <dodecahedronGeometry args={[0.24, 0]} />
        ) : (
          <icosahedronGeometry args={[0.28, 0]} />
        )}
        <meshStandardMaterial
          color={accentHex}
          emissive={accentHex}
          emissiveIntensity={emissiveIntensity}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Controlled halo ring */}
      <mesh ref={haloRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[0.38, 0.016, 8, simplified ? 16 : 28]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={isActive ? 0.88 : isHovered ? 0.65 : 0.28}
        />
      </mesh>

      {/* Small orbital particle */}
      {!simplified && (
        <mesh ref={orbitRef} position={[0.42, 0, 0]}>
          <sphereGeometry args={[0.042, 8, 8]} />
          <meshBasicMaterial
            color="#F2F6FF"
            transparent
            opacity={isActive || isCompleted ? 0.85 : 0.35}
          />
        </mesh>
      )}
    </group>
  );
}

export function ChronoConstellation({
  activeIndex,
  hoveredIndex,
  simplified,
  reducedMotion,
  onSelectMilestone,
  onHoverMilestone,
}: ChronoConstellationProps) {
  const segments = useMemo<SegmentItem[]>(() => {
    const list: SegmentItem[] = [];
    for (let i = 0; i < OBSERVATORY_MILESTONES.length - 1; i += 1) {
      const start = new THREE.Vector3(...OBSERVATORY_MILESTONES[i].position3D);
      const end = new THREE.Vector3(...OBSERVATORY_MILESTONES[i + 1].position3D);
      const mid = start.clone().lerp(end, 0.5);
      mid.z -= 0.35;
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.TubeGeometry(curve, simplified ? 12 : 20, 0.022, 6, false);
      list.push({ index: i, geometry });
    }
    return list;
  }, [simplified]);

  useEffect(() => {
    return () => {
      segments.forEach((seg) => seg.geometry.dispose());
    };
  }, [segments]);

  return (
    <group>
      {/* Connecting luminous star paths */}
      {segments.map((seg) => {
        const isLit = seg.index < activeIndex;
        const isHighlighted =
          hoveredIndex !== null &&
          (seg.index === hoveredIndex || seg.index === hoveredIndex - 1);
        const color =
          seg.index >= OBSERVATORY_MILESTONES.length - 2
            ? '#F2F6FF'
            : seg.index >= 5
              ? '#9586E9'
              : '#72D6F2';

        return (
          <mesh key={seg.index} geometry={seg.geometry}>
            <meshBasicMaterial
              color={color}
              transparent
              opacity={isHighlighted ? 0.92 : isLit ? 0.68 : 0.18}
            />
          </mesh>
        );
      })}

      {/* Individually modelled milestone star nodes */}
      {OBSERVATORY_MILESTONES.map((milestone, idx) => (
        <StarNode
          key={milestone.id}
          milestone={milestone}
          index={idx}
          isActive={idx === activeIndex}
          isCompleted={idx < activeIndex}
          isHovered={idx === hoveredIndex}
          simplified={simplified}
          reducedMotion={reducedMotion}
          onSelect={onSelectMilestone}
          onHover={onHoverMilestone}
        />
      ))}
    </group>
  );
}
