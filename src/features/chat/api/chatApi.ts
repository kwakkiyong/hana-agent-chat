import type { Message, SelectedFile } from '@entities/messages/types/chat.ts';
import axios from 'axios';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface GetBotResponseParameters {
  userMessage: string;
  files: SelectedFile[];
  userId: string;
  userUuid: string;
  agentId: string;
  agentName: string;
  agentInstructionMessage?: string;
  sessionId?: string;
  adkSessionId?: string;
  conversationHistory?: Message[]; // 채팅 히스토리 추가
}

/**
 * 지연 함수
 */
const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

/**
 * 채팅 히스토리를 OpenAI 형식으로 변환
 * 최근 N개 메시지만 전송하여 토큰 절약
 */
const convertHistoryToOpenAIMessages = (
  history: Message[],
  agentName: string,
  agentInstructionMessage?: string,
  maxMessages = 20,
): ChatMessage[] => {
  // 최근 N개 메시지만 사용 (토큰 제한 고려)
  const recentHistory = history.slice(-maxMessages);

  // 시스템 메시지: agentInstructionMessage가 있으면 사용, 없으면 기본 메시지 사용
  const systemMessage: ChatMessage = {
    role: 'system',
    content: agentInstructionMessage || `당신은 ${agentName}입니다. 사용자의 질문에 친절하고 정확하게 답변해주세요. 이전 대화 내용을 기억하고 맥락에 맞게 답변해주세요.`,
  };

  // 히스토리를 OpenAI 형식으로 변환
  const conversationMessages: ChatMessage[] = recentHistory
    .filter((msg) => msg.sender === 'user' || msg.sender === 'bot') // user와 bot 메시지만 포함
    .map((msg) => ({
      role: msg.sender === 'user' ? ('user' as const) : ('assistant' as const),
      content: msg.text,
    }));

  return [systemMessage, ...conversationMessages];
};

/**
 * OpenAI API를 사용한 채팅 응답 생성
 * 무료 모델: gpt-3.5-turbo 사용
 */
export const getBotResponse = async (parameters: GetBotResponseParameters, retryCount = 0): Promise<string> => {
  const { userMessage, agentName, agentInstructionMessage, sessionId, adkSessionId, conversationHistory = [] } = parameters;
  const maxRetries = 3;
  const retryDelay = 2000; // 2초

  try {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OpenAI API 키가 설정되지 않았습니다. .env 파일에 VITE_OPENAI_API_KEY를 설정해주세요.');
    }

    // 채팅 히스토리를 OpenAI 형식으로 변환
    const historyMessages = convertHistoryToOpenAIMessages(conversationHistory, agentName, agentInstructionMessage);

    // 새 사용자 메시지 추가
    const messages: ChatMessage[] = [...historyMessages, { role: 'user', content: userMessage }];

    // OpenAI API 호출
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
        max_tokens: 1000,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const botResponse = response.data.choices[0]?.message?.content || '응답을 받지 못했습니다.';

    // 기존 형식에 맞춰 반환
    return JSON.stringify([
      {
        result: botResponse,
        messageType: 'bot',
        sessionId: sessionId || `session-${Date.now()}`,
        adkSessionId: adkSessionId || `adk-${Date.now()}`,
      },
    ]);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const responseData = error.response?.data as { error?: { message?: string; type?: string; code?: string } } | undefined;
      
      // 상세한 에러 정보 로깅
      console.error('OpenAI API Error:', {
        status,
        statusText: error.response?.statusText,
        errorMessage: responseData?.error?.message,
        errorType: responseData?.error?.type,
        errorCode: responseData?.error?.code,
        fullResponse: responseData,
      });

      if (status === 401) {
        throw new Error('OpenAI API 키가 유효하지 않습니다. .env 파일의 API 키를 확인해주세요.');
      } else if (status === 429) {
        // Rate limit 에러 처리
        const errorMessage = (responseData?.error?.message || '').toLowerCase();
        const errorType = (responseData?.error?.type || '').toLowerCase();
        const errorCode = (responseData?.error?.code || '').toLowerCase();
        
        const isQuotaExceeded = 
          errorMessage.includes('quota') || 
          errorMessage.includes('billing') || 
          errorMessage.includes('insufficient_quota') ||
          errorCode === 'insufficient_quota';
        
        const isRateLimit = 
          errorMessage.includes('rate limit') || 
          errorMessage.includes('requests per minute') ||
          errorMessage.includes('rate_limit_exceeded') ||
          errorCode === 'rate_limit_exceeded';

        console.log('429 Error Details:', {
          errorMessage,
          errorType,
          errorCode,
          isQuotaExceeded,
          isRateLimit,
          retryCount,
        });

        if (retryCount < maxRetries && isRateLimit && !isQuotaExceeded) {
          // Rate limit인 경우 재시도
          const waitTime = retryDelay * (retryCount + 1);
          console.log(`Rate limit 에러 발생. ${waitTime}ms 후 재시도... (${retryCount + 1}/${maxRetries})`);
          await delay(waitTime);
          return getBotResponse(parameters, retryCount + 1);
        }

        if (isQuotaExceeded) {
          const fullErrorMessage = responseData?.error?.message || '';
          throw new Error(
            '❌ OpenAI API 크레딧이 부족합니다.\n\n' +
            '다음 사항을 확인해주세요:\n\n' +
            '1. OpenAI 대시보드(https://platform.openai.com/account/billing)에서 결제 정보 등록\n' +
            '2. API 키에 충분한 크레딧이 있는지 확인\n' +
            '3. 새로 만든 API 키는 활성화까지 몇 분~몇 시간이 걸릴 수 있습니다\n' +
            '4. 무료 크레딧이 소진되었는지 확인\n\n' +
            `상세 에러: ${fullErrorMessage.split('.')[0]}`,
          );
        }

        // 일반적인 429 에러
        throw new Error(
          `API 요청 한도에 도달했습니다.\n` +
          `에러: ${responseData?.error?.message || 'Unknown error'}\n` +
          `잠시 후 다시 시도해주세요. (새로 만든 API 키는 활성화까지 몇 분이 걸릴 수 있습니다.)`,
        );
      } else if (status === 500 || status === 502 || status === 503 || status === 504) {
        // 서버 에러인 경우 재시도
        if (retryCount < maxRetries) {
          const waitTime = retryDelay * (retryCount + 1);
          console.log(`서버 에러 발생. ${waitTime}ms 후 재시도... (${retryCount + 1}/${maxRetries})`);
          await delay(waitTime);
          return getBotResponse(parameters, retryCount + 1);
        }
        throw new Error('OpenAI 서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.');
      } else if (status) {
        // 기타 HTTP 에러
        throw new Error(
          `OpenAI API 오류 발생 (${status}): ${responseData?.error?.message || error.message}`,
        );
      }
    }

    // 네트워크 에러 등 기타 에러
    console.error('Unexpected error:', error);
    throw error;
  }
};

