// Non-reactive debug snapshot, mutated each frame by the Player and polled by the
// DebugOverlay. Lets us see live input/position without React re-renders.
export const debug = {
  keys: '',
  enabled: true,
  x: 0,
  y: 0,
  z: 0,
  frames: 0,
};
