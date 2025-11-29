# Implementation Plan: Admin Clone Extension

**Branch**: `002-admin-clone-extension` | **Date**: 2025-11-29 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-admin-clone-extension/spec.md`

## Summary

构建一个 Chrome 浏览器扩展，能够智能分析管理后台页面的 DOM 结构，识别 UI 组件（表格、表单、菜单等），并自动生成基于 React + Ant Design + Vite 的完整前端项目代码。系统采用启发式规则进行组件识别，使用模板引擎 + 框架适配器架构支持未来扩展到 Vue/Python 等技术栈，数据存储使用 IndexedDB 支持大型项目分析。

## Technical Context

**Language/Version**: TypeScript 5.x (Chrome Extension + React)  
**Primary Dependencies**: 
- Chrome Extension API (Manifest V3)
- React 18.x + Ant Design 5.x (插件 UI)
- Handlebars/EJS (代码生成模板引擎)
- JSZip (项目导出)
- Dexie.js (IndexedDB 封装)

**Storage**: IndexedDB (通过 Dexie.js)  
**Testing**: Vitest + Playwright (E2E)  
**Target Platform**: Chrome 浏览器 (Manifest V3)  
**Project Type**: Chrome Extension (多模块: background, content-script, popup)  
**Performance Goals**: 
- 单页面分析 < 30 秒
- 20 个页面遍历 < 5 分钟
- 组件识别准确率 > 90%

**Constraints**: 
- 浏览器扩展沙箱限制
- Content Script 与页面隔离
- Manifest V3 Service Worker 限制

**Scale/Scope**: 支持分析包含 50+ 页面的大型管理后台

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check (Phase 0)

| Principle | Status | Notes |
|-----------|--------|-------|
| 模块化设计 | ✅ PASS | 页面分析、组件识别、代码生成、数据存储分层清晰 |
| 可扩展性 | ✅ PASS | 适配器模式支持多框架扩展 |
| 可测试性 | ✅ PASS | 核心逻辑可独立单元测试 |
| 简单性 | ✅ PASS | MVP 仅支持 Chrome + React/Antd，避免过早抽象 |

### Post-Design Check (Phase 1)

| Principle | Status | Notes |
|-----------|--------|-------|
| 模块化设计 | ✅ PASS | Content Script、Background、Popup、Core 四层分离 |
| 可扩展性 | ✅ PASS | 适配器模式 + 模板引擎支持新框架 |
| 可测试性 | ✅ PASS | Core 模块无浏览器依赖，可独立测试 |
| 简单性 | ✅ PASS | 启发式规则识别，无外部 AI 依赖 |
| 数据模型清晰 | ✅ PASS | 5 个核心实体，关系明确，状态转换有界 |
| API 契约完整 | ✅ PASS | JSON Schema 定义所有消息类型 |

## Project Structure

### Documentation (this feature)

```text
specs/002-admin-clone-extension/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── analysis-result.schema.json
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── manifest.json                 # Chrome Extension Manifest V3
├── background/                   # Service Worker
│   ├── index.ts
│   └── message-handler.ts
├── content-scripts/              # 注入目标页面的脚本
│   ├── index.ts
│   ├── analyzers/                # 页面分析器
│   │   ├── dom-analyzer.ts       # DOM 结构分析
│   │   ├── component-detector.ts # 组件识别 (启发式规则)
│   │   ├── menu-analyzer.ts      # 菜单结构分析
│   │   ├── table-analyzer.ts     # 表格分析
│   │   └── form-analyzer.ts      # 表单分析
│   └── traverser/                # 自动遍历
│       ├── page-traverser.ts
│       └── navigation-controller.ts
├── popup/                        # 插件弹出面板 (React + Antd)
│   ├── index.html
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── AnalysisPanel.tsx
│   │   ├── MenuTree.tsx
│   │   ├── ProgressBar.tsx
│   │   └── ExportButton.tsx
│   └── hooks/
│       └── useAnalysis.ts
├── core/                         # 核心逻辑 (与浏览器 API 解耦)
│   ├── types/                    # TypeScript 类型定义
│   │   ├── analysis.ts
│   │   ├── component.ts
│   │   ├── menu.ts
│   │   └── project.ts
│   ├── storage/                  # 数据存储层
│   │   ├── db.ts                 # Dexie IndexedDB 配置
│   │   └── repository.ts         # 数据访问接口
│   ├── generators/               # 代码生成器
│   │   ├── base-generator.ts     # 生成器基类
│   │   ├── adapters/             # 框架适配器
│   │   │   └── react-antd-adapter.ts
│   │   ├── templates/            # 代码模板
│   │   │   ├── component.hbs
│   │   │   ├── page.hbs
│   │   │   ├── router.hbs
│   │   │   └── vite-config.hbs
│   │   └── project-generator.ts  # 完整项目生成
│   └── utils/
│       ├── dom-utils.ts
│       └── css-parser.ts
└── assets/
    └── icons/

tests/
├── unit/
│   ├── analyzers/
│   ├── generators/
│   └── storage/
├── integration/
│   └── full-analysis.test.ts
└── e2e/
    └── extension.spec.ts
```

**Structure Decision**: 采用 Chrome Extension 标准多模块结构，将核心业务逻辑抽取到 `core/` 目录以便独立测试和复用。分析器按功能拆分（DOM、组件、菜单、表格、表单），代码生成器采用适配器模式支持扩展。

## Complexity Tracking

> 当前设计未发现需要特殊说明的复杂度问题。

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | - | - |
