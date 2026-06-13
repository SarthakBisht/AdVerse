import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function makeGlowTexture(color: string): THREE.Texture {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, color);
  g.addColorStop(0.4, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Nebula() {
  const clouds = useMemo(() => {
    const colors = ['rgba(123,43,255,0.55)', 'rgba(255,43,209,0.45)', 'rgba(25,240,255,0.4)', 'rgba(90,0,255,0.5)'];
    return colors.map((col, i) => ({
      tex: makeGlowTexture(col),
      pos: [
        Math.cos((i / colors.length) * Math.PI * 2) * 140,
        20 + (i % 2) * 40,
        Math.sin((i / colors.length) * Math.PI * 2) * 140 - 40,
      ] as [number, number, number],
      scale: 120 + i * 30,
    }));
  }, []);

  return (
    <group>
      {clouds.map((c, i) => (
        <sprite key={i} position={c.pos} scale={[c.scale, c.scale, 1]}>
          <spriteMaterial
            map={c.tex}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            opacity={0.9}
            toneMapped={false}
          />
        </sprite>
      ))}
    </group>
  );
}

export function SpaceSky() {
  const stars = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    if (stars.current) stars.current.rotation.y += delta * 0.01;
  });

  return (
    <group>
      <group ref={stars}>
        <Stars radius={200} depth={80} count={6000} factor={5} saturation={0.6} fade speed={0.6} />
      </group>
      <Nebula />
      {/* floating embers / dust drifting around the plaza */}
      <Sparkles count={120} scale={[90, 40, 90]} position={[0, 14, 0]} size={4} speed={0.3} color="#9fe8ff" opacity={0.7} />
      <Sparkles count={60} scale={[70, 30, 70]} position={[0, 10, 0]} size={6} speed={0.2} color="#ff8be8" opacity={0.5} />
    </group>
  );
}
