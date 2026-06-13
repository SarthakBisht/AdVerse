import { useMemo } from 'react';
import * as THREE from 'three';
import { PLAZA_HALF } from '../data/world';

/** Neon floor, grid, and a ring of glowing skyline blocks around the plaza. */
export function Plaza() {
  const skyline = useMemo(() => {
    const blocks: { pos: [number, number, number]; size: [number, number, number]; color: string }[] = [];
    const palette = ['#19f0ff', '#ff2bd1', '#7b2bff', '#b6ff3b'];
    const ring = PLAZA_HALF + 10;
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 16) {
      const r = ring + rand() * 14;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const h = 8 + rand() * 30;
      const w = 4 + rand() * 5;
      blocks.push({
        pos: [x, h / 2, z],
        size: [w, h, w],
        color: palette[Math.floor(rand() * palette.length)],
      });
    }
    return blocks;
  }, []);

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[PLAZA_HALF * 2 + 4, PLAZA_HALF * 2 + 4]} />
        <meshStandardMaterial color="#0a0420" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* neon grid overlay */}
      <gridHelper
        args={[PLAZA_HALF * 2, 24, '#ff2bd1', '#19f0ff']}
        position={[0, 0.02, 0]}
      />

      {/* distant skyline */}
      {skyline.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color="#05010f"
            emissive={new THREE.Color(b.color)}
            emissiveIntensity={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}
