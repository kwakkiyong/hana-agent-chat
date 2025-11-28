import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { FAVORITE_AGENTS_KEY } from '@shared/constants/storageKey.ts';

type FavoriteStore = {
  favoriteAgents: Record<string, string>; // agentId -> favoriteYn ('Y' | 'N')
  toggleFavorite: (agentId: string) => void;
  getFavoriteStatus: (agentId: string) => string;
  setFavoriteStatus: (agentId: string, favoriteYn: string) => void;
};

export const useFavoriteStore = create(
  persist<FavoriteStore>(
    (set, get) => ({
      favoriteAgents: {},
      toggleFavorite: (agentId: string) => {
        set((state) => {
          const currentStatus = state.favoriteAgents[agentId] || 'N';
          const newStatus = currentStatus === 'Y' ? 'N' : 'Y';
          return {
            favoriteAgents: {
              ...state.favoriteAgents,
              [agentId]: newStatus,
            },
          };
        });
      },
      getFavoriteStatus: (agentId: string) => {
        return get().favoriteAgents[agentId] || 'N';
      },
      setFavoriteStatus: (agentId: string, favoriteYn: string) => {
        set((state) => ({
          favoriteAgents: {
            ...state.favoriteAgents,
            [agentId]: favoriteYn,
          },
        }));
      },
    }),
    {
      name: FAVORITE_AGENTS_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

