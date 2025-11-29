# Tasks: Admin Clone Extension

**Input**: Design documents from `/specs/002-admin-clone-extension/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4, US5)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Chrome Extension 项目基础结构和配置

- [X] T001 Create Chrome Extension project structure with Vite + React + TypeScript
- [X] T002 [P] Configure manifest.json for Manifest V3 in src/manifest.json
- [X] T003 [P] Configure vite.config.ts for Chrome Extension bundling
- [X] T004 [P] Configure tsconfig.json with strict TypeScript settings
- [X] T005 [P] Configure ESLint and Prettier for code quality
- [X] T006 [P] Add extension icons (16x16, 32x32, 48x48, 128x128) in src/assets/icons/
- [X] T007 Install core dependencies: react, react-dom, antd, dexie, handlebars, jszip

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Core Types

- [X] T008 [P] Define ComponentType and ComponentConfig types in src/core/types/component.ts
- [X] T009 [P] Define Page, LayoutInfo, PageStatus types in src/core/types/analysis.ts
- [X] T010 [P] Define MenuItem, Menu, MenuConfig types in src/core/types/menu.ts
- [X] T011 [P] Define AnalysisSession, SessionStatus types in src/core/types/session.ts
- [X] T012 [P] Define Project, ProjectFile types in src/core/types/project.ts

### Storage Layer

- [X] T013 Setup Dexie database schema in src/core/storage/db.ts
- [X] T014 Implement SessionRepository with CRUD operations in src/core/storage/session-repository.ts
- [X] T015 [P] Implement PageRepository with CRUD operations in src/core/storage/page-repository.ts
- [X] T016 [P] Implement ComponentRepository in src/core/storage/component-repository.ts
- [X] T017 [P] Implement MenuRepository in src/core/storage/menu-repository.ts

### Chrome Extension Infrastructure

- [X] T018 Setup Background Service Worker entry in src/background/index.ts
- [X] T019 Implement message handler framework in src/background/message-handler.ts
- [X] T020 Setup Content Script entry in src/content-scripts/index.ts
- [X] T021 Setup Popup entry with React in src/popup/main.tsx and src/popup/index.html

### Utility Functions

- [X] T022 [P] Implement DOM utility functions in src/core/utils/dom-utils.ts
- [X] T023 [P] Implement CSS parsing utilities in src/core/utils/css-parser.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - 单页面分析与代码生成 (Priority: P1) 🎯 MVP

**Goal**: 分析当前页面 DOM，识别组件，生成 React + Antd 代码

**Independent Test**: 打开任意管理后台页面，点击插件，验证生成的代码正确

### Analyzers (Content Script)

- [X] T024 [US1] Implement base DOM analyzer in src/content-scripts/analyzers/dom-analyzer.ts
- [X] T025 [US1] Implement component detector with heuristic rules in src/content-scripts/analyzers/component-detector.ts
- [X] T026 [P] [US1] Implement table analyzer (columns, pagination, actions) in src/content-scripts/analyzers/table-analyzer.ts
- [X] T027 [P] [US1] Implement form analyzer (fields, validation, layout) in src/content-scripts/analyzers/form-analyzer.ts
- [X] T028 [US1] Implement layout analyzer (sidebar, header, content) in src/content-scripts/analyzers/layout-analyzer.ts

### Code Generator (React + Antd Adapter)

- [X] T029 [US1] Implement base generator interface in src/core/generators/base-generator.ts
- [X] T030 [US1] Create React + Antd adapter in src/core/generators/adapters/react-antd-adapter.ts
- [X] T031 [P] [US1] Create table component template in src/core/generators/templates/table.hbs
- [X] T032 [P] [US1] Create form component template in src/core/generators/templates/form.hbs
- [X] T033 [P] [US1] Create page component template in src/core/generators/templates/page.hbs
- [X] T034 [US1] Implement component code generator in src/core/generators/component-generator.ts

### Popup UI for US1

- [X] T035 [US1] Create main App component with Antd in src/popup/App.tsx
- [X] T036 [US1] Implement AnalysisPanel component in src/popup/components/AnalysisPanel.tsx
- [X] T037 [US1] Implement ComponentList display in src/popup/components/ComponentList.tsx
- [X] T038 [US1] Implement CodePreview component in src/popup/components/CodePreview.tsx
- [X] T039 [US1] Implement useAnalysis hook for state management in src/popup/hooks/useAnalysis.ts

### Message Integration for US1

- [X] T040 [US1] Add ANALYZE_PAGE message handler in background
- [X] T041 [US1] Add ANALYSIS_RESULT message handler in popup
- [X] T042 [US1] Connect popup "分析当前页面" button to content script

**Checkpoint**: User Story 1 complete - single page analysis and code generation works

---

## Phase 4: User Story 2 - 菜单结构识别与导航 (Priority: P2)

**Goal**: 识别管理后台的完整菜单结构（支持多级嵌套）

**Independent Test**: 打开管理后台首页，点击"分析菜单"，验证菜单树正确显示

### Menu Analyzer

- [X] T043 [US2] Implement menu analyzer in src/content-scripts/analyzers/menu-analyzer.ts
- [X] T044 [US2] Implement icon mapper (CSS class → Antd Icon) in src/core/utils/icon-mapper.ts
- [X] T045 [US2] Add menu analysis result storage integration

### Popup UI for US2

- [X] T046 [US2] Implement MenuTree component with Antd Tree in src/popup/components/MenuTree.tsx
- [X] T047 [US2] Add "分析菜单结构" button and handler in AnalysisPanel
- [X] T048 [US2] Implement useMenu hook in src/popup/hooks/useMenu.ts

### Message Integration for US2

- [X] T049 [US2] Add ANALYZE_MENU message handler in background
- [X] T050 [US2] Add ANALYZE_MENU_RESULT handler in popup

**Checkpoint**: User Story 2 complete - menu structure recognition works independently

---

## Phase 5: User Story 3 - 自动遍历所有菜单页面 (Priority: P3)

**Goal**: 自动点击菜单项，依次分析所有页面

**Independent Test**: 菜单识别后，点击"自动遍历"，验证所有页面被自动访问并分析

### Page Traverser

- [X] T051 [US3] Implement page traverser controller in src/content-scripts/traverser/page-traverser.ts
- [X] T052 [US3] Implement navigation controller with MutationObserver in src/content-scripts/traverser/navigation-controller.ts
- [X] T053 [US3] Implement page load detection (URL change + DOM stable) in src/content-scripts/traverser/load-detector.ts
- [X] T054 [US3] Add error handling for timeout and permission denied scenarios

### Traversal State Management

- [X] T055 [US3] Implement traversal state machine in background service worker
- [X] T056 [US3] Add chrome.alarms for keeping service worker alive during traversal
- [X] T057 [US3] Implement pause/resume/stop traversal logic

### Popup UI for US3

- [X] T058 [US3] Implement ProgressBar component in src/popup/components/ProgressBar.tsx
- [X] T059 [US3] Add traversal control buttons (开始/暂停/停止) in AnalysisPanel
- [X] T060 [US3] Implement useTraversal hook in src/popup/hooks/useTraversal.ts

### Message Integration for US3

- [X] T061 [US3] Add START_TRAVERSAL, PAUSE_TRAVERSAL, RESUME_TRAVERSAL, STOP_TRAVERSAL handlers
- [X] T062 [US3] Add TRAVERSAL_PROGRESS event broadcasting to popup

**Checkpoint**: User Story 3 complete - automatic traversal works with pause/resume

---

## Phase 6: User Story 4 - 完整项目代码导出 (Priority: P4)

**Goal**: 将分析结果导出为可运行的 Vite + React + Antd 项目

**Independent Test**: 分析完成后导出 ZIP，解压后运行 npm install && npm run dev 成功

### Project Generator

- [X] T063 [US4] Implement project generator in src/core/generators/project-generator.ts
- [X] T064 [P] [US4] Create router template in src/core/generators/templates/router.hbs
- [X] T065 [P] [US4] Create menu config template in src/core/generators/templates/menu-config.hbs
- [X] T066 [P] [US4] Create layout template in src/core/generators/templates/layout.hbs
- [X] T067 [P] [US4] Create vite.config template in src/core/generators/templates/vite-config.hbs
- [X] T068 [P] [US4] Create package.json template in src/core/generators/templates/package-json.hbs
- [X] T069 [P] [US4] Create main.tsx and App.tsx templates

### ZIP Export

- [X] T070 [US4] Implement ZIP file generator using JSZip in src/core/generators/zip-exporter.ts
- [X] T071 [US4] Implement file download trigger in background

### Popup UI for US4

- [X] T072 [US4] Implement ExportButton component in src/popup/components/ExportButton.tsx
- [X] T073 [US4] Add project name input dialog before export
- [X] T074 [US4] Add export progress indicator

### Message Integration for US4

- [X] T075 [US4] Add EXPORT_PROJECT handler in background
- [X] T076 [US4] Add EXPORT_PROJECT_RESULT handler in popup

**Checkpoint**: User Story 4 complete - full project export works

---

## Phase 7: User Story 5 - 分析进度与结果管理 (Priority: P5)

**Goal**: 查看分析进度、管理历史分析结果

**Independent Test**: 进行多次分析，验证历史记录正确显示，可删除和重新导出

### Session Management

- [X] T077 [US5] Implement session list query in background
- [X] T078 [US5] Implement session delete with cascade (pages, components, menu)
- [X] T079 [US5] Add session rename functionality

### Popup UI for US5

- [X] T080 [US5] Implement SessionList component in src/popup/components/SessionList.tsx
- [X] T081 [US5] Implement SessionDetail view in src/popup/components/SessionDetail.tsx
- [X] T082 [US5] Add session management actions (rename, delete, re-export)
- [X] T083 [US5] Implement useSessions hook in src/popup/hooks/useSessions.ts

### Message Integration for US5

- [X] T084 [US5] Add GET_SESSIONS, DELETE_SESSION handlers
- [X] T085 [US5] Add STORAGE_UPDATE event broadcasting

**Checkpoint**: User Story 5 complete - session management works

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T086 [P] Add error boundary for React components in popup
- [X] T087 [P] Add loading states and skeletons for all async operations
- [X] T088 [P] Add toast notifications for success/error feedback
- [X] T089 Implement storage cleanup for old sessions (keep latest 10)
- [X] T090 Add extension usage analytics (optional, privacy-respecting)
- [X] T091 [P] Write README.md with usage instructions
- [X] T092 Run quickstart.md validation - verify install and dev workflow

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundational) ← BLOCKS ALL USER STORIES
    ↓
┌───────────────────────────────────────────────────┐
│  User Stories can proceed in priority order:      │
│                                                   │
│  Phase 3 (US1: 单页面分析) ← MVP                   │
│      ↓                                            │
│  Phase 4 (US2: 菜单识别)                          │
│      ↓                                            │
│  Phase 5 (US3: 自动遍历) ← depends on US1 + US2   │
│      ↓                                            │
│  Phase 6 (US4: 项目导出) ← depends on US1         │
│      ↓                                            │
│  Phase 7 (US5: 结果管理)                          │
└───────────────────────────────────────────────────┘
    ↓
Phase 8 (Polish)
```

