import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { ChatScreen } from '@components/chat/ChatScreen.tsx';

import { PATH } from '@shared/constants/path.ts';
import { useAgentStore } from '@shared/store/agentStore.ts';
import { useChatHistoryStore } from '@shared/store/chatHistoryStore.ts';
import { JsxElement } from '@shared/types/commonTypes.ts';

export const Chat = (): JsxElement | null => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedAgent } = useAgentStore();
  const { addChatRoom, getChatRoom } = useChatHistoryStore();
  const [chatRoomId, setChatRoomId] = useState<string | null>(null);
  const chatRoomIdRef = useRef<string | null>(null);

  const createNewChatRoom = useCallback(
    (newChatId: string) => {
      if (!selectedAgent) {
        return;
      }

      addChatRoom({
        id: newChatId,
        title: selectedAgent.agentName || '새 채팅',
        agentId: selectedAgent.agentId || '',
        agentName: selectedAgent.agentName || '',
        sessionId: selectedAgent.sessionId,
        adkSessionId: selectedAgent.adkSessionId,
      });
      navigate(PATH.chat, { state: { chatId: newChatId }, replace: true });
      chatRoomIdRef.current = newChatId;
      // 상태 업데이트를 다음 렌더 사이클로 지연
      setTimeout(() => {
        setChatRoomId(newChatId);
      }, 0);
    },
    [selectedAgent, addChatRoom, navigate],
  );

  useEffect(() => {
    const stateChatId = location.state?.chatId as string | undefined;
    const isNewChat = location.state?.newChat as boolean | undefined;
    const initialMessage = location.state?.initialMessage as string | undefined;

    if (isNewChat && selectedAgent) {
      // 새 채팅방 생성
      const newChatId = `chat-${Date.now()}`;
      createNewChatRoom(newChatId);
      // 초기 메시지가 있으면 state에 저장
      if (initialMessage) {
        navigate(PATH.chat, { state: { chatId: newChatId, initialMessage }, replace: true });
      }
    } else if (stateChatId) {
      // 기존 채팅방 불러오기
      const room = getChatRoom(stateChatId);
      if (room) {
        chatRoomIdRef.current = stateChatId;
        // 상태 업데이트를 다음 렌더 사이클로 지연
        setTimeout(() => {
          setChatRoomId(stateChatId);
        }, 0);
      } else {
        // 채팅방이 없으면 에이전트 페이지로 리다이렉트
        navigate(PATH.agent);
      }
    } else if (selectedAgent && !chatRoomIdRef.current) {
      // 에이전트가 선택되어 있지만 채팅방 ID가 없으면 새 채팅 생성
      const newChatId = `chat-${Date.now()}`;
      createNewChatRoom(newChatId);
    }
  }, [location.state, selectedAgent, createNewChatRoom, getChatRoom, navigate]);

  if (!selectedAgent || !chatRoomId) {
    return null;
  }

  const initialMessage = location.state?.initialMessage as string | undefined;

  return <ChatScreen chatRoomId={chatRoomId} initialMessage={initialMessage} />;
};
