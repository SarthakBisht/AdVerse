import { useEffect, useMemo, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';

const URL = '/models/RobotExpressive.glb';

// Animation clips that ship with RobotExpressive.
export type RobotEmote = 'Wave' | 'ThumbsUp' | 'Dance' | 'Yes' | 'Jump';

type Props = {
  /** looping base animation, e.g. 'Idle' (hover) or 'Running' (thrusting) */
  action: 'Idle' | 'Running' | 'Walking' | 'Dance';
  /** one-shot emote; bump `ts` to retrigger */
  emote?: { name: RobotEmote; ts: number } | null;
  /** emissive tint so each robot glows a different neon colour */
  tint?: string;
  scale?: number;
};

export function Robot({ action, emote, tint = '#19f0ff', scale = 0.42 }: Props) {
  const { scene, animations } = useGLTF(URL);

  // Each robot is an independent skinned clone with its own materials so tints
  // and animations don't bleed across instances.
  const clone = useMemo(() => {
    const c = cloneSkeleton(scene) as THREE.Object3D;
    c.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.Mesh;
        m.castShadow = true;
        const src = m.material as THREE.MeshStandardMaterial;
        const mat = src.clone();
        mat.emissive = new THREE.Color(tint);
        mat.emissiveIntensity = 0.35;
        mat.metalness = 0.5;
        mat.roughness = 0.45;
        m.material = mat;
      }
    });
    return c;
  }, [scene, tint]);

  const { actions, mixer } = useAnimations(animations, clone);
  const current = useRef<THREE.AnimationAction | null>(null);
  const actionRef = useRef(action);
  const emoting = useRef(false);
  actionRef.current = action;

  const fadeTo = (name: string, once = false) => {
    const next = actions[name];
    if (!next || current.current === next) return;
    next.reset();
    next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
    next.clampWhenFinished = once;
    next.fadeIn(0.25).play();
    current.current?.fadeOut(0.25);
    current.current = next;
  };

  // base loop (skipped while an emote is playing)
  useEffect(() => {
    if (!emoting.current) fadeTo(action);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action, actions]);

  // return to base loop when a one-shot emote finishes
  useEffect(() => {
    const onFinished = () => {
      emoting.current = false;
      current.current = null;
      fadeTo(actionRef.current);
    };
    mixer.addEventListener('finished', onFinished);
    return () => mixer.removeEventListener('finished', onFinished);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mixer]);

  // trigger emote
  useEffect(() => {
    if (!emote) return;
    emoting.current = true;
    current.current = null;
    fadeTo(emote.name, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emote?.ts]);

  return <primitive object={clone} scale={scale} />;
}

useGLTF.preload(URL);
