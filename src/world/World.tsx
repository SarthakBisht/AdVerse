import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { SpaceSky } from './SpaceSky';
import { FloatingCity } from './FloatingCity';
import { CameraRig } from './CameraRig';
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
      camera={{ position: [0, 11, 22], fov: 58, far: 600 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#05010f']} />
      <fog attach="fog" args={['#0a0420', 55, 200]} />

      <ambientLight intensity={0.4} />
      <hemisphereLight args={['#5a2bff', '#0a0014', 0.7]} />
      <directionalLight position={[20, 40, 15]} intensity={0.6} color="#9b8bff" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 18, 0]} intensity={1.4} color="#19f0ff" distance={120} />

      <SpaceSky />
      <FloatingCity />
      {BILLBOARDS.map((spec, i) => (
        <Billboard key={spec.id} spec={spec} startIndex={i} />
      ))}
      <NPCs />
      <Drops />
      <Player movementEnabled={movementEnabled} />
      <CameraRig />

      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
