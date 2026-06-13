import { Suspense, useEffect, useRef } from 'react';
import { World } from './world/World';
import { HUD } from './ui/HUD';
import { RentModal, RENT_STORAGE_KEY } from './ui/RentModal';
import { useWorld } from './state/store';

export default function App() {
  // shared flag: world movement is paused while the chat input is focused
  const movementEnabled = useRef(true);

  // restore a previously-rented billboard image (no toast on load)
  useEffect(() => {
    const saved = localStorage.getItem(RENT_STORAGE_KEY);
    if (saved) useWorld.setState({ rentedAd: saved });
  }, []);

  return (
    <div className="relative h-full w-full">
      <Suspense fallback={<Loader />}>
        <World movementEnabled={movementEnabled} />
      </Suspense>
      <HUD movementEnabled={movementEnabled} />
      <RentModal />
    </div>
  );
}

function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#05010f]">
      <div className="animate-pulse text-lg tracking-widest text-neon-cyan">
        ENTERING ADVERSE…
      </div>
    </div>
  );
}