### User Story Dependencies

| Story | Can Start After | Notes |
|-------|-----------------|-------|
| US1 (P1) | Phase 2 | No dependencies on other stories |
| US2 (P2) | Phase 2 | Independent, but typically done after US1 |
| US3 (P3) | US1 + US2 | Requires page analysis + menu recognition |
| US4 (P4) | US1 | Can generate project from single page analysis |
| US5 (P5) | Phase 2 | CRUD operations on stored data |

### Parallel Opportunities per Phase

**Phase 2 (Foundational)**:
```
T008, T009, T010, T011, T012 (types) - all parallel
T014, T015, T016, T017 (repositories) - parallel after T013
T022, T023 (utils) - parallel
```

**Phase 3 (US1)**:
```
T026, T027 (table/form analyzers) - parallel after T025
T031, T032, T033 (templates) - all parallel
```

**Phase 6 (US4)**:
```
T064, T065, T066, T067, T068, T069 (templates) - all parallel
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup → Project skeleton ready
2. Complete Phase 2: Foundational → Core infrastructure ready
3. Complete Phase 3: User Story 1 → **MVP DELIVERABLE**
4. **VALIDATE**: Test single page analysis end-to-end
5. Deploy as v0.1.0

### Incremental Delivery

| Version | Includes | Value Delivered |
|---------|----------|-----------------|
| v0.1.0 | US1 | Single page analysis + code generation |
| v0.2.0 | US1 + US2 | + Menu structure recognition |
| v0.3.0 | US1-US3 | + Automatic page traversal |
| v0.4.0 | US1-US4 | + Full project export |
| v1.0.0 | All | + Session management + Polish |

---

## Notes

- All [P] tasks can run in parallel within their phase
- [US#] label maps task to specific user story
- Commit after each task or logical group
- Test each user story independently before proceeding
- Validate generated code compiles and runs at each story checkpoint
