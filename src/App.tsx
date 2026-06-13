import { Suspense, useEffect, useRef, useState } from 'react';
import { World } from './world/World';
import { HUD } from './ui/HUD';
import { RentModal, RENT_STORAGE_KEY } from './ui/RentModal';
import { useWorld } from './state/store';
import { debug } from './state/debug';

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
      <DebugOverlay />
    </div>
  );
}

/** Temporary diagnostic: live key/position readout. Press ` to hide. */
function DebugOverlay() {
  const [, tick] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '`') setShow((s) => !s);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearInterval(id);
      window.removeEventListener('keydown', onKey);
    };
  }, []);
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed left-1/2 top-16 z-30 -translate-x-1/2 rounded-md bg-black/75 px-3 py-1.5 font-mono text-[11px] text-neon-lime backdrop-blur">
      keys: <b className="text-white">{debug.keys || '—'}</b> &nbsp;| enabled:{' '}
      <b className={debug.enabled ? 'text-white' : 'text-red-400'}>{String(debug.enabled)}</b> &nbsp;| pos{' '}
      {debug.x.toFixed(1)}, {debug.y.toFixed(1)}, {debug.z.toFixed(1)} &nbsp;| frames {debug.frames} &nbsp;
      <span className="text-white/50">(drag=look · scroll=zoom · ` hides)</span>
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
