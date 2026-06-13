import { useMemo } from 'react';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PLATFORM_RADIUS, TOWERS } from '../data/world';

const WINDOW_COLORS = ['#19f0ff', '#ff2bd1', '#7b2bff', '#b6ff3b', '#ffb000'];

// Glowing-window facade: black base, randomly lit neon windows -> emissiveMap.
function makeWindowTexture(color: string): THREE.Texture {
  const W = 128;
  const H = 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#050109';
  ctx.fillRect(0, 0, W, H);

  const cols = 5;
  const rows = 18;
  const pad = 6;
  const cw = (W - pad * (cols + 1)) / cols;
  const ch = (H - pad * (rows + 1)) / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const lit = Math.random();
      if (lit < 0.45) continue; // dark window
      ctx.fillStyle = lit > 0.85 ? color : `${color}99`;
      ctx.globalAlpha = 0.5 + Math.random() * 0.5;
      ctx.fillRect(pad + col * (cw + pad), pad + r * (ch + pad), cw, ch);
    }
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function FloatingCity() {
  const windowTextures = useMemo(() => WINDOW_COLORS.map(makeWindowTexture), []);

  return (
    <group>
      {/* reflective wet platform (the city street level) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[PLATFORM_RADIUS, 80]} />
        <MeshReflectorMaterial
          mirror={0}
          resolution={512}
          mixBlur={1}
          mixStrength={6}
          blur={[300, 80]}
          roughness={0.85}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0a0420"
          metalness={0.75}
        />
      </mesh>

      {/* neon rim around the island edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[PLATFORM_RADIUS - 1.2, PLATFORM_RADIUS, 80]} />
        <meshBasicMaterial color="#19f0ff" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      {/* rocky underside so it reads as a floating island */}
      <mesh position={[0, -16, 0]}>
        <coneGeometry args={[PLATFORM_RADIUS * 0.92, 32, 12, 1, true]} />
        <meshStandardMaterial color="#0c0618" emissive="#2a0d3a" emissiveIntensity={0.25} side={THREE.BackSide} flatShading />
      </mesh>

      {/* skyscrapers */}
      {TOWERS.map((t, i) => {
        const tex = windowTextures[Math.floor(t.hue * WINDOW_COLORS.length) % WINDOW_COLORS.length];
        return (
          <mesh key={i} position={t.position} castShadow>
            <boxGeometry args={[t.width, t.height, t.depth]} />
            <meshStandardMaterial
              color="#0a0714"
              emissive="#ffffff"
              emissiveMap={tex}
              emissiveIntensity={1.4}
              metalness={0.6}
              roughness={0.5}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}
