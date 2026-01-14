import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { SELECT_AGENT_KEY } from '@shared/constants/storageKey.ts';

type AgentData = {
  adkSessionId?: string;
  sessionId?: string;
  authGroupStatus?: string;
  agentId?: string;
  agentName?: string;
  agentDesc?: string;
  agentInstructionMessage?: string;
  agentFilterName?: string;
  ownerY?: string;
};

type AgentStore = {
  selectedAgent: AgentData | null;
  setAgent: (agent: AgentData | null) => void;
};

export const useAgentStore = create(
  persist<AgentStore>(
    (set) => ({
      selectedAgent: null,
      setAgent: (agent) => set({ selectedAgent: agent }),
    }),
    {
      name: SELECT_AGENT_KEY,
      storage: createJSONStorage(() => localStorage), // sessionStorage -> localStorage로 변경
    },
  ),
);

