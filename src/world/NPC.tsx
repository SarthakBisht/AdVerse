import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PLAZA_HALF } from '../data/world';
import { useWorld } from '../state/store';

type NpcDef = { name: string; color: string; lines: string[] };

const NPCS: NpcDef[] = [
  { name: 'Vex', color: '#ff2bd1', lines: ['this skyline never sleeps 🌃', 'anyone seen the NOVA drop?', 'lag-free tonight, nice'] },
  { name: 'Juno', color: '#19f0ff', lines: ['new to the plaza, hi!', 'those HYPERKICKS look unreal', 'walk with me?'] },
  { name: 'Rook', color: '#b6ff3b', lines: ['claimed three coupons already 😎', 'MECHA RAID open beta when', 'love this corner'] },
  { name: 'Mira', color: '#7b2bff', lines: ['the lights hit different here', 'brb grabbing a SYNTH ROAST', 'who rented the west board?'] },
];

const HALF = PLAZA_HALF - 1;
const randPos = () =>
  new THREE.Vector3((Math.random() * 2 - 1) * HALF, 0, (Math.random() * 2 - 1) * HALF);

function Npc({ def, start }: { def: NpcDef; start: THREE.Vector3 }) {
  const group = useRef<THREE.Group>(null!);
  const pos = useRef(start.clone());
  const target = useRef(randPos());
  const [bubble, setBubble] = useState<string | null>(null);
  const pushMessage = useWorld((s) => s.pushMessage);

  // periodic chatter -> bubble + global feed
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const speak = () => {
      const line = def.lines[Math.floor(Math.random() * def.lines.length)];
      setBubble(line);
      pushMessage({ author: def.name, text: line, kind: 'npc' });
      setTimeout(() => setBubble(null), 3000);
      timer = setTimeout(speak, 9000 + Math.random() * 12000);
    };
    timer = setTimeout(speak, 3000 + Math.random() * 9000);
    return () => clearTimeout(timer);
  }, [def, pushMessage]);

  useFrame((_, delta) => {
    const p = pos.current;
    const t = target.current;
    const d = t.clone().sub(p);
    if (d.length() < 0.6) {
      target.current = randPos();
    } else {
      d.normalize();
      p.addScaledVector(d, Math.min(3.5 * delta, 3.5));
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        Math.atan2(d.x, d.z),
        0.1,
      );
    }
    group.current.position.set(p.x, 0, p.z);
  });

  return (
    <group ref={group}>
      <mesh position={[0, 1.05, 0]}>
        <capsuleGeometry args={[0.42, 1, 6, 12]} />
        <meshStandardMaterial color="#140b22" emissive={def.color} emissiveIntensity={0.45} metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#241338" emissive={def.color} emissiveIntensity={0.4} />
      </mesh>
      {bubble && (
        <Html position={[0, 2.9, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <div className="max-w-[160px] whitespace-nowrap rounded-xl bg-black/70 px-3 py-1 text-[11px] text-white backdrop-blur">
            <span style={{ color: def.color }}>{def.name}: </span>
            {bubble}
          </div>
        </Html>
      )}
    </group>
  );
}

export function NPCs() {
  const starts = useMemo(() => NPCS.map(() => randPos()), []);
  return (
    <>
      {NPCS.map((def, i) => (
        <Npc key={def.name} def={def} start={starts[i]} />
      ))}
    </>
  );
}
