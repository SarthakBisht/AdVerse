import { create } from 'zustand';
import * as THREE from 'three';

export type ChatMessage = {
  id: number;
  author: string;
  text: string;
  kind: 'me' | 'npc' | 'system';
};

type Emote = { emoji: string; ts: number } | null;

type WorldState = {
  /** Non-reactive: mutated in place every frame, read in useFrame. Never call set on this. */
  playerPos: THREE.Vector3;

  claimedCount: number;
  coupons: string[];
  messages: ChatMessage[];
  emote: Emote;
  rentedAd: string | null; // data URL of a user-uploaded billboard image
  rentOpen: boolean; // is the rent-a-billboard modal open
  toast: string | null;
  /** id of the billboard currently "charged" with a claimable drop, or null. */
  activeDrop: string | null;

  pushMessage: (m: Omit<ChatMessage, 'id'>) => void;
  setEmote: (emoji: string) => void;
  setRentOpen: (open: boolean) => void;
  setActiveDrop: (id: string | null) => void;
  claimDrop: (coupon: string) => void;
  setRentedAd: (dataUrl: string) => void;
  showToast: (text: string) => void;
};

let msgId = 0;

export const useWorld = create<WorldState>((set, get) => ({
  playerPos: new THREE.Vector3(0, 6, 8),

  claimedCount: 0,
  coupons: [],
  messages: [
    { id: msgId++, author: 'AdVerse', text: 'Welcome to the plaza. WASD to walk.', kind: 'system' },
  ],
  emote: null,
  rentedAd: null,
  rentOpen: false,
  toast: null,
  activeDrop: null,

  pushMessage: (m) =>
    set((s) => ({ messages: [...s.messages, { ...m, id: msgId++ }].slice(-40) })),

  setEmote: (emoji) => set({ emote: { emoji, ts: Date.now() } }),

  setRentOpen: (open) => set({ rentOpen: open }),

  setActiveDrop: (id) => set({ activeDrop: id }),

  claimDrop: (coupon) => {
    const { claimedCount, coupons } = get();
    set({
      claimedCount: claimedCount + 1,
      coupons: [...coupons, coupon],
      activeDrop: null,
      toast: `🎁 Claimed: ${coupon}`,
    });
    setTimeout(() => set((s) => (s.toast?.includes(coupon) ? { toast: null } : {})), 3200);
  },

  setRentedAd: (dataUrl) => set({ rentedAd: dataUrl, toast: '🏙️ Your billboard is live!' }),

  showToast: (text) => {
    set({ toast: text });
    setTimeout(() => set((s) => (s.toast === text ? { toast: null } : {})), 3000);
  },
}));
