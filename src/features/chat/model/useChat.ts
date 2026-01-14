import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';

import { getBotResponse } from '@features/chat/api/chatApi.ts';

import type { Message, SelectedFile } from '@entities/messages/types/chat';

import { useAgentStore } from '@shared/store/agentStore';
import { useChatHistoryStore } from '@shared/store/chatHistoryStore';

interface UseChatStoreReturnType {
  messages: Message[];
  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;
  setMessages: Dispatch<SetStateAction<Message[]>>;
  isLoading: boolean;
  selectedFiles: SelectedFile[];
  setSelectedFiles: Dispatch<SetStateAction<SelectedFile[]>>;
  handleSendMessage: (messageText?: string, messageFiles?: SelectedFile[]) => Promise<void>;
  handleStopResponse: () => void;
  resetChat: () => void;
}

export const useChat = (
  messagesEndRef: React.RefObject<HTMLDivElement | null>,
  chatRoomId?: string,
): UseChatStoreReturnType => {
  const abortControllerRef = useRef<AbortController | null>(null);
  const { selectedAgent, setAgent } = useAgentStore();
  const { saveMessages, getMessages, updateChatRoom, getChatRoom } = useChatHistoryStore();

  // 채팅방에서 메시지 불러오기 (초기값만 사용)
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const isSendingRef = useRef(false); // 중복 전송 방지
  const lastSentMessageRef = useRef<{ text: string; timestamp: number } | null>(null); // 마지막 전송된 메시지 추적
  const isInitialLoadRef = useRef(true); // 초기 로드 여부 추적

  const addMessage = useCallback(
    (message: Message) => {
      setMessages((prev) => {
        const newMessages = [...prev, message];
        // 첫 번째 사용자 메시지로 채팅방 제목 업데이트 (렌더링 외부에서 처리)
        if (chatRoomId && message.sender === 'user' && prev.length === 0) {
          setTimeout(() => {
            const room = getChatRoom(chatRoomId);
            if (room && room.title === selectedAgent?.agentName) {
              const title = message.text.slice(0, 30) || '새 채팅';
              updateChatRoom(chatRoomId, { title });
            }
          }, 0);
        }
        return newMessages;
      });
    },
    [chatRoomId, getChatRoom, updateChatRoom, selectedAgent?.agentName],
  );

  // 메시지가 변경될 때마다 저장 (렌더링 후 처리)
  useEffect(() => {
    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      return; // 초기 로드 시에는 저장하지 않음
    }

    if (chatRoomId && messages.length > 0) {
      // 즉시 저장 (Zustand persist가 자동으로 localStorage에 저장)
      saveMessages(chatRoomId, messages);
    }
  }, [messages, chatRoomId, saveMessages]);

  const resetInputs = useCallback(() => {
    setInputValue('');
    setSelectedFiles([]);
  }, []);

  const fetchAndProcessBotResponse = useCallback(
    async (
      userMessageText: string,
      files: SelectedFile[],
      agentId: string,
      agentName: string,
      sessionId?: string,
      adkSessionId?: string,
      conversationHistory?: Message[],
    ) => {
      const abortController = new AbortController();
      abortControllerRef.current = abortController;
      setIsLoading(true);
      
      try {
        const botResponse = await getBotResponse({
          userMessage: userMessageText,
          files,
          userId: 'user-001',
          userUuid: 'user-uuid-001',
          agentId,
          agentName,
          agentInstructionMessage: selectedAgent?.agentInstructionMessage,
          sessionId,
          adkSessionId,
          conversationHistory, // 히스토리 전달
        });

        if (abortController.signal.aborted) {
          return;
        }

        const botResponseList = JSON.parse(botResponse);

        if (!selectedAgent?.sessionId || !selectedAgent?.adkSessionId) {
          setAgent({
            sessionId: botResponseList[0]?.sessionId,
            adkSessionId: botResponseList[0]?.adkSessionId,
            agentId: selectedAgent?.agentId,
            agentName: selectedAgent?.agentName,
            agentDesc: selectedAgent?.agentDesc,
            agentInstructionMessage: selectedAgent?.agentInstructionMessage,
            authGroupStatus: selectedAgent?.authGroupStatus,
            ownerY: selectedAgent?.ownerY,
          });
        }

        addMessage({
          id: Date.now().toString(),
          text: botResponseList[0]?.result as string,
          sender: 'bot',
          timestamp: new Date(),
        });
      } catch (error) {
        console.error('응답 봇 에러 발생', error);
        addMessage({
          id: Date.now().toString(),
          text: '죄송합니다. 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
          sender: 'bot',
          timestamp: new Date(),
        });
      } finally {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
          abortControllerRef.current = null;
        }
      }
    },
    [selectedAgent, addMessage, setAgent],
  );

  const resetChat = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
    setInputValue('');
    setSelectedFiles([]);
    const initialMessage: Message = {
      id: 'initial',
      text: `안녕하세요, 저는 ${selectedAgent?.agentName || 'AI'} Agent 입니다. 무엇을 도와드릴까요?`,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages([initialMessage]);
    // 새 채팅방이면 초기 메시지 저장
    if (chatRoomId) {
      const existingMessages = getMessages(chatRoomId);
      if (existingMessages.length === 0) {
        saveMessages(chatRoomId, [initialMessage]);
      }
    }
  }, [selectedAgent?.agentName, chatRoomId, getMessages, saveMessages]);

  useEffect(() => {
    if (selectedAgent && chatRoomId) {
      // 채팅방이 변경되면 저장된 메시지 불러오기
      const saved = getMessages(chatRoomId);
      if (saved.length > 0) {
        isInitialLoadRef.current = true; // 초기 로드 플래그 설정
        setMessages(saved);
      } else {
        isInitialLoadRef.current = true; // 초기 로드 플래그 설정
        resetChat();
      }
    } else if (selectedAgent) {
      isInitialLoadRef.current = true; // 초기 로드 플래그 설정
      resetChat();
    }
  }, [selectedAgent?.agentId, chatRoomId, getMessages, resetChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback(
    async (messageText?: string, messageFiles?: SelectedFile[]) => {
      // 중복 전송 방지
      if (isLoading || isSendingRef.current) {
        return;
      }

      // inputValue를 먼저 저장 (resetInputs 호출 전에)
      const currentInput = typeof messageText === 'string' ? messageText : inputValue;
      const currentFiles = messageFiles && messageFiles.length > 0 ? messageFiles : selectedFiles;

      if (currentInput.trim() === '' && (!currentFiles || currentFiles.length < 1)) {
        return;
      }

      // 동일한 메시지가 짧은 시간 내에 중복 전송되는지 확인 (500ms 이내)
      const now = Date.now();
      if (
        lastSentMessageRef.current &&
        lastSentMessageRef.current.text === currentInput.trim() &&
        now - lastSentMessageRef.current.timestamp < 500
      ) {
        return; // 중복 메시지 무시
      }

      // 전송 시작 플래그 설정 (가장 먼저)
      isSendingRef.current = true;

      // 마지막 전송된 메시지 기록
      lastSentMessageRef.current = {
        text: currentInput.trim(),
        timestamp: now,
      };

      // 입력값 즉시 초기화 (중복 호출 방지)
      resetInputs();

      // 고유한 메시지 ID 생성 (타임스탬프 + 랜덤)
      const messageId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

      const userMessage: Message = {
        id: messageId,
        text: currentInput,
        sender: 'user',
        timestamp: new Date(),
        files: currentFiles.length > 0 ? currentFiles : undefined,
      };
      
      // 현재 히스토리 저장 (새 메시지 추가 전)
      const currentHistory = messages;
      
      addMessage(userMessage);

      try {
        await fetchAndProcessBotResponse(
          currentInput,
          currentFiles,
          selectedAgent?.agentId as string,
          selectedAgent?.agentName as string,
          selectedAgent?.sessionId as string,
          selectedAgent?.adkSessionId as string,
          currentHistory, // 히스토리 전달
        );
      } finally {
        // 전송 완료 후 플래그 해제
        isSendingRef.current = false;
      }
    },
    [inputValue, selectedFiles, addMessage, selectedAgent, isLoading, resetInputs, fetchAndProcessBotResponse],
  );

  const handleStopResponse = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
      isSendingRef.current = false; // 전송 플래그도 해제
    }
  }, []);

  return {
    messages,
    inputValue,
    setInputValue,
    setMessages,
    isLoading,
    selectedFiles,
    setSelectedFiles,
    handleSendMessage,
    handleStopResponse,
    resetChat,
  };
};

