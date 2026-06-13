import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BILLBOARDS, COUPONS, DROP_RADIUS } from '../data/world';
import { useWorld } from '../state/store';

const DROPPABLE = BILLBOARDS.filter((b) => !b.rentable);

export function Drops() {
  const activeDrop = useWorld((s) => s.activeDrop);
  const setActiveDrop = useWorld((s) => s.setActiveDrop);
  const [near, setNear] = useState(false);
  const coin = useRef<THREE.Mesh>(null!);

  const spec = activeDrop ? BILLBOARDS.find((b) => b.id === activeDrop) : null;

  // Charge a random billboard with a drop on an interval (if none active).
  useEffect(() => {
    const charge = () => {
      const s = useWorld.getState();
      if (!s.activeDrop) {
        const pick = DROPPABLE[Math.floor(Math.random() * DROPPABLE.length)];
        setActiveDrop(pick.id);
        s.showToast('⚡ A drop is charging — find the glowing billboard!');
      }
    };
    const first = setTimeout(charge, 6000);
    const loop = setInterval(charge, 18000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [setActiveDrop]);

  // Claim with E when near the charged billboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE') return;
      const s = useWorld.getState();
      if (!s.activeDrop || !near) return;
      s.claimDrop(COUPONS[Math.floor(Math.random() * COUPONS.length)]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [near]);

  useFrame((_, delta) => {
    const p = useWorld.getState().playerPos;
    if (spec) {
      const dx = p.x - spec.position[0];
      const dy = p.y - spec.position[1];
      const dz = p.z - spec.position[2];
      const within = Math.hypot(dx, dy, dz) < DROP_RADIUS;
      if (within !== near) setNear(within);
      if (coin.current) {
        coin.current.rotation.y += delta * 2;
        coin.current.position.y = spec.position[1] + 3.4 + Math.sin(performance.now() / 400) * 0.2;
      }
    } else if (near) {
      setNear(false);
    }
  });

  if (!spec) return null;

  return (
    <group>
      {/* attractor coin floating above the charged billboard */}
      <mesh ref={coin} position={[spec.position[0], spec.position[1] + 3.4, spec.position[2]]}>
        <torusGeometry args={[0.6, 0.22, 16, 32]} />
        <meshStandardMaterial color="#b6ff3b" emissive="#b6ff3b" emissiveIntensity={2.5} toneMapped={false} />
      </mesh>

      {near && (
        <Html position={[spec.position[0], spec.position[1] - 0.2, spec.position[2]]} center distanceFactor={16}>
          <div className="animate-pulse whitespace-nowrap rounded-full bg-neon-lime px-4 py-1 text-sm font-bold text-black shadow-lg">
            Press E to claim 🎁
          </div>
        </Html>
      )}
    </group>
  );
}
