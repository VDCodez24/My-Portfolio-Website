'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  KNOWLEDGE_BRANCHES,
  KNOWLEDGE_SKILLS,
  type KnowledgeBranch,
  type KnowledgeSkill,
  type SkillCategoryId,
} from '@/config/knowledgeSanctum.config';
import { TechIcon } from '@/components/icons/TechIcons';

interface LivingKnowledgeTreeProps {
  activeCategory: SkillCategoryId | 'all';
  hoveredSkillId: string | null;
  selectedSkillId: string | null;
  highlightedSkillIds: Set<string>;
  simplified: boolean;
  reducedMotion: boolean;
  onSelectSkill: (skillId: string) => void;
  onHoverSkill: (skillId: string | null) => void;
}

const FALL_TARGET = new THREE.Vector3(0, 1.3, 3.8);

const CANOPY_FOLIAGE = [
  { pos: [0, 5.7, -0.2], radius: 1.95, color: '#145841' },
  { pos: [-2.6, 4.3, 0.6], radius: 1.55, color: '#19694d' },
  { pos: [2.5, 4.4, 0.7], radius: 1.5, color: '#166147' },
  { pos: [-2.2, 5.1, -1.0], radius: 1.45, color: '#124d39' },
  { pos: [2.2, 5.0, -1.1], radius: 1.45, color: '#18664b' },
  { pos: [-1.1, 5.8, 1.3], radius: 1.35, color: '#1d7557' },
  { pos: [1.3, 5.7, 1.2], radius: 1.35, color: '#19694d' },
  { pos: [-3.7, 3.7, 1.0], radius: 1.15, color: '#145841' },
  { pos: [3.5, 3.8, 1.1], radius: 1.15, color: '#166147' },
] as const;

function createLeafShapeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.34);
  shape.quadraticCurveTo(0.26, 0.12, 0.22, -0.18);
  shape.quadraticCurveTo(0.08, -0.34, 0, -0.38);
  shape.quadraticCurveTo(-0.08, -0.34, -0.22, -0.18);
  shape.quadraticCurveTo(-0.26, 0.12, 0, 0.34);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
}

function SkillLeafNode({
  skill,
  branch,
  leafGeo,
  isSelected,
  isHovered,
  isBranchHighlighted,
  isSearchMatch,
  reducedMotion,
  showHtmlLabel,
  onSelect,
  onHover,
}: {
  skill: KnowledgeSkill;
  branch: KnowledgeBranch;
  leafGeo: THREE.ExtrudeGeometry;
  isSelected: boolean;
  isHovered: boolean;
  isBranchHighlighted: boolean;
  isSearchMatch: boolean;
  reducedMotion: boolean;
  showHtmlLabel: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  // Hang slightly below the branch attachment point so it visibly dangles like a real leaf
  const homePos = useMemo(
    () =>
      new THREE.Vector3(
        skill.leafPosition3D[0],
        skill.leafPosition3D[1] - 0.32,
        skill.leafPosition3D[2]
      ),
    [skill.leafPosition3D]
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetPos = isSelected ? FALL_TARGET : homePos;
    const damp = reducedMotion ? 1 : Math.min(1, delta * (isSelected ? 4.4 : 5.4));
    groupRef.current.position.lerp(targetPos, damp);

    if (isSelected) {
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        0,
        damp
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0,
        damp
      );
    } else if (!reducedMotion) {
      const sway = Math.sin(state.clock.elapsedTime * 1.3 + skill.displayOrder) * 0.075;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        sway,
        damp
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        sway * 0.5,
        damp
      );
    }

    const targetScale = isSelected ? 1.25 : isHovered ? 1.18 : isSearchMatch ? 1.12 : 1.0;
    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, damp);
    groupRef.current.scale.setScalar(nextScale);
  });

  const emissiveIntensity = isSelected
    ? 1.05
    : isHovered
      ? 0.85
      : isBranchHighlighted || isSearchMatch
        ? 0.5
        : 0.2;

  return (
    <group>
      {/* Delicate stem connecting branch down to hanging leaf */}
      {!isSelected && (
        <mesh
          position={[
            skill.leafPosition3D[0],
            skill.leafPosition3D[1] - 0.14,
            skill.leafPosition3D[2],
          ]}
        >
          <cylinderGeometry args={[0.012, 0.012, 0.28, 6]} />
          <meshStandardMaterial color="#4b382a" roughness={0.85} />
        </mesh>
      )}

      <group
        ref={groupRef}
        position={[
          skill.leafPosition3D[0],
          skill.leafPosition3D[1] - 0.32,
          skill.leafPosition3D[2],
        ]}
      >
        <mesh
          geometry={leafGeo}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(skill.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover(skill.id);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
            onHover(null);
          }}
        >
          <meshStandardMaterial
            color="#1c6e4e"
            emissive={branch.accentHex}
            emissiveIntensity={emissiveIntensity}
            roughness={0.38}
            metalness={0.28}
            transparent
            opacity={0.94}
          />
        </mesh>

        {showHtmlLabel && (
          <Html
            position={[0, 0, 0.08]}
            center
            distanceFactor={8.5}
            zIndexRange={[10, 0]}
          >
            <button
              type="button"
              onClick={() => onSelect(skill.id)}
              onMouseEnter={() => onHover(skill.id)}
              onMouseLeave={() => onHover(null)}
              className={`group flex items-center gap-1.5 rounded-sm border px-2 py-1 text-left transition-all ${
                isSelected
                  ? 'border-[#39D6A0] bg-[#081310]/96 shadow-[0_0_20px_rgba(57,214,160,0.65)]'
                  : isHovered || isSearchMatch
                    ? 'border-[#70DCCF] bg-[#0D1C18]/94 shadow-[0_0_14px_rgba(112,220,207,0.5)]'
                    : 'border-[#39D6A0]/45 bg-[#081310]/88 hover:border-[#39D6A0]'
              }`}
            >
              <TechIcon iconKey={skill.iconKey} className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap font-mono text-[10px] font-medium tracking-wide text-[#F2EFE8]">
                {skill.shortName}
              </span>
            </button>
          </Html>
        )}
      </group>
    </group>
  );
}

