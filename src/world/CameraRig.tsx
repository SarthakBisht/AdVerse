import { useRef, type ElementRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useWorld } from '../state/store';

/**
 * Orbit camera that keeps the robot as its pivot: drag to look around, scroll to
 * zoom, and the view follows you as you fly. Player movement no longer touches
 * the camera — this rig owns it.
 */
export function CameraRig() {
  const ref = useRef<ElementRef<typeof OrbitControls>>(null);
  const desired = useRef(new THREE.Vector3(0, 7, 0));

  useFrame(() => {
    const p = useWorld.getState().playerPos;
    desired.current.set(p.x, p.y + 1, p.z);
    const c = ref.current;
    if (c) {
      c.target.lerp(desired.current, 0.2);
      c.update();
    }
  });

  return (
    <OrbitControls
      ref={ref}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={45}
      maxPolarAngle={1.45}
      target={[0, 7, 0]}
    />
  );
}
