import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { CITY_HALF } from '../data/world';
import { useWorld } from '../state/store';
import { Robot, type RobotEmote } from './RobotModel';

type NpcDef = { name: string; tint: string; lines: string[] };

const NPCS: NpcDef[] = [
  { name: 'Vex.7', tint: '#ff2bd1', lines: ['this skyline never sleeps 🌃', 'anyone seen the NOVA drop?', 'thrusters feel smooth tonight'] },
  { name: 'Juno', tint: '#19f0ff', lines: ['new to the grid, hi!', 'those HYPERKICKS look unreal', 'race you to the top board?'] },
  { name: 'Rook', tint: '#b6ff3b', lines: ['claimed three coupons already 😎', 'MECHA RAID open beta when', 'love this altitude'] },
  { name: 'Mira', tint: '#7b2bff', lines: ['the nebula hits different up here', 'brb orbiting a SYNTH ROAST', 'who rented the west board?'] },
  { name: 'Kade', tint: '#ffb000', lines: ['interdimensional traffic is wild', 'gm fellow drifters', 'that bloom though ✨'] },
];

const HALF = CITY_HALF - 4;
const randTarget = () =>
  new THREE.Vector3(
    (Math.random() * 2 - 1) * HALF,
    5 + Math.random() * 16,
    (Math.random() * 2 - 1) * HALF,
  );

function Npc({ def, start }: { def: NpcDef; start: THREE.Vector3 }) {
  const root = useRef<THREE.Group>(null!);
  const yaw = useRef<THREE.Group>(null!);
  const pos = useRef(start.clone());
  const target = useRef(randTarget());
  const [bubble, setBubble] = useState<string | null>(null);
  const [emote, setEmote] = useState<{ name: RobotEmote; ts: number } | null>(null);
  const pushMessage = useWorld((s) => s.pushMessage);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const speak = () => {
      const line = def.lines[Math.floor(Math.random() * def.lines.length)];
      setBubble(line);
      pushMessage({ author: def.name, text: line, kind: 'npc' });
      if (Math.random() < 0.5) {
        const clips: RobotEmote[] = ['Wave', 'ThumbsUp', 'Dance'];
        setEmote({ name: clips[Math.floor(Math.random() * clips.length)], ts: Date.now() });
      }
      setTimeout(() => setBubble(null), 3200);
      timer = setTimeout(speak, 9000 + Math.random() * 12000);
    };
    timer = setTimeout(speak, 3000 + Math.random() * 9000);
    return () => clearTimeout(timer);
  }, [def, pushMessage]);

  useFrame((_, delta) => {
    const p = pos.current;
    const d = target.current.clone().sub(p);
    if (d.length() < 1) {
      target.current = randTarget();
    } else {
      d.normalize();
      p.addScaledVector(d, Math.min(4 * delta, 4));
      const targetYaw = Math.atan2(d.x, d.z);
      yaw.current.rotation.y = THREE.MathUtils.lerp(yaw.current.rotation.y, targetYaw, 0.08);
    }
    const bob = Math.sin(performance.now() / 600 + start.x) * 0.15;
    root.current.position.set(p.x, p.y + bob, p.z);
  });

  return (
    <group ref={root}>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7, 20]} />
        <meshBasicMaterial color={def.tint} transparent opacity={0.3} toneMapped={false} />
      </mesh>
      <group ref={yaw}>
        <Robot action="Running" emote={emote} tint={def.tint} scale={0.38} />
      </group>
      {bubble && (
        <Html position={[0, 3, 0]} center distanceFactor={16} zIndexRange={[10, 0]}>
          <div className="max-w-[180px] whitespace-nowrap rounded-xl bg-black/70 px-3 py-1 text-[11px] text-white backdrop-blur">
            <span style={{ color: def.tint }}>{def.name}: </span>
            {bubble}
          </div>
        </Html>
      )}
    </group>
  );
}

export function NPCs() {
  const starts = useMemo(() => NPCS.map(() => randTarget()), []);
  return (
    <>
      {NPCS.map((def, i) => (
        <Npc key={def.name} def={def} start={starts[i]} />
      ))}
    </>
  );
}
