import { useEffect, useRef } from 'react';

export type Keys = {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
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
};

/**
 * Tracks movement keys in a ref (no re-renders). `enabled` lets the UI disable
 * world movement while the chat input is focused.
 */
export function useKeyboard(enabled: { current: boolean }) {
  const keys = useRef<Keys>({ forward: false, back: false, left: false, right: false });

  useEffect(() => {
    const set = (code: string, down: boolean) => {
      const k = MAP[code];
      if (k) keys.current[k] = down;
    };
    const onDown = (e: KeyboardEvent) => {
      if (!enabled.current) return;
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
