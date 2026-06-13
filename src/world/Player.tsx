import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useKeyboard } from '../hooks/useKeyboard';
import { CITY_HALF, FLY_MIN, FLY_MAX } from '../data/world';
import { useWorld } from '../state/store';
import { debug } from '../state/debug';
import { Robot, type RobotEmote } from './RobotModel';

const H_SPEED = 13;
const V_SPEED = 9;

// emoji (HUD button) -> robot animation clip
const EMOTE_MAP: Record<string, RobotEmote> = {
  '👋': 'Wave',
  '🎉': 'Dance',
  '❤️': 'Yes',
  '😎': 'ThumbsUp',
  '🕶️': 'ThumbsUp',
  '🔥': 'Jump',
};

export function Player({ movementEnabled }: { movementEnabled: React.MutableRefObject<boolean> }) {
  const root = useRef<THREE.Group>(null!);
  const yaw = useRef<THREE.Group>(null!);
  const tilt = useRef<THREE.Group>(null!);
  const keys = useKeyboard(movementEnabled);
  const { camera } = useThree();
  const playerPos = useWorld((s) => s.playerPos);

  const emote = useWorld((s) => s.emote);
  const [moving, setMoving] = useState(false);
  const [robotEmote, setRobotEmote] = useState<{ name: RobotEmote; ts: number } | null>(null);
  const [bubble, setBubble] = useState<string | null>(null);

  useEffect(() => {
    if (!emote) return;
    const name = EMOTE_MAP[emote.emoji] ?? 'Wave';
    setRobotEmote({ name, ts: emote.ts });
    setBubble(emote.emoji);
    const t = setTimeout(() => setBubble(null), 2200);
    return () => clearTimeout(t);
  }, [emote]);

  const fwd = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const move = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const k = keys.current;

    // camera-relative basis on the ground plane
    fwd.current.set(playerPos.x - camera.position.x, 0, playerPos.z - camera.position.z);
    if (fwd.current.lengthSq() < 1e-4) fwd.current.set(0, 0, -1);
    fwd.current.normalize();
    right.current.set(fwd.current.z, 0, -fwd.current.x);

    const f = (k.forward ? 1 : 0) - (k.back ? 1 : 0);
    const r = (k.right ? 1 : 0) - (k.left ? 1 : 0);
    const vy = (k.up ? 1 : 0) - (k.down ? 1 : 0);

    move.current.set(0, 0, 0).addScaledVector(fwd.current, f).addScaledVector(right.current, r);
    const horizontal = move.current.lengthSq() > 0;
    const isMoving = horizontal || vy !== 0;
    if (isMoving !== moving) setMoving(isMoving);

    if (horizontal) {
      move.current.normalize();
      playerPos.x = THREE.MathUtils.clamp(playerPos.x + move.current.x * H_SPEED * delta, -CITY_HALF, CITY_HALF);
      playerPos.z = THREE.MathUtils.clamp(playerPos.z + move.current.z * H_SPEED * delta, -CITY_HALF, CITY_HALF);
      const targetYaw = Math.atan2(move.current.x, move.current.z);
      yaw.current.rotation.y = THREE.MathUtils.lerp(yaw.current.rotation.y, targetYaw, 0.18);
    }
    if (vy !== 0) {
      playerPos.y = THREE.MathUtils.clamp(playerPos.y + vy * V_SPEED * delta, FLY_MIN, FLY_MAX);
    }

    const bob = Math.sin(performance.now() / 500) * 0.12;
    root.current.position.set(playerPos.x, playerPos.y + bob, playerPos.z);
    tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, horizontal ? 0.18 : 0, 0.1);

    // live debug snapshot
    debug.keys =
      `${k.forward ? 'W' : ''}${k.left ? 'A' : ''}${k.back ? 'S' : ''}${k.right ? 'D' : ''}` +
      `${k.up ? '⤒' : ''}${k.down ? '⤓' : ''}` || '';
    debug.enabled = movementEnabled.current;
    debug.x = playerPos.x;
    debug.y = playerPos.y;
    debug.z = playerPos.z;
    debug.frames++;
  });

  return (
    <group ref={root}>
      <pointLight position={[0, 0.3, 0]} color="#19f0ff" intensity={6} distance={9} />
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.9, 24]} />
        <meshBasicMaterial color="#19f0ff" transparent opacity={0.35} toneMapped={false} />
      </mesh>

      <group ref={yaw}>
        <group ref={tilt}>
          <Robot action={moving ? 'Running' : 'Idle'} emote={robotEmote} tint="#19f0ff" />
        </group>
      </group>

      {bubble && (
        <Html position={[0, 3.2, 0]} center distanceFactor={12} zIndexRange={[10, 0]}>
          <div className="rounded-full bg-black/70 px-3 py-1 text-2xl backdrop-blur">{bubble}</div>
        </Html>
      )}
    </group>
  );
}
