import { create } from 'zustand';
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';

import { CHAT_HISTORY_KEY } from '@shared/constants/storageKey.ts';
import type { Message } from '@entities/messages/types/chat';

// Date와 File 객체를 처리하는 커스텀 storage
const customStorage: StateStorage = {
  getItem: (name: string): string | null => {
    // Zustand persist는 문자열을 기대하므로 원본 문자열 반환
    return localStorage.getItem(name);
  },
  setItem: (name: string, value: string): void => {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      console.error('Error saving chat history to localStorage:', error);
      // localStorage 용량 초과 시 오래된 데이터 삭제 시도
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.warn('localStorage 용량 초과. 오래된 채팅 이력을 삭제합니다.');
        // 가장 오래된 채팅방부터 삭제
        try {
          const parsed = JSON.parse(value);
          if (parsed.state?.chatRooms && parsed.state.chatRooms.length > 10) {
            const sortedRooms = [...parsed.state.chatRooms].sort(
              (a, b) => new Date(a.lastMessageTime).getTime() - new Date(b.lastMessageTime).getTime(),
            );
            const roomsToKeep = sortedRooms.slice(-10);
            const roomsToRemove = sortedRooms.slice(0, sortedRooms.length - 10);
            
            // 오래된 채팅방의 메시지 삭제
            roomsToRemove.forEach((room: any) => {
              delete parsed.state.chatMessages[room.id];
            });
            
            parsed.state.chatRooms = roomsToKeep;
            localStorage.setItem(name, JSON.stringify(parsed));
          }
        } catch {
          // 복구 실패 시 그냥 넘어감
        }
      }
    }
  },
  removeItem: (name: string): void => {
    localStorage.removeItem(name);
  },
};

export interface ChatRoom {
  id: string;
  title: string;
  agentId: string;
  agentName: string;
  sessionId?: string;
  adkSessionId?: string;
  lastMessageTime: Date;
  preview?: string; // 마지막 메시지 미리보기
}

type ChatHistoryStore = {
  chatRooms: ChatRoom[];
  chatMessages: Record<string, Message[]>; // chatRoomId -> messages
  addChatRoom: (room: Omit<ChatRoom, 'lastMessageTime'>) => void;
  updateChatRoom: (id: string, updates: Partial<ChatRoom>) => void;
  removeChatRoom: (id: string) => void;
  getChatRoom: (id: string) => ChatRoom | undefined;
  getChatRoomsByAgent: (agentId: string) => ChatRoom[];
  saveMessages: (chatRoomId: string, messages: Message[]) => void;
  getMessages: (chatRoomId: string) => Message[];
};

// Date 변환 헬퍼 함수 (상태 데이터만 변환)
const convertDatesInState = (state: any): Partial<ChatHistoryStore> => {
  if (!state) return { chatRooms: [], chatMessages: {} };

  // chatRooms의 Date 변환
  const chatRooms = state.chatRooms
    ? state.chatRooms.map((room: any) => ({
        ...room,
        lastMessageTime: room.lastMessageTime ? new Date(room.lastMessageTime) : new Date(),
      }))
    : [];

  // chatMessages의 Date 변환
  const chatMessages: Record<string, Message[]> = {};
  if (state.chatMessages) {
    Object.keys(state.chatMessages).forEach((key) => {
      chatMessages[key] = state.chatMessages[key].map((msg: any) => ({
        ...msg,
        timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
        // File 객체는 복원할 수 없으므로 제거
        files: msg.files?.map((f: any) => ({
          ...f,
          file: undefined,
        })),
      }));
    });
  }

  return {
    chatRooms,
    chatMessages,
  };
};

export const useChatHistoryStore = create(
  persist<ChatHistoryStore>(
    (set, get) => ({
      chatRooms: [],
      chatMessages: {},
      addChatRoom: (room) => {
        const newRoom: ChatRoom = {
          ...room,
          lastMessageTime: new Date(),
        };
        set((state) => ({
          chatRooms: [newRoom, ...state.chatRooms].slice(0, 50), // 최대 50개만 유지
        }));
      },
      updateChatRoom: (id, updates) => {
        set((state) => ({
          chatRooms: state.chatRooms.map((room) =>
            room.id === id
              ? { ...room, ...updates, lastMessageTime: new Date() }
              : room
          ),
        }));
      },
      removeChatRoom: (id) => {
        set((state) => {
          const { [id]: removed, ...restMessages } = state.chatMessages;
          return {
            chatRooms: state.chatRooms.filter((room) => room.id !== id),
            chatMessages: restMessages,
          };
        });
      },
      getChatRoom: (id) => {
        return get().chatRooms.find((room) => room.id === id);
      },
      getChatRoomsByAgent: (agentId) => {
        return get().chatRooms.filter((room) => room.agentId === agentId);
      },
      saveMessages: (chatRoomId, messages) => {
        // Zustand persist가 자동으로 localStorage에 저장함
        set((state) => {
          const newState = {
            chatMessages: {
              ...state.chatMessages,
              [chatRoomId]: messages,
            },
          };
          // 마지막 메시지로 미리보기 업데이트
          const lastMessage = messages[messages.length - 1];
          if (lastMessage) {
            const preview = lastMessage.text.slice(0, 50);
            // updateChatRoom을 별도로 호출하지 않고 여기서 직접 업데이트
            const updatedRooms = state.chatRooms.map((room) =>
              room.id === chatRoomId ? { ...room, preview, lastMessageTime: new Date() } : room,
            );
            return {
              ...newState,
              chatRooms: updatedRooms,
            };
          }
          return newState;
        });
      },
      getMessages: (chatRoomId) => {
        return get().chatMessages[chatRoomId] || [];
      },
    }),
    {
      name: CHAT_HISTORY_KEY,
      storage: customStorage, // 커스텀 storage 사용 (Date 객체 처리)
      merge: (persistedState: any, currentState: ChatHistoryStore) => {
        // 복원된 상태의 Date 변환
        if (!persistedState) {
          return currentState;
        }
        const converted = convertDatesInState(persistedState);
        return {
          ...currentState,
          ...converted,
        };
      },
    },
  ),
);

