import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Search, Trash2 } from 'lucide-react';

import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { PATH } from '@shared/constants/path.ts';
import { useAgentStore } from '@shared/store/agentStore';
import { useChatHistoryStore } from '@shared/store/chatHistoryStore';
import { JsxElement } from '@shared/types/commonTypes.ts';
import { cn } from '@shared/utils/cn.ts';

export const Sidebar = (): JsxElement => {
  const navigate = useNavigate();
  const location = useLocation();
  const { chatRooms, removeChatRoom, getChatRoom, getChatRoomsByAgent, getMessages } = useChatHistoryStore();
  const { setAgent, selectedAgent } = useAgentStore();
  const [searchQuery, setSearchQuery] = useState('');

  const isAgentPage = location.pathname === PATH.agent;
  const stateChatId = location.state?.chatId;

  // Agent 페이지에서는 모든 채팅방, Chat 페이지에서는 선택된 에이전트의 채팅방만 필터링
  const filteredChatRooms = isAgentPage
    ? chatRooms // Agent 페이지: 모든 채팅방
    : selectedAgent?.agentId
      ? getChatRoomsByAgent(selectedAgent.agentId) // Chat 페이지: 선택된 에이전트의 채팅방만
      : [];

  // 현재 채팅방 ID 찾기: location.state 또는 selectedAgent의 sessionId로 찾기
  const currentChatId =
    stateChatId ||
    (selectedAgent?.sessionId
      ? filteredChatRooms.find((room) => room.sessionId === selectedAgent.sessionId)?.id
      : undefined);

  const handleChatRoomClick = (roomId: string) => {
    const room = getChatRoom(roomId);
    if (room) {
      setAgent({
        agentId: room.agentId,
        agentName: room.agentName,
        sessionId: room.sessionId,
        adkSessionId: room.adkSessionId,
      });
      navigate(PATH.chat, { state: { chatId: roomId } });
    }
  };

  const handleDeleteChatRoom = (e: React.MouseEvent, roomId: string) => {
    e.stopPropagation();
    if (confirm('이 채팅방을 삭제하시겠습니까?')) {
      removeChatRoom(roomId);
      if (currentChatId === roomId) {
        navigate(PATH.agent);
      }
    }
  };

  // 검색어로 필터링된 채팅방
  const searchedChatRooms = useMemo(() => {
    if (!searchQuery.trim()) {
      return filteredChatRooms;
    }

    const query = searchQuery.toLowerCase().trim();
    return filteredChatRooms.filter((room) => {
      // 제목이나 미리보기에서 검색
      const titleMatch = room.title.toLowerCase().includes(query);
      const previewMatch = room.preview?.toLowerCase().includes(query);

      // 메시지 내용에서도 검색
      const messages = getMessages(room.id);
      const messageMatch = messages.some((message) => message.text.toLowerCase().includes(query));

      return titleMatch || previewMatch || messageMatch;
    });
  }, [filteredChatRooms, searchQuery, getMessages]);

  // 최근 채팅방 순으로 정렬
  const sortedChatRooms = [...searchedChatRooms].sort(
    (a, b) => new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime(),
  );

  return (
    <aside className='flex h-full w-64 flex-col border-r bg-white'>
      <div className='mt-3 flex-shrink-0 p-4'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
          <input
            type='text'
            placeholder='채팅 검색...'
            value={searchQuery}
            className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:bg-white'
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className='flex-1 overflow-y-auto'>
        {sortedChatRooms.length === 0 ? (
          <div className='p-4 text-center text-sm text-gray-500'>
            {searchQuery.trim() ? (
              <p className='mt-2'>"{searchQuery}"와 일치하는 채팅을 찾을 수 없습니다.</p>
            ) : isAgentPage ? (
              <p>채팅 내역이 없습니다.</p>
            ) : !selectedAgent?.agentId ? (
              <p>에이전트를 선택해주세요.</p>
            ) : (
              <p>채팅 내역이 없습니다.</p>
            )}
          </div>
        ) : (
          <div className='p-3'>
            {sortedChatRooms.map((room) => (
              <div
                key={room.id}
                className={cn(
                  'group relative mb-1 cursor-pointer rounded-lg p-3 transition-colors',
                  currentChatId === room.id ? 'bg-blue-100 text-blue-900' : 'hover:bg-gray-100',
                )}
                onClick={() => handleChatRoomClick(room.id)}
              >
                <div className='flex items-start justify-between gap-2'>
                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-sm font-medium text-gray-900'>{room.title}</p>
                    {room.preview && <p className='mt-1 truncate text-xs text-gray-600'>{room.preview}</p>}
                    <p className='mt-1 text-xs text-gray-400'>
                      {format(new Date(room.lastMessageTime), 'MM월 dd일 HH:mm', { locale: ko })}
                    </p>
                  </div>
                  <button
                    className='opacity-0 transition-opacity group-hover:opacity-100'
                    title='채팅방 삭제'
                    onClick={(e) => handleDeleteChatRoom(e, room.id)}
                  >
                    <Trash2 className='h-4 w-4 text-gray-400 hover:text-red-500' />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
