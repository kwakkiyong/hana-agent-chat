import { Star } from 'lucide-react';

import { JsxElement } from '@shared/types/commonTypes.ts';
import { cn } from '@shared/utils/cn.ts';

export interface AgentCardDataTypes {
  agentId: string;
  agentIcon: Array<{ key: string; name: string; url: string }>;
  agentName: string;
  agentDesc: string;
  agentInstructionMessage: string;
  favoriteYn: string;
}

interface AgentCardItemProps {
  agent: AgentCardDataTypes;
  isAnimating: boolean;
  onAgentClick: (agent: AgentCardDataTypes) => void;
  onFavoriteToggle: (e: React.MouseEvent, agentId: string) => void;
}

export const AgentCardItem = ({
  agent,
  isAnimating,
  onAgentClick,
  onFavoriteToggle,
}: AgentCardItemProps): JsxElement => {
  const icon = agent.agentIcon?.[0];
  const isFavorite = agent.favoriteYn === 'Y';

  return (
    <div
      className='cursor-pointer rounded-lg border border-gray-300 bg-white p-6 shadow-md transition-all hover:border-blue-500 hover:shadow-lg'
      onClick={() => onAgentClick(agent)}
    >
      <div className='flex justify-between'>
        <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100'>
          <img src={icon?.url} alt={icon?.name || agent.agentName} className='h-8 w-8 object-contain' />
        </div>
        <button
          className='relative flex justify-center transition-transform hover:scale-110 active:scale-95'
          onClick={(e) => onFavoriteToggle(e, agent.agentId)}
        >
          <Star
            className={cn(
              'h-5 w-5 transition-colors duration-300',
              isFavorite ? 'fill-yellow-400 text-yellow-400' : 'fill-none text-gray-300 hover:text-yellow-300',
              isAnimating && 'animate-star-shake',
            )}
          />
        </button>
      </div>
      <h3 className='mb-2 text-xl font-semibold'>{agent.agentName}</h3>
      <p className='text-sm text-gray-600'>{agent.agentDesc}</p>
    </div>
  );
};
