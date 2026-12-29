# PRD: 마이 링크 (My Link)

> **버전:** v1.1 (단계별 개발 전략 반영)  
> **작성일:** 2026-12-29  
> **저장소:** `onohesey/my-link`  
> **상태:** 검토 대기

---

## 1. 제품 개요 (Overview)

**마이 링크(My Link)**는 누구나 자신만의 공개 URL(`/{username}`)을 발급받아 주요 링크·소개·모듈을 한 페이지에 모아 공유할 수 있는 **링크 허브(Linktree 클론)** 서비스입니다.

### 1.1 핵심 원칙
- **단계별 구현:** 처음부터 인증·대시보드·통계까지 한 번에 만들지 않고, **1단계에서는 `localStorage` 기반의 프로필 페이지 완성**에만 집중합니다.
- **시그니처 디자인:** 공개 프로필은 프로젝트에 이미 구현된 **Nintendo.com circa 2001 콘솔 하드웨어 테마**(베벨드 페리윙클 크롬, 챔퍼 코너, 하프톤 카본 내비, 아웃라인 박스아트 워드마크)를 기본 디자인으로 사용합니다.
- **확장 가능한 구조:** 이후 단계에서 멀티 유저 대시보드(`/dashboard`)와 통계를 추가할 때는 모던 UI로 분리하고 Supabase로 데이터를 이관합니다.

---

## 2. 단계별 개발 로드맵 (Phased Scope)

| 단계 | 범위 | 포함 기능 | 제외 기능 |
|---|---|---|---|
| **Phase 1 (현재 목표)** | **로컬 프로필 페이지** | `localStorage` 기반 프로필 편집(이름, 아바타 글자, 핸들, 소개글, Focus/Base/Status) 및 링크 CRUD(추가/수정/삭제/ON·OFF/순서 이동), Nintendo 2001 콘솔 테마 공개 화면 | 대시보드(`/dashboard`), 통계/클릭 집계, 인증/로그인, DB 연동 |
| **Phase 2** | **멀티 유저 & 인증** | Supabase 연동(Auth + PostgreSQL + Storage + RLS), Google/GitHub 소셜 및 이메일 로그인, `/onboarding` (`username` 발급), `/{username}` 동적 라우트 | 고급 통계, 테마 선택기 |
| **Phase 3** | **전용 대시보드 & 통계** | `/dashboard` 모던 UI 분리, 드래그 앤 드롭 정렬 + 실시간 미리보기 패널, `/r/{linkId}` 서버 리다이렉트 기반 클릭 수 및 페이지 조회 수 통계 | 유료 플랜, 커스텀 도메인 |
| **Phase 4** | **고도화 (Post-MVP)** | 다중 테마 선택기, QR 코드 생성/다운로드, 기간별 클릭 추이 차트, 모듈 타일 커스터마이징 | — |

---

## 3. Phase 1 상세 요구사항 (`localStorage` 프로필 페이지)

### 3.1 기능 요구사항
- **P1-01 (초기 표시):** 저장된 데이터가 없는 최초 방문 시 기본 프로필 데이터(`DEFAULT_PROFILE_DATA`)를 표시한다.
- **P1-02 (프로필 편집):** 프로필 페이지 내에서 인페이지 편집 UI(콘솔 베벨 모달 등)를 통해 이름/닉네임, 아바타 글자, 서브 타이틀(Handle), 소개글, 말풍선 문구, `Focus` / `Base` / `Status`를 수정하고 저장할 수 있다.
- **P1-03 (링크 관리):** 링크 추가, 수정(코드/배지 색상/제목/부제/URL), 노출 ON/OFF 토글, 위·아래 순서 이동, 삭제를 지원한다.
- **P1-04 (영속성):** 저장된 모든 변경사항은 `localStorage`(`mylink:profile:v1`)에 JSON으로 저장되며 새로고침 후에도 유지된다.
- **P1-05 (초기화):** 기본값으로 되돌릴 수 있는 초기화(`RESET`) 기능을 제공한다.
- **P1-06 (안전성):** URL은 `http://`, `https://`, `#섹션` 앵커만 허용하여 위험 스키마(`javascript:`, `data:`)를 차단한다. 손상된 `localStorage` JSON이 있어도 앱이 깨지지 않고 기본값으로 폴백한다.

### 3.2 데이터 모델 (`localStorage`)

```ts
export interface ProfileLink {
  id: string;
  code: string;      // 최대 4자 배지 코드 (예: GH, SRC)
  title: string;     // 링크 제목
  sub: string;       // 한 줄 설명 (선택)
  href: string;      // https://, http:// 또는 #anchor
  badgeBg: string;   // 배지 배경 클래스
  isActive: boolean; // 노출 여부
}

export interface ProfileData {
  displayName: string;
  avatarChar: string;
  handle: string;
  bio: string;
  welcomeTitle: string;
  welcomeSub: string;
  focus: string;
  base: string;
  status: string;
  links: ProfileLink[];
}
```

---

