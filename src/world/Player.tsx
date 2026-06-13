import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useKeyboard } from '../hooks/useKeyboard';
import { PLAZA_HALF } from '../data/world';
import { useWorld } from '../state/store';

const SPEED = 9;
const CAM_OFFSET = new THREE.Vector3(0, 9, 13);

export function Player({ movementEnabled }: { movementEnabled: React.MutableRefObject<boolean> }) {
  const group = useRef<THREE.Group>(null!);
  const keys = useKeyboard(movementEnabled);
  const { camera } = useThree();
  const playerPos = useWorld((s) => s.playerPos);

  const emote = useWorld((s) => s.emote);
  const [bubble, setBubble] = useState<string | null>(null);

  useEffect(() => {
    if (!emote) return;
    setBubble(emote.emoji);
    const t = setTimeout(() => setBubble(null), 2200);
    return () => clearTimeout(t);
  }, [emote]);

  const dir = useRef(new THREE.Vector3());
  const camTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const k = keys.current;
    dir.current.set(
      (k.right ? 1 : 0) - (k.left ? 1 : 0),
      0,
      (k.back ? 1 : 0) - (k.forward ? 1 : 0),
    );

    if (dir.current.lengthSq() > 0) {
      dir.current.normalize();
      playerPos.x = THREE.MathUtils.clamp(playerPos.x + dir.current.x * SPEED * delta, -PLAZA_HALF, PLAZA_HALF);
      playerPos.z = THREE.MathUtils.clamp(playerPos.z + dir.current.z * SPEED * delta, -PLAZA_HALF, PLAZA_HALF);
      // face movement direction
      const targetAngle = Math.atan2(dir.current.x, dir.current.z);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetAngle, 0.2);
    }

    group.current.position.set(playerPos.x, 0, playerPos.z);

    // smooth follow camera
    camTarget.current.set(playerPos.x + CAM_OFFSET.x, CAM_OFFSET.y, playerPos.z + CAM_OFFSET.z);
    camera.position.lerp(camTarget.current, 0.08);
    camera.lookAt(playerPos.x, 1.2, playerPos.z);
  });

  return (
    <group ref={group}>
      {/* body */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.45, 1.1, 6, 14]} />
        <meshStandardMaterial color="#1b1030" emissive="#19f0ff" emissiveIntensity={0.5} metalness={0.4} roughness={0.4} />
      </mesh>
      {/* head */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <sphereGeometry args={[0.32, 18, 18]} />
        <meshStandardMaterial color="#2a1545" emissive="#ff2bd1" emissiveIntensity={0.5} />
      </mesh>
      {/* visor */}
      <mesh position={[0, 2.18, 0.26]}>
        <boxGeometry args={[0.4, 0.12, 0.08]} />
        <meshStandardMaterial color="#19f0ff" emissive="#19f0ff" emissiveIntensity={2} toneMapped={false} />
      </mesh>

      {bubble && (
        <Html position={[0, 3, 0]} center distanceFactor={12} zIndexRange={[10, 0]}>
          <div className="rounded-full bg-black/70 px-3 py-1 text-2xl backdrop-blur">{bubble}</div>
        </Html>
      )}
    </group>
  );
}
