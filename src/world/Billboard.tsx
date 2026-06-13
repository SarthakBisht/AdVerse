import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ADS, makeAdTexture, makeImageTexture, type AdCreative } from '../data/ads';
import { BILLBOARD_W, BILLBOARD_H, type BillboardSpec } from '../data/world';
import { useWorld } from '../state/store';

const CYCLE_MS = 8000;

const RENT_PLACEHOLDER: AdCreative = {
  brand: 'YOUR AD HERE',
  tagline: 'Click “Rent a billboard”',
  bg: ['#11001f', '#3a2a55'],
  fg: '#ffffff',
  accent: '#b6ff3b',
};

export function Billboard({ spec, startIndex }: { spec: BillboardSpec; startIndex: number }) {
  const matRef = useRef<THREE.MeshStandardMaterial>(null!);
  const rimRef = useRef<THREE.MeshBasicMaterial>(null!);
  const [index, setIndex] = useState(startIndex);

  const rentedAd = useWorld((s) => s.rentedAd);
  const activeDrop = useWorld((s) => s.activeDrop);
  const setRentOpen = useWorld((s) => s.setRentOpen);
  const isDrop = activeDrop === spec.id;

  // Pre-render every ad creative once (cheap canvases) for non-rentable boards.
  const adTextures = useMemo(() => ADS.map(makeAdTexture), []);
  const placeholderTex = useMemo(() => makeAdTexture(RENT_PLACEHOLDER), []);
  const [rentedTex, setRentedTex] = useState<THREE.Texture | null>(null);

  // Cycle ads on non-rentable boards.
  useEffect(() => {
    if (spec.rentable) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % adTextures.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [spec.rentable, adTextures.length]);

  // Load the user-uploaded billboard image when it changes.
  useEffect(() => {
    if (!spec.rentable || !rentedAd) return;
    let alive = true;
    makeImageTexture(rentedAd).then((t) => alive && setRentedTex(t));
    return () => {
      alive = false;
    };
  }, [spec.rentable, rentedAd]);

  const texture = spec.rentable ? rentedTex ?? placeholderTex : adTextures[index];

  // Dispose textures on unmount.
  useEffect(
    () => () => {
      adTextures.forEach((t) => t.dispose());
      placeholderTex.dispose();
    },
    [adTextures, placeholderTex],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (matRef.current) {
      matRef.current.emissiveIntensity = 0.75 + Math.sin(t * 2 + startIndex) * 0.2;
    }
    if (rimRef.current) {
      rimRef.current.opacity = isDrop ? 0.5 + Math.sin(t * 6) * 0.5 : 0;
    }
  });

  const onClick = spec.rentable ? () => setRentOpen(true) : undefined;

  return (
    <group position={spec.position} rotation={[0, spec.rotationY, 0]}>
      {/* floating neon frame behind the screen */}
      <mesh position={[0, 0, -0.18]}>
        <boxGeometry args={[BILLBOARD_W + 0.7, BILLBOARD_H + 0.7, 0.3]} />
        <meshStandardMaterial color="#0a0618" emissive="#7b2bff" emissiveIntensity={0.6} metalness={0.7} roughness={0.4} />
      </mesh>

      {/* drop highlight rim (pulses when a reward is charged here) */}
      <mesh position={[0, 0, -0.12]} scale={[1.06, 1.1, 1]}>
        <planeGeometry args={[BILLBOARD_W, BILLBOARD_H]} />
        <meshBasicMaterial ref={rimRef} color="#b6ff3b" transparent opacity={0} />
      </mesh>

      {/* screen */}
      <mesh onClick={onClick} onPointerOver={() => onClick && (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = 'auto')}>
        <planeGeometry args={[BILLBOARD_W, BILLBOARD_H]} />
        <meshStandardMaterial
          ref={matRef}
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
