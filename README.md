# Hana Agent Chat 🤖

## 📋 프로젝트 소개

Hana Agent Chat은 다양한 AI 에이전트와 실시간으로 대화할 수 있는 채팅 애플리케이션입니다.  
OpenAI GPT API를 활용하여 전문 분야별로 특화된 AI 에이전트와 대화하며, 채팅 이력을 자동으로 저장하여 언제든지 이전 대화를 확인할 수 있습니다.

## 🛠️ 기술 스택

- **Frontend**: React 19, TypeScript
- **스타일링**: Tailwind CSS
- **상태 관리**: Zustand
- **라우팅**: React Router v7
- **마크다운 렌더링**: React Markdown
- **UI 컴포넌트**: Radix UI, Lucide React
- **API**: OpenAI GPT API
- **빌드 도구**: Vite
- **패키지 관리**: pnpm

## 📱 반응형 디자인

모든 페이지는 다음과 같은 브레이크포인트를 사용합니다:

- **모바일**: 기본 (640px 미만)
- **태블릿**: `sm:` (640px 이상), `md:` (768px 이상)
- **데스크톱**: `lg:` (1024px 이상), `xl:` (1280px 이상)

## 🔑 환경 변수 설정

프로젝트를 실행하기 위해 다음 API 키가 필요합니다:

- **OpenAI API 키**: https://platform.openai.com/api-keys

`.env` 파일을 프로젝트 루트에 생성하고 다음 변수를 설정하세요:

```
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
```

**중요**: 
- `VITE_` 접두사가 필수입니다 (Vite에서 클라이언트 측 환경 변수는 `VITE_`로 시작해야 함)
- OpenAI API 키는 [OpenAI Platform](https://platform.openai.com/api-keys)에서 발급받을 수 있습니다
- 결제 정보 등록 및 충분한 크레딧이 필요합니다

## 💾 데이터 저장

- Zustand의 `persist` 미들웨어를 이용하여 localStorage에 자동 저장
- 새로고침하여도 채팅 이력, 즐겨찾기, 선택한 에이전트 정보가 유지됩니다
- 채팅방별로 대화 이력이 독립적으로 관리됩니다

## ✨ 주요 기능

### 1. 🤖 Agent 페이지

다양한 AI 에이전트를 선택하고 관리하는 페이지입니다.

- **에이전트 목록**: 전문 분야별 AI 에이전트를 카드 형태로 표시
  - 일반 어시스턴트, 코딩 도우미, 작문 도우미, 번역 도우미, 차트 변환 도우미, 뉴스 도우미
- **즐겨찾기**: 자주 사용하는 에이전트를 즐겨찾기로 등록/해제 (별 아이콘 클릭)
- **필터링**: 전체/즐겨찾기 필터로 에이전트 목록 필터링
- **기본 채팅**: 상단 입력창에서 질문을 입력하면 기본 에이전트가 즉시 답변
- **에이전트 선택**: 카드 클릭 시 해당 에이전트와의 채팅 화면으로 이동

### 2. 💬 Chat 페이지

선택한 AI 에이전트와 실시간으로 대화하는 페이지입니다.

- **실시간 채팅**: OpenAI GPT-3.5-turbo를 활용한 AI 대화
- **채팅 히스토리**: 최근 20개의 대화 내용을 기억하여 맥락에 맞는 답변 제공
- **마크다운 렌더링**: AI 응답을 마크다운 형식으로 표시
  - 제목 (H1, H2, H3), 리스트, 코드 블록, 링크, 테이블, 인용문 등 지원
- **채팅방 관리**: 여러 에이전트와의 대화를 별도 채팅방으로 관리
- **사이드바**: 채팅 이력 목록 및 검색 기능
  - 채팅 제목, 미리보기, 메시지 내용으로 검색 가능
  - 채팅방 클릭 시 해당 대화 이력 불러오기
- **응답 중지**: AI 응답 생성 중 중단 가능

### 3. 📂 사이드바

채팅 이력을 관리하고 검색할 수 있는 사이드바입니다.

- **채팅 목록**: 모든 채팅방 목록을 시간순으로 표시
- **검색 기능**: 채팅 제목, 미리보기, 메시지 내용으로 실시간 검색
- **채팅 선택**: 클릭 시 해당 채팅방으로 이동
- **새 채팅**: 새 채팅 시작 버튼

## 🏗️ 아키텍처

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
│   ├── layout/            # 레이아웃 컴포넌트
│   └── ui/                # UI 컴포넌트
│
├── features/               # 기능별 모듈
│   └── chat/              # 채팅 기능
│       ├── api/           # API 호출
│       └── model/         # 비즈니스 로직
│
├── entities/               # 엔티티 타입 정의
│   └── messages/          # 메시지 엔티티
│
└── shared/                 # 공유 리소스
    ├── constants/         # 상수
    ├── data/              # 하드코딩된 데이터
    ├── store/             # 상태 관리 스토어
    ├── types/             # 공통 타입
    ├── utils/             # 유틸리티 함수
    └── images/            # 이미지 리소스
```

### Import 규칙

- 절대 경로 사용 (`@app`, `@pages`, `@components` 등)
- 상위 레이어는 하위 레이어만 import 가능
- 같은 레이어 간 import 허용

## 🚀 시작하기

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

## 📜 개발 스크립트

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

## 🔧 코드 품질

### ESLint
- React, TypeScript, FSD 아키텍처 규칙 적용
- `eslint-plugin-boundaries`로 레이어 간 import 규칙 강제
- `eslint-plugin-unicorn`으로 코드 품질 향상

### Prettier
- 일관된 코드 포맷팅
- Import 자동 정렬
- Tailwind CSS 클래스 정렬

## ⚠️ 문제 해결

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

## 📄 라이선스

이 프로젝트는 private 프로젝트입니다.
