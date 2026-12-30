# Contilo FE

1인 콘텐츠 크리에이터를 위한 콘텐츠 제작 및 관리 서비스 콘틸로의 프론트엔드 저장소입니다.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- Axios
- ESLint / Prettier

## Getting Started

- Node.js 22.x
- Package Manager: npm

```bash
npm ci
npm run dev
```

개발 서버: http://localhost:3000

## Environment Variables

`.env.example`을 참고하여 `.env.local`을 생성합니다.

## Scripts

- `npm run dev`: 개발 서버 실행
- `npm run build`: 프로덕션 빌드
- `npm run start`: 프로덕션 서버 실행
- `npm run lint`: ESLint 검사

## Branch Strategy

- `main`: 배포 브랜치
- `develop`: 개발 통합 브랜치
- 작업 브랜치: `type/이슈번호-작업명`

## Merge Strategy

- 작업 브랜치 → develop: Squash Merge
- develop → main: Merge Commit
- PR 리뷰 승인 최소 1명
- 셀프 머지 금지

## CI

PR 생성 및 변경 시 ESLint 검사와 빌드를 자동으로 실행합니다.
