/**
 * 하드코딩된 에이전트 데이터
 */
import { AgentCardDataTypes } from '@components/ui/AgentCardItem';

export const MOCK_AGENTS: AgentCardDataTypes[] = [
  {
    agentId: 'agent-001',
    agentIcon: [{ key: 'assistant', name: 'assistant', url: '/src/shared/images/agent/default.svg' }],
    agentName: '일반 어시스턴트',
    agentDesc: '일반적인 질문에 답변해주는 어시스턴트입니다.',
    agentInstructionMessage: '당신은 친절하고 도움이 되는 AI 어시스턴트입니다. 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
  {
    agentId: 'agent-002',
    agentIcon: [{ key: 'coding', name: 'coding', url: '/src/shared/images/agent/edit.svg' }],
    agentName: '코딩 도우미',
    agentDesc: '프로그래밍 관련 질문에 답변해주는 코딩 어시스턴트입니다.',
    agentInstructionMessage:
      '당신은 전문 프로그래머입니다. 코드 작성, 디버깅, 설명을 도와드립니다. 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
  {
    agentId: 'agent-003',
    agentIcon: [{ key: 'writer', name: 'writer', url: '/src/shared/images/agent/file.svg' }],
    agentName: '작문 도우미',
    agentDesc: '글쓰기를 도와주는 어시스턴트입니다.',
    agentInstructionMessage:
      '당신은 전문 작가입니다. 글쓰기, 편집, 교정을 도와드립니다. 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
  {
    agentId: 'agent-004',
    agentIcon: [{ key: 'translator', name: 'translator', url: '/src/shared/images/agent/report.svg' }],
    agentName: '한국어 번역 도우미',
    agentDesc: '모든 언어를 한국어 번역을 도와주는 어시스턴트입니다.',
    agentInstructionMessage:
      '당신은 전문 번역가입니다. 정확하고 자연스러운 번역을 제공합니다. 무조건 내가 말하는 문장이나 단어를 한국어로 번역해주고, 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
  {
    agentId: 'agent-005',
    agentIcon: [{ key: 'chart', name: 'chart', url: '/src/shared/images/agent/chart.svg' }],
    agentName: '차트 변환 도우미',
    agentDesc: '데이터를 토대로 차트로 변환을 도와주는 어시스턴트입니다.',
    agentInstructionMessage:
      '당신은 데이터를 토대로 차트로 변환을 도와주는 어시스턴트입니다. 정확하고 자연스러운 차트를 제공합니다. 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
  {
    agentId: 'agent-006',
    agentIcon: [{ key: 'news', name: 'news', url: '/src/shared/images/agent/news.svg' }],
    agentName: '뉴스 도우미',
    agentDesc: '실시간 뉴스를 보여주는 어시스턴트입니다.',
    agentInstructionMessage:
      '당신은 실시간 뉴스를 보여주는 전문가입니다. 정확한 최신뉴스를 정리하여 제공합니다. 마크다운 형식으로 답변을 해줍니다.',
    favoriteYn: 'N',
  },
];