## 4. 사용자 시나리오 (User Scenarios)

### 4.1 Phase 1 시나리오 (`localStorage` 프로필 페이지)

#### S1. 최초 방문 및 기본 프로필 확인
- **배경:** 사용자가 마이 링크 페이지(`/`)에 처음 접속한다.
- **흐름:**
  1. `localStorage`에 저장된 데이터가 없는 것을 확인하고 `DEFAULT_PROFILE_DATA`를 불러온다.
  2. Nintendo 2001 콘솔 테마의 프로필(이름, 소개글, 말풍선, `OFFICIAL LINKS`, `FEATURED MODULES`, `STACK & TOOLS`, `DEVELOPER'S POLL`)이 즉시 표시된다.
- **기대 결과:** 별도 로그인이나 설정 없이도 완성된 프로필 화면을 모바일(`320px~`)과 데스크톱에서 바로 탐색할 수 있다.

#### S2. 프로필 정보 편집 및 영속성 확인
- **배경:** 사용자가 자신의 이름, 아바타 글자, 소개글, `Focus` / `Base` / `Status`를 수정하려 한다.
- **흐름:**
  1. 상단 바 또는 히어로 영역의 `EDIT PROFILE` 버튼을 클릭해 콘솔 베벨 스타일 편집 모달을 연다.
  2. 이름, 소개글, 서브 타이틀(Handle), 말풍선 문구 등을 수정한다.
  3. `SAVE TO LOCAL` 버튼을 클릭한다.
  4. 브라우저를 새로고침한다.
- **기대 결과:** 저장 즉시 화면에 반영되고 저장 완료 안내 배너가 표시되며, 새로고침 후에도 `localStorage`에서 수정된 값을 복원해 유지한다.

#### S3. 링크 추가·수정·노출 토글·순서 이동·삭제
- **배경:** 사용자가 블로그 링크를 새로 추가하고, 기존 링크 중 하나를 잠시 숨긴 뒤 순서를 조정하려 한다.
- **흐름:**
  1. `EDIT LINKS` 버튼으로 편집 모달의 `LINKS` 탭을 연다.
  2. `+ ADD LINK`로 새 링크를 추가하고 배지 코드, 색상, 제목, 설명, URL을 입력한다.
  3. 숨기고 싶은 링크의 `노출 ON/OFF` 체크박스를 해제한다.
  4. `▲` / `▼` 버튼으로 노출 순서를 바꾼다.
  5. 불필요한 링크는 `삭제` 버튼으로 제거한 뒤 `SAVE TO LOCAL`을 누른다.
- **기대 결과:** 활성화된 링크만 변경된 순서대로 `OFFICIAL LINKS` 영역에 노출되고, 비활성 링크는 편집 모달에서 언제든 다시 켤 수 있다.

#### S4. 잘못된 입력 및 저장소 예외 상황 처리
- **배경:** 사용자가 제목을 비워두거나 `javascript:alert(1)` 같은 위험한 URL을 입력해 저장을 시도하거나, 브라우저의 `localStorage` JSON이 손상된 상태다.
- **흐름:**
  1. 저장 버튼 클릭 시 유효성 검사가 실행된다.
  2. 제목 누락 또는 허용되지 않는 URL 스키마(`http://`, `https://`, `#섹션` 외)가 있으면 저장이 차단된다.
  3. 페이지 로드 시 JSON 파싱 오류가 발생하면 기본값으로 폴백한다.
- **기대 결과:** 오류 안내 메시지가 표시되어 사용자가 즉시 수정할 수 있고, 손상된 데이터로 인해 화면이 흰 화면(크래시)이 되지 않는다.

#### S5. 기본값 초기화 (`RESET`)
- **배경:** 사용자가 여러 편집을 테스트한 뒤 처음 기본 프로필 상태로 되돌리고 싶다.
- **흐름:**
  1. 편집 모달 하단의 `RESET DEFAULT` 버튼을 클릭한다.
- **기대 결과:** `localStorage`의 `mylink:profile:v1` 키가 삭제되고 기본 프로필과 기본 링크 목록이 즉시 복구된다.

### 4.2 Phase 2~3 확장 시나리오 (향후 단계)

#### S6. 신규 사용자 가입 및 `username` 온보딩 (Phase 2)
- **흐름:** 방문자가 랜딩 페이지(`/`)에서 시작하기를 누르고 Google/GitHub 또는 이메일로 가입한다 → `/onboarding`에서 사용 가능한 `username`을 입력해 중복·예약어 검증을 통과한다 → 고유 주소 `/{username}`이 발급된다.
- **기대 결과:** 가입 후 1~2분 안에 개인 공개 프로필 주소를 확보할 수 있다.