export function LivingKnowledgeTree({
  activeCategory,
  hoveredSkillId,
  selectedSkillId,
  highlightedSkillIds,
  simplified,
  reducedMotion,
  onSelectSkill,
  onHoverSkill,
}: LivingKnowledgeTreeProps) {
  const treeGroupRef = useRef<THREE.Group>(null);
  const leafGeo = useMemo(() => createLeafShapeGeometry(), []);

  const trunkGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.14, 1.1, 0.08),
      new THREE.Vector3(0.1, 2.3, -0.06),
      new THREE.Vector3(-0.06, 3.6, 0.04),
      new THREE.Vector3(0, 4.7, 0),
    ]);
    return new THREE.TubeGeometry(curve, simplified ? 14 : 24, 0.36, 10, false);
  }, [simplified]);

  const branchGeometries = useMemo(() => {
    return KNOWLEDGE_BRANCHES.map((branch) => {
      const start = new THREE.Vector3(0, branch.trunkAttachY, 0);
      const mid = new THREE.Vector3(...branch.midPosition3D);
      const tip = new THREE.Vector3(...branch.tipPosition3D);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, tip);
      return {
        branch,
        geometry: new THREE.TubeGeometry(curve, simplified ? 12 : 22, 0.095, 8, false),
      };
    });
  }, [simplified]);

  useEffect(() => {
    return () => {
      leafGeo.dispose();
      trunkGeo.dispose();
      branchGeometries.forEach((b) => b.geometry.dispose());
    };
  }, [branchGeometries, leafGeo, trunkGeo]);

  useFrame((state) => {
    if (treeGroupRef.current && !reducedMotion) {
      treeGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.045;
    }
  });

  const hoveredSkill = hoveredSkillId
    ? KNOWLEDGE_SKILLS.find((s) => s.id === hoveredSkillId)
    : null;
  const selectedSkill = selectedSkillId
    ? KNOWLEDGE_SKILLS.find((s) => s.id === selectedSkillId)
    : null;

  const foliageList = simplified ? CANOPY_FOLIAGE.slice(0, 6) : CANOPY_FOLIAGE;

  return (
    <group ref={treeGroupRef} position={[0, -0.25, 0]}>
      {/* Natural Gnarled Wooden Trunk */}
      <mesh geometry={trunkGeo}>
        <meshStandardMaterial color="#3c2d22" roughness={0.9} metalness={0.08} />
      </mesh>
      {/* Flared Lower Trunk Base */}
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.38, 0.72, 1.5, simplified ? 10 : 16]} />
        <meshStandardMaterial color="#36281e" roughness={0.92} metalness={0.06} />
      </mesh>

      {/* Spreading Organic Roots gripping the mossy mound */}
      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const angle = (idx / 6) * Math.PI * 2 + 0.2;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.15, 0.22, Math.sin(angle) * 1.15]}
            rotation={[0, -angle, 0.62]}
          >
            <cylinderGeometry args={[0.09, 0.22, 1.9, 8]} />
            <meshStandardMaterial color="#34261c" roughness={0.92} metalness={0.05} />
          </mesh>
        );
      })}

      {/* Six Organic Skill Branches */}
      {branchGeometries.map(({ branch, geometry }) => {
        const isLit =
          activeCategory === branch.id ||
          hoveredSkill?.branchId === branch.id ||
          selectedSkill?.branchId === branch.id;

        return (
          <mesh key={branch.id} geometry={geometry}>
            <meshStandardMaterial
              color="#4b382a"
              emissive={branch.accentHex}
              emissiveIntensity={isLit ? 0.62 : 0.08}
              roughness={0.82}
              metalness={0.14}
            />
          </mesh>
        );
      })}

      {/* Lush Natural Canopy Foliage Clusters */}
      {foliageList.map((cluster, idx) => (
        <mesh
          key={idx}
          position={[cluster.pos[0], cluster.pos[1], cluster.pos[2]]}
        >
          <dodecahedronGeometry args={[cluster.radius, 1]} />
          <meshStandardMaterial
            color={cluster.color}
            roughness={0.84}
            metalness={0.05}
            transparent
            opacity={0.86}
          />
        </mesh>
      ))}

      {/* Hanging Interactive Technology Leaves */}
      {KNOWLEDGE_SKILLS.map((skill) => {
        const branch = KNOWLEDGE_BRANCHES.find((b) => b.id === skill.branchId)!;
        return (
          <SkillLeafNode
            key={skill.id}
            skill={skill}
            branch={branch}
            leafGeo={leafGeo}
            isSelected={selectedSkillId === skill.id}
            isHovered={hoveredSkillId === skill.id}
            isBranchHighlighted={activeCategory === skill.branchId}
            isSearchMatch={highlightedSkillIds.has(skill.id)}
            reducedMotion={reducedMotion}
            showHtmlLabel={!simplified}
            onSelect={onSelectSkill}
            onHover={onHoverSkill}
          />
        );
      })}
    </group>
  );
}
