# archlens

> A CLI tool that analyzes the architecture health of React / Next.js projects and reports errors and warnings.

---

## Why archlens?

As a React/Next.js project grows, it becomes harder to maintain architecture quality. Files get too large, circular dependencies creep in, and `"use client"` starts appearing everywhere.

archlens scans your project and clearly shows you what needs to be fixed — separated into **errors** and **warnings**.

---

## Installation

**Run without installing (recommended):**

```bash
npx archlens ./my-project
```

**Install globally:**

```bash
npm install -g archlens
archlens ./my-project
```

---

## Usage

```bash
# Analyze a project (colored terminal output)
archlens ./path/to/project

# Output as JSON (useful for CI pipelines or scripting)
archlens ./path/to/project --json

# Show version
archlens --version

# Show help
archlens --help
```

---

## Output

### Default (colored report)

```
=====================
  ARCHLENS REPORT
=====================

Errors: 2
  ✖ Circular dependency detected (2 cycles)
  ✖ Large components found (3 files over 500 lines)

Warnings: 1
  ⚠ Excessive client components usage (25 files use "use client")

Files scanned: 42
```

### JSON mode (`--json`)

```json
{
  "errors": [
    "Circular dependency detected (2 cycles)",
    "Large components found (3 files over 500 lines)"
  ],
  "warnings": [
    "Excessive client components usage (25 files use \"use client\")"
  ],
  "filesScanned": 42
}
```

---

## Severity Levels

| Level | Color | Meaning |
|---|---|---|
| **Error** | 🔴 Red | Serious issue that should be fixed |
| **Warning** | 🟡 Yellow | Worth reviewing, but not critical |

---

## Rules

| Rule | Severity | Condition |
|---|---|---|
| Circular dependency | Error | Any circular import chain detected |
| Large file | Error | File exceeds 500 lines |
| Excessive `"use client"` | Warning | More than 20 files declare `"use client"` |

---

## What gets analyzed

- **File scanning** — collects all `.ts`, `.tsx`, `.js`, `.jsx` files. Skips `node_modules`, `.next`, `dist`, `build`.
- **Large file detection** — flags files over 500 lines as potential candidates for splitting.
- **Client component usage** — counts files that declare `"use client"` at the top. Excessive usage in a Next.js App Router project is a sign of poor server/client boundary design.
- **Circular dependency detection** — uses [madge](https://github.com/pahen/madge) to find circular import chains, which can cause subtle runtime bugs and hurt tree-shaking.

---

## Package Structure

This is a monorepo with 4 packages:

```
packages/
  cli/       # Entry point — argument parsing, colored output
  core/      # Orchestrator — calls analyzer and rules, returns report
  analyzer/  # File scanner + analysis modules
  rules/     # Error and warning classification
```

---

## Contributing

Contributions are welcome. Please open an issue before submitting a large PR.

```bash
# Clone and install
git clone https://github.com/s2yeons/archlens.git
cd archlens
npm install

# Build all packages
npm run build

# Run locally
node packages/cli/dist/index.js ./your-project
```

---

## License

MIT

---
---

# archlens (한국어)

> React / Next.js 프로젝트의 아키텍처 상태를 분석하여 에러와 경고를 보고해주는 CLI 도구입니다.

---

## 왜 archlens인가요?

React/Next.js 프로젝트가 커질수록 아키텍처 품질을 유지하기 어려워집니다. 파일은 점점 커지고, 순환 의존성이 생기고, `"use client"` 가 여기저기 나가게 됩니다.

archlens는 이런 불편한 점들을 위해 프로젝트를 스캔하여 수정이 필요한 항목을 **에러**와 **경고**로 나누어 명확하게 보여줍니다.

---

## 설치

**설치 없이 바로 실행 (권장):**

```bash
npx archlens ./my-project
```

**전역 설치 후 사용:**

```bash
npm install -g archlens
archlens ./my-project
```

---

## 사용법

```bash
# 프로젝트 분석 (컬러 터미널 출력)
archlens ./path/to/project

# JSON 출력 (CI 파이프라인이나 스크립트 연동에 유용)
archlens ./path/to/project --json

# 버전 확인
archlens --version

# 도움말
archlens --help
```

---

## 출력 예시

### 기본 출력 (컬러 리포트)

```
=====================
  ARCHLENS REPORT
=====================

Errors: 2
  ✖ Circular dependency detected (2 cycles)
  ✖ Large components found (3 files over 500 lines)

Warnings: 1
  ⚠ Excessive client components usage (25 files use "use client")

Files scanned: 42
```

### JSON 모드 (`--json`)

```json
{
  "errors": [
    "Circular dependency detected (2 cycles)",
    "Large components found (3 files over 500 lines)"
  ],
  "warnings": [
    "Excessive client components usage (25 files use \"use client\")"
  ],
  "filesScanned": 42
}
```

---

## 심각도 구분

| 레벨 | 색상 | 의미 |
|---|---|---|
| **Error (에러)** | 🔴 빨간색 | 반드시 수정이 필요한 심각한 문제입니다. |
| **Warning (경고)** | 🟡 노란색 | 즉각 수정이 필요하진 않지만 검토가 필요됩니다. |

---

## 규칙

| 규칙 | 심각도 | 조건 |
|---|---|---|
| 순환 의존성 | Error | 순환 import 체인이 감지된 경우 |
| 대용량 파일 | Error | 파일이 500줄을 초과한 경우 |
| `"use client"` 과다 사용 | Warning | 20개 초과 파일에서 `"use client"` 를 선언한 경우 |

---

## 분석 항목

- **파일 스캔** — `.ts` `.tsx` `.js` `.jsx` 파일을 수집합니다. `node_modules`, `.next`, `dist`, `build` 는 제외됩니다.
- **대용량 파일 감지** — 500줄이 넘는 파일을 분리 후보로 표시합니다.
- **클라이언트 컴포넌트 감지** — 파일 상단에 `"use client"` 를 선언한 파일 수를 집계합니다. Next.js App Router 프로젝트에서 과도하게 많을 경우 서버/클라이언트 경계 설계가 잘못됐다는 신호입니다.
- **순환 의존성 감지** — [madge](https://github.com/pahen/madge) 를 사용해 순환 import 체인을 탐지합니다. 순환 의존성은 런타임 버그나 트리 쉐이킹 문제를 유발할 수 있습니다.

---

## 패키지 구조

4개의 패키지로 구성된 모노레포입니다.

```
packages/
  cli/       # 진입점 — 인자 파싱, 컬러 출력
  core/      # 오케스트레이터 — 분석 호출 후 리포트 반환
  analyzer/  # 파일 스캐너 + 분석 모듈
  rules/     # 에러 및 경고 분류
```

---

## 기여하기

이슈와 PR을 언제든지 환영합니다. 변경사항은 먼저 이슈를 열어 논의해 주세요!

```bash
# 클론 및 설치
git clone https://github.com/s2yeons/archlens.git
cd archlens
npm install

# 전체 빌드
npm run build

# 로컬 실행
node packages/cli/dist/index.js ./your-project
```

---

## 라이선스

MIT
