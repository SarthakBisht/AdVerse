import { useEffect, useRef } from 'react';

export type Keys = {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
};

const MAP: Record<string, keyof Keys> = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'back',
  ArrowDown: 'back',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  Space: 'up',
  ShiftLeft: 'down',
  KeyQ: 'down',
};

/**
 * Tracks movement keys in a ref (no re-renders). `enabled` lets the UI disable
 * world movement while the chat input is focused.
 */
export function useKeyboard(enabled: { current: boolean }) {
  const keys = useRef<Keys>({
    forward: false,
    back: false,
    left: false,
    right: false,
    up: false,
    down: false,
  });

  useEffect(() => {
    const set = (code: string, down: boolean) => {
      const k = MAP[code];
      if (k) keys.current[k] = down;
    };
    const onDown = (e: KeyboardEvent) => {
      if (!enabled.current) return;
      if (e.code in MAP) e.preventDefault(); // don't scroll/blur on game keys
      set(e.code, true);
    };
    const onUp = (e: KeyboardEvent) => set(e.code, false);
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [enabled]);

  return keys;
}
