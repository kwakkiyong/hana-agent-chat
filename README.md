# AgentBuilder Simple

AI 에이전트와 대화할 수 있는 간소화된 채팅 애플리케이션입니다. OpenAI API를 활용하여 다양한 AI 에이전트와 실시간 대화를 제공합니다.

## 주요 기능

### 🤖 에이전트 관리
- **에이전트 목록**: 다양한 AI 에이전트를 카드 형태로 표시
- **즐겨찾기**: 자주 사용하는 에이전트를 즐겨찾기로 등록/해제
- **필터링**: 전체/즐겨찾기 필터로 에이전트 검색
- **기본 에이전트 채팅**: Agent 화면에서 바로 기본 에이전트와 대화 시작

### 💬 채팅 기능
- **실시간 채팅**: OpenAI GPT-3.5-turbo를 활용한 AI 대화
- **채팅 히스토리**: 이전 대화 내용을 기억하고 맥락에 맞게 답변
- **마크다운 렌더링**: AI 응답을 마크다운 형식으로 표시 (코드 블록, 링크, 리스트 등)
- **채팅방 관리**: 여러 에이전트와의 대화를 별도 채팅방으로 관리
- **채팅 검색**: 사이드바에서 채팅 제목, 미리보기, 메시지 내용으로 검색

### 📱 사용자 인터페이스
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **사이드바**: 채팅 이력 목록 및 검색 기능
- **헤더 네비게이션**: 에이전트/채팅 화면 간 이동
- **로컬 스토리지**: 채팅 이력, 즐겨찾기, 선택한 에이전트 정보 영구 저장

## 기술 스택

### 핵심 기술
- **React 19**: 최신 React 버전 사용
- **TypeScript**: 타입 안정성 보장
- **Vite**: 빠른 개발 서버 및 빌드 도구
- **React Router v7**: 클라이언트 사이드 라우팅

### 상태 관리
- **Zustand**: 경량 상태 관리 라이브러리
- **localStorage**: 영구 데이터 저장

### 스타일링
- **Tailwind CSS**: 유틸리티 퍼스트 CSS 프레임워크
- **Lucide React**: 아이콘 라이브러리

### AI 통합
- **OpenAI API**: GPT-3.5-turbo 모델 사용
- **Axios**: HTTP 클라이언트

### 기타 라이브러리
- **React Markdown**: 마크다운 렌더링
- **date-fns**: 날짜 포맷팅
- **React Query**: 서버 상태 관리 (준비됨)

## 프로젝트 구조

이 프로젝트는 **Feature-Sliced Design (FSD)** 아키텍처를 따릅니다.

```
src/
├── app/                    # 애플리케이션 설정
│   ├── router/            # 라우터 설정
│   └── styles/            # 전역 스타일
│
├── pages/                  # 페이지 컴포넌트
│   ├── default/           # 기본 페이지
│   └── menu/              # 메뉴 페이지 (Agent, Chat)
│
├── components/             # 재사용 가능한 컴포넌트
│   ├── chat/              # 채팅 관련 컴포넌트
│   │   ├── ChatInput.tsx  # 채팅 입력창
│   │   ├── ChatScreen.tsx # 채팅 화면
│   │   └── MessageList.tsx # 메시지 목록
│   ├── layout/            # 레이아웃 컴포넌트
│   │   ├── Header.tsx     # 헤더
│   │   ├── Layout.tsx     # 메인 레이아웃
│   │   └── Sidebar.tsx    # 사이드바
│   └── ui/                # UI 컴포넌트
│       └── AgentCardItem.tsx # 에이전트 카드
│
├── features/               # 기능별 모듈
│   └── chat/              # 채팅 기능
│       ├── api/           # API 호출
│       │   └── chatApi.ts  # OpenAI API 통신
│       └── model/          # 비즈니스 로직
│           └── useChat.ts # 채팅 훅
│
├── entities/               # 엔티티 타입 정의
│   └── messages/          # 메시지 엔티티
│       └── types/
│           └── chat.ts    # 메시지 타입
│
└── shared/                 # 공유 리소스
    ├── constants/         # 상수
    │   ├── path.ts        # 라우트 경로
    │   └── storageKey.ts  # 스토리지 키
    ├── data/              # 하드코딩된 데이터
    │   └── mockAgents.ts  # 에이전트 목록
    ├── store/             # 상태 관리 스토어
    │   ├── agentStore.ts  # 에이전트 상태
    │   ├── chatHistoryStore.ts # 채팅 이력 상태
    │   └── favoriteStore.ts # 즐겨찾기 상태
    ├── types/             # 공통 타입
    ├── utils/             # 유틸리티 함수
    └── images/            # 이미지 리소스
```

