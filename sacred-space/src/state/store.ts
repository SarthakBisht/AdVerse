import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FaithId } from '@/theme';
import { getFaithById } from '@/data/faiths';

export interface ShrineConfig {
  elementIds: string[];
}

export interface Settings {
  ambientAudio: boolean;
  reminders: boolean;
  denomination?: string;
}

interface StoreState {
  faith: FaithId | null;
  shrineConfig: Partial<Record<FaithId, ShrineConfig>>;
  settings: Settings;
  hasHydrated: boolean;
}

interface StoreActions {
  selectFaith: (id: FaithId) => void;
  addElement: (faithId: FaithId, elementId: string) => void;
  removeElement: (faithId: FaithId, elementId: string) => void;
  reorderElements: (faithId: FaithId, elementIds: string[]) => void;
  resetShrine: (faithId: FaithId) => void;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  setHasHydrated: (v: boolean) => void;
}

type Store = StoreState & StoreActions;

function defaultShrineConfig(faithId: FaithId): ShrineConfig {
  const faith = getFaithById(faithId);
  return { elementIds: [...faith.defaultElementIds] };
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      faith: null,
      shrineConfig: {},
      settings: { ambientAudio: false, reminders: false },
      hasHydrated: false,

      selectFaith: (id) =>
        set((s) => ({
          faith: id,
          shrineConfig: s.shrineConfig[id]
            ? s.shrineConfig
            : { ...s.shrineConfig, [id]: defaultShrineConfig(id) },
        })),

      addElement: (faithId, elementId) =>
        set((s) => {
          const current = s.shrineConfig[faithId] ?? defaultShrineConfig(faithId);
          if (current.elementIds.includes(elementId)) return s;
          return {
            shrineConfig: {
              ...s.shrineConfig,
              [faithId]: { elementIds: [...current.elementIds, elementId] },
            },
          };
        }),

      removeElement: (faithId, elementId) =>
        set((s) => {
          const current = s.shrineConfig[faithId] ?? defaultShrineConfig(faithId);
          return {
            shrineConfig: {
              ...s.shrineConfig,
              [faithId]: { elementIds: current.elementIds.filter((id) => id !== elementId) },
            },
          };
        }),

      reorderElements: (faithId, elementIds) =>
        set((s) => ({
          shrineConfig: { ...s.shrineConfig, [faithId]: { elementIds } },
        })),

      resetShrine: (faithId) =>
        set((s) => ({
          shrineConfig: { ...s.shrineConfig, [faithId]: defaultShrineConfig(faithId) },
        })),

      setSetting: (key, value) =>
        set((s) => ({ settings: { ...s.settings, [key]: value } })),

      setHasHydrated: (v) => set({ hasHydrated: v }),
    }),
    {
      name: 'sacred-space-store',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
