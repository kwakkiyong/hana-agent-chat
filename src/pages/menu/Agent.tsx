import {useEffect, useMemo, useState} from 'react';
import {useNavigate} from 'react-router-dom';

import {ChatInput} from '@components/chat/ChatInput.tsx';
import {type AgentCardDataTypes, AgentCardItem} from '@components/ui/AgentCardItem.tsx';

import {MOCK_AGENTS} from '@shared/data/mockAgents.ts';
import {useAgentStore} from '@shared/store/agentStore.ts';
import {useFavoriteStore} from '@shared/store/favoriteStore.ts';
import {JsxElement} from '@shared/types/commonTypes.ts';
import {cn} from '@shared/utils/cn.ts';

type FilterType = 'all' | 'favorite';

export const Agent = (): JsxElement => {
    const navigate = useNavigate();
    const {setAgent} = useAgentStore();
    const {favoriteAgents, toggleFavorite, getFavoriteStatus} = useFavoriteStore();
    const [inputValue, setInputValue] = useState('');
    const [agents, setAgents] = useState<AgentCardDataTypes[]>(MOCK_AGENTS);
    const [filter, setFilter] = useState<FilterType>('all');
    const [animatingStarId, setAnimatingStarId] = useState<string | null>(null);

    // 기본 에이전트 (첫 번째 에이전트)
    const defaultAgent = agents[0];

    const handleAgentClick = (agent: AgentCardDataTypes) => {
        setAgent({
            agentId: agent.agentId,
            agentName: agent.agentName,
            agentDesc: agent.agentDesc,
            agentInstructionMessage: agent.agentInstructionMessage,
        });
        navigate('/chat', {state: {newChat: true}});
    };

    const handleDefaultChatSend = () => {
        if (!inputValue.trim()) {
            return;
        }

        const messageText = inputValue.trim();

        // 기본 에이전트 선택
        setAgent({
            agentId: defaultAgent.agentId,
            agentName: defaultAgent.agentName,
            agentDesc: defaultAgent.agentDesc,
            agentInstructionMessage: defaultAgent.agentInstructionMessage,
        });

        // 채팅 화면으로 이동 (초기 메시지 전달)
        navigate('/chat', {state: {newChat: true, initialMessage: messageText}});
    };

    const handleFavoriteToggle = (e: React.MouseEvent, agentId: string) => {
        e.stopPropagation(); // 카드 클릭 이벤트 방지

        // 즐겨찾기 상태 토글 (localStorage에 저장됨)
        toggleFavorite(agentId);
        const newFavoriteStatus = getFavoriteStatus(agentId);

        // UI 업데이트
        setAgents((prev) =>
            prev.map((agent) => (agent.agentId === agentId ? {...agent, favoriteYn: newFavoriteStatus} : agent)),
        );

        // 애니메이션 트리거
        setAnimatingStarId(agentId);
        setTimeout(() => {
            setAnimatingStarId(null);
        }, 400);
    };

    // 필터링된 에이전트 목록
    const filteredAgents = useMemo(() => {
        if (filter === 'favorite') {
            return agents.filter((agent) => agent.favoriteYn === 'Y');
        }
        return agents;
    }, [agents, filter]);

    // 저장된 즐겨찾기 상태를 에이전트에 적용
    useEffect(() => {
        setAgents((prev) =>
            prev.map((agent) => ({
                ...agent,
                favoriteYn: getFavoriteStatus(agent.agentId),
            })),
        );
    }, [favoriteAgents, getFavoriteStatus]);

    return (
        <div className='container mx-auto p-8'>
            <div className='mb-12 mt-12 flex flex-col items-center justify-center'>
                <h1 className='mb-4 text-center text-3xl font-bold'>
                    나만의 <span className='text-blue-600'>HaNa </span>뿐인 에이전트와 대화를 시작해보세요
                </h1>
                <p className='mb-8 text-center text-gray-600'>
                    질문을 입력하면 기본 에이전트가 답변해드립니다. 특정 에이전트를 선택하여 더 전문적인 도움을 받을 수도
                    있습니다.
                </p>
                <div className='w-full max-w-3xl'>
                    <ChatInput
                        inputValue={inputValue}
                        isLoading={false}
                        selectedFiles={[]}
                        onInputChange={setInputValue}
                        onSendMessage={handleDefaultChatSend}
                        onStopResponse={() => {
                            /* 기본 채팅에서는 사용하지 않음 */
                        }}
                    />
                </div>
            </div>
            <div className='mb-3 flex gap-2 text-gray-600'>
                <button
                    className={cn(
                        'rounded-md border border-gray-200 bg-white px-3 py-1 shadow-sm transition-colors',
                        filter === 'all' ? 'border-blue-300 bg-blue-100 text-blue-700' : 'hover:bg-gray-50',
                    )}
                    onClick={() => setFilter('all')}
                >
                    전체
                </button>
                <button
                    className={cn(
                        'rounded-md border border-gray-200 bg-white px-3 py-1 shadow-sm transition-colors',
                        filter === 'favorite' ? 'border-blue-300 bg-blue-100 text-blue-700' : 'hover:bg-gray-50',
                    )}
                    onClick={() => setFilter('favorite')}
                >
                    즐겨찾기
                </button>
            </div>
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {filteredAgents.map((agent) => (
                    <AgentCardItem
                        key={agent.agentId}
                        agent={agent}
                        isAnimating={animatingStarId === agent.agentId}
                        onAgentClick={handleAgentClick}
                        onFavoriteToggle={handleFavoriteToggle}
                    />
                ))}
            </div>
        </div>
    );
};