## 시작하기

### 1. 의존성 설치

```bash
pnpm install
# 또는
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 OpenAI API 키를 설정하세요:

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

**중요**: 
- `VITE_` 접두사가 필수입니다 (Vite에서 클라이언트 측 환경 변수는 `VITE_`로 시작해야 함)
- OpenAI API 키는 [OpenAI Platform](https://platform.openai.com/api-keys)에서 발급받을 수 있습니다
- 결제 정보 등록 및 충분한 크레딧이 필요합니다

### 3. 개발 서버 실행

```bash
pnpm dev
# 또는
npm run dev
```

개발 서버가 실행되면 브라우저에서 `http://localhost:5173`으로 접속할 수 있습니다.

### 4. 빌드

```bash
pnpm build
# 또는
npm run build
```

빌드된 파일은 `dist/` 디렉토리에 생성됩니다.

### 5. 빌드 미리보기

```bash
pnpm preview
# 또는
npm run preview
```

## 개발 스크립트

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 린트 검사
pnpm lint

# 린트 자동 수정
pnpm lint:fix

# 코드 포맷팅
pnpm format

# 코드 포맷팅 검사
pnpm format:check

# 빌드 미리보기
pnpm preview
```

## 주요 기능 상세

### 채팅 히스토리 기억
- AI는 최근 20개의 대화 내용을 기억하여 맥락에 맞는 답변을 제공합니다
- 채팅방별로 대화 이력이 독립적으로 관리됩니다

### 로컬 스토리지 저장
- **채팅 이력**: 모든 채팅방과 메시지가 localStorage에 저장됩니다
- **즐겨찾기**: 에이전트 즐겨찾기 상태가 저장됩니다
- **선택한 에이전트**: 마지막으로 선택한 에이전트 정보가 저장됩니다
- 브라우저를 닫아도 데이터가 유지됩니다

### 마크다운 지원
AI 응답은 다음 마크다운 요소를 지원합니다:
- 제목 (H1, H2, H3)
- 리스트 (순서 있는/없는)
- 코드 블록 및 인라인 코드
- 링크
- 강조 (굵게, 기울임)
- 인용문
- 테이블

### 에러 처리
- API 키 유효성 검사
- Rate limit 자동 재시도 (최대 3회)
- Quota 초과 시 명확한 에러 메시지
- 네트워크 에러 처리

## 코드 품질

### ESLint
- React, TypeScript, FSD 아키텍처 규칙 적용
- `eslint-plugin-boundaries`로 레이어 간 import 규칙 강제
- `eslint-plugin-unicorn`으로 코드 품질 향상

### Prettier
- 일관된 코드 포맷팅
- Import 자동 정렬
- Tailwind CSS 클래스 정렬

## 아키텍처

### Feature-Sliced Design (FSD)
프로젝트는 FSD 아키텍처를 따릅니다:

- **app**: 애플리케이션 초기화 및 설정
- **pages**: 라우트별 페이지 컴포넌트
- **components**: 재사용 가능한 UI 컴포넌트
- **features**: 비즈니스 기능 모듈
- **entities**: 비즈니스 엔티티
- **shared**: 공유 유틸리티, 상수, 타입

### Import 규칙
- 절대 경로 사용 (`@app`, `@pages`, `@components` 등)
- 상위 레이어는 하위 레이어만 import 가능
- 같은 레이어 간 import 허용

## 라이선스

이 프로젝트는 private 프로젝트입니다.

## 문제 해결

### API 429 에러 (Too Many Requests)
- OpenAI API 사용량이 초과되었을 수 있습니다
- 결제 정보를 확인하고 크레딧을 충전하세요
- 새로 만든 API 키는 활성화까지 몇 분~몇 시간이 걸릴 수 있습니다

### 채팅 이력이 사라지는 경우
- 브라우저의 localStorage가 비활성화되어 있지 않은지 확인하세요
- 브라우저 개발자 도구에서 `CHAT_HISTORY_KEY` 키의 데이터를 확인하세요
- localStorage 용량이 초과된 경우 오래된 채팅 이력이 자동으로 삭제됩니다

### 환경 변수가 로드되지 않는 경우
- `.env` 파일이 프로젝트 루트에 있는지 확인하세요
- 변수명이 `VITE_OPENAI_API_KEY`인지 확인하세요
- 개발 서버를 재시작하세요 (환경 변수는 서버 시작 시 로드됩니다)
