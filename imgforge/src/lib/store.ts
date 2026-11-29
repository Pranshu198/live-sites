import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { EngineId, Ratio } from './providers';

export interface Variant {
  id: string;
  engine: EngineId;
  seed: number;
  status: 'queued' | 'running' | 'done' | 'error';
  stage?: string;
  url?: string;
  editUrl?: string;
  ms?: number;
  error?: string;
  favorite?: boolean;
  /** true when a backup engine produced this because the chosen one was down */
  fallback?: boolean;
}

export interface Batch {
  id: string;
  prompt: string;
  negative: string;
  style: string;
  ratio: Ratio;
  createdAt: number;
  variants: Variant[];
}

interface Settings {
  reduceMotion: boolean;
  hapticish: boolean;
}

interface State {
  batches: Batch[];
  settings: Settings;
  addBatch: (b: Batch) => void;
  patchVariant: (batchId: string, vid: string, p: Partial<Variant>) => void;
  removeBatch: (id: string) => void;
  clearAll: () => void;
  setSettings: (s: Partial<Settings>) => void;
}

export const useStore = create<State>()(
  persist(
    (set) => ({
      batches: [],
      settings: { reduceMotion: false, hapticish: true },
      addBatch: (b) => set((s) => ({ batches: [b, ...s.batches].slice(0, 30) })),
      patchVariant: (batchId, vid, p) =>
        set((s) => ({
          batches: s.batches.map((b) =>
            b.id !== batchId
              ? b
              : { ...b, variants: b.variants.map((v) => (v.id === vid ? { ...v, ...p } : v)) },
          ),
        })),
      removeBatch: (id) => set((s) => ({ batches: s.batches.filter((x) => x.id !== id) })),
      clearAll: () => set({ batches: [] }),
      setSettings: (p) => set((s) => ({ settings: { ...s.settings, ...p } })),
    }),
    {
      name: 'imgforge-v2',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        settings: s.settings,
        batches: s.batches.map((b) => ({
          ...b,
          variants: b.variants.map((v) => ({
            ...v,
            status: v.status === 'done' ? ('done' as const) : ('error' as const),
            error: v.status === 'done' ? undefined : 'Interrupted',
          })),
        })),
      }),
    },
  ),
);
