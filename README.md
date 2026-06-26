# archlens

React / Next.js 프로젝트의 아키텍처 상태를 분석하는 CLI 도구입니다.

## 설치 없이 바로 실행

```bash
npx archlens ./my-project
```

## 전역 설치 후 사용

```bash
npm install -g archlens
archlens ./my-project
```

## 사용법

```bash
# 기본 출력 (컬러 리포트)
archlens ./path/to/project

# JSON 출력
archlens ./path/to/project --json
```

## 출력 예시

```
=====================
  ARCHLENS REPORT
=====================

Score: 84 / 100

Issues:
  ✖ Circular dependency detected (2 cycles)
  ✖ Large components found (3 files over 500 lines)
  ✖ Excessive client components usage (25 files use "use client")

Files scanned: 42
```

JSON 모드 (`--json`):

```json
{
  "score": 84,
  "filesScanned": 42,
  "issues": [
    "Circular dependency detected (2 cycles)",
    "Large components found (3 files over 500 lines)"
  ]
}
```

## 점수 계산 방식

시작 점수는 **100점**이며 아래 기준으로 감점됩니다.

| 항목 | 감점 |
|---|---|
| 순환 의존성 1개 | -15점 |
| 500줄 초과 파일 1개 | -3점 |
| `"use client"` 파일이 20개 초과 시, 초과분 1개당 | -1점 |

## 분석 항목

- **파일 스캔** — `.ts` `.tsx` `.js` `.jsx` 파일 수집 (`node_modules`, `.next`, `dist` 제외)
- **대용량 파일 탐지** — 500줄 초과 파일 목록
- **클라이언트 컴포넌트** — `"use client"` 선언 파일 수
- **순환 의존성** — [madge](https://github.com/pahen/madge) 기반 순환 참조 감지

## 패키지 구조

```
packages/
  cli/       # CLI 진입점 (commander)
  core/      # 오케스트레이터 (runAnalysis)
  analyzer/  # 파일 스캔 + 분석 모듈
  rules/     # 점수 계산 + 이슈 생성
```

## 라이선스

MIT
