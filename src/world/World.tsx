import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Plaza } from './Plaza';
import { Player } from './Player';
import { NPCs } from './NPC';
import { Billboard } from './Billboard';
import { Drops } from './Drops';
import { BILLBOARDS } from '../data/world';

export function World({ movementEnabled }: { movementEnabled: React.MutableRefObject<boolean> }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 9, 19], fov: 55 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#05010f']} />
      <fog attach="fog" args={['#0a0420', 28, 95]} />

      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#2a1060', '#04010a', 0.6]} />
      <directionalLight position={[10, 20, 8]} intensity={0.5} color="#7b6bff" castShadow />

      <Plaza />
      {BILLBOARDS.map((spec, i) => (
        <Billboard key={spec.id} spec={spec} startIndex={i} />
      ))}
      <NPCs />
      <Drops />
      <Player movementEnabled={movementEnabled} />

      <EffectComposer>
        <Bloom intensity={0.7} luminanceThreshold={0.25} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
