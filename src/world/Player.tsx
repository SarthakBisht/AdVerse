import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useKeyboard } from '../hooks/useKeyboard';
import { CITY_HALF, FLY_MIN, FLY_MAX } from '../data/world';
import { useWorld } from '../state/store';
import { Robot, type RobotEmote } from './RobotModel';

const H_SPEED = 13;
const V_SPEED = 9;
const CAM_OFFSET = new THREE.Vector3(0, 4.5, 11);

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

  // map store emote -> robot clip + floating emoji bubble
  useEffect(() => {
    if (!emote) return;
    const name = EMOTE_MAP[emote.emoji] ?? 'Wave';
    setRobotEmote({ name, ts: emote.ts });
    setBubble(emote.emoji);
    const t = setTimeout(() => setBubble(null), 2200);
    return () => clearTimeout(t);
  }, [emote]);

  const dir = useRef(new THREE.Vector3());
  const camTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const k = keys.current;
    const hx = (k.right ? 1 : 0) - (k.left ? 1 : 0);
    const hz = (k.back ? 1 : 0) - (k.forward ? 1 : 0);
    const vy = (k.up ? 1 : 0) - (k.down ? 1 : 0);
    dir.current.set(hx, 0, hz);
    const isMoving = dir.current.lengthSq() > 0 || vy !== 0;
    if (isMoving !== moving) setMoving(isMoving);

    if (dir.current.lengthSq() > 0) {
      dir.current.normalize();
      playerPos.x = THREE.MathUtils.clamp(playerPos.x + dir.current.x * H_SPEED * delta, -CITY_HALF, CITY_HALF);
      playerPos.z = THREE.MathUtils.clamp(playerPos.z + dir.current.z * H_SPEED * delta, -CITY_HALF, CITY_HALF);
      const targetYaw = Math.atan2(dir.current.x, dir.current.z);
      yaw.current.rotation.y = THREE.MathUtils.lerp(yaw.current.rotation.y, targetYaw, 0.18);
    }
    if (vy !== 0) {
      playerPos.y = THREE.MathUtils.clamp(playerPos.y + vy * V_SPEED * delta, FLY_MIN, FLY_MAX);
    }

    // gentle forward bank while flying + idle bob
    const bob = Math.sin(performance.now() / 500) * 0.12;
    root.current.position.set(playerPos.x, playerPos.y + bob, playerPos.z);
    tilt.current.rotation.x = THREE.MathUtils.lerp(
      tilt.current.rotation.x,
      dir.current.lengthSq() > 0 ? 0.18 : 0,
      0.1,
    );

    // smooth chase camera
    camTarget.current.set(playerPos.x + CAM_OFFSET.x, playerPos.y + CAM_OFFSET.y, playerPos.z + CAM_OFFSET.z);
    camera.position.lerp(camTarget.current, 0.08);
    camera.lookAt(playerPos.x, playerPos.y + 1.2, playerPos.z);
  });

  return (
    <group ref={root}>
      {/* thruster glow under the robot */}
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