#### S7. 외부 방문자의 프로필 탐색 및 클릭 집계 (Phase 3)
- **흐름:** 외부 방문자가 SNS 바이오의 `/{username}` 링크로 유입된다 → 페이지 조회 수(`view_count`)가 1 증가한다 → 방문자가 링크를 클릭하면 `/r/{linkId}` 서버 라우트를 거쳐 클릭 수(`click_count`)와 이벤트 로그가 기록된 뒤 대상 URL로 `302` 리다이렉트된다.
- **기대 결과:** 방문자는 지연 없이 목적지로 이동하고, 크리에이터는 정확한 유입·클릭 데이터를 확보한다.

#### S8. 대시보드 실시간 미리보기 및 통계 확인 (Phase 3)
- **흐름:** 크리에이터가 `/dashboard`에서 모던 UI로 링크를 드래그 앤 드롭 정렬하고 우측 실시간 콘솔 미리보기로 결과를 확인한 뒤 저장한다 → `/dashboard/analytics`에서 총 조회 수, 총 클릭 수, 링크별 클릭률(CTR)을 확인한다.
- **기대 결과:** 편집 효율과 공개 프로필 개성을 동시에 유지하면서 데이터 기반으로 링크 구성을 최적화할 수 있다.

---

## 5. 전역 상태 관리 전략 (State Management)

무거운 전역 스토어(Redux 등)를 사용하지 않고, **단계와 상태의 성격에 맞춰 점진적으로 확장**합니다.

### 5.1 Phase 1 (현재 — `localStorage` 단일 페이지)
- **별도 전역 상태 라이브러리 미도입:** `React useState` + `useEffect`와 순수 헬퍼 모듈(`src/lib/profileStorage.ts`)만으로 상태를 관리합니다.
- **Hydration 안전성:** SSR 초기 렌더에는 `DEFAULT_PROFILE_DATA`를 사용하고, 마운트 후 `useEffect`에서 `localStorage` 값을 읽어 동기화합니다.

### 5.2 Phase 2~3 (Supabase & 대시보드 확장 시)
1. **서버 데이터 (Server State):** Next.js Server Components에서 Supabase를 직접 조회하고, 변경은 **Server Actions** + `revalidatePath`로 처리합니다. (공개 프로필 `/{username}`은 클라이언트 전역 상태 불필요)
2. **인증 세션 (Auth State):** `@supabase/ssr` HTTP-only 쿠키 기반 세션으로 서버(`getUser()`)를 단일 진실 공급원(SSOT)으로 둡니다.
3. **대시보드 편집기 UI 상태 (Client State):** 편집 폼 ↔ 드래그 정렬 리스트 ↔ 실시간 미리보기 패널 간 임시 드래프트 공유가 필요한 시점에 **Zustand** 소형 스토어(`useEditorStore`) 1개만 도입합니다.
   - 관리 대상: `profileDraft`, `linksDraft`, `saveStatus`(`idle | saving | saved | error`), `mobilePreviewOpen`

---

## 6. 기술 스택 및 아키텍처

- **프레임워크:** Next.js 16 (App Router), React 19, TypeScript
- **스타일링:** Tailwind CSS v4 (공개 프로필: Nintendo 2001 콘솔 테마)
- **Phase 1 저장소:** 브라우저 `localStorage`
- **Phase 2+ 백엔드:** Supabase (Auth, PostgreSQL, Storage, RLS) + Vercel 배포

### 6.1 향후 DB 스키마 개요 (Phase 2~3 참조용)
- `profiles`: `id (auth.users FK)`, `username (unique)`, `display_name`, `bio`, `avatar_url`, `theme`, `view_count`
- `links`: `id`, `user_id (FK)`, `title`, `subtitle`, `url`, `badge_code`, `position`, `is_active`, `click_count`
- `link_clicks`: `id`, `link_id (FK)`, `user_id (FK)`, `referrer`, `created_at` (서버 `/r/[linkId]` 리다이렉트 시 기록)

---

## 7. 비기능 요구사항 (Non-Functional Requirements)

- **반응형:** `320px`~`1440px+` 전 구간 가로 스크롤·텍스트 깨짐 없음 (`word-break: keep-all` 유지)
- **호환성 및 안정성:** `localStorage` 미지원/용량 초과/파싱 실패 시 graceful fallback 처리
- **접근성:** 키보드 포커스 이동, 버튼 `aria-label`, 명확한 명도 대비, 충분한 터치 타깃 확보

---

## 8. Phase 1 완료 기준 (Definition of Done)

- [ ] 최초 접속 시 기본 프로필과 링크가 Nintendo 2001 콘솔 테마로 정상 표시된다.
- [ ] 프로필 정보와 링크를 편집·추가·삭제·순서 이동·ON/OFF 토글하고 저장하면 새로고침 후에도 유지된다.
- [ ] 잘못된 URL 스키마 입력 시 검증 안내가 표시되고 저장이 차단된다.
- [ ] `RESET` 실행 시 기본 프로필 데이터로 깔끔하게 복구된다.
- [ ] `320px`, `390px`, `768px`, `960px` 해상도에서 레이아웃 깨짐이 없다.
- [ ] 대시보드(`/dashboard`), 통계, 인증 관련 코드나 불필요한 라이브러리가 포함되지 않았다.
