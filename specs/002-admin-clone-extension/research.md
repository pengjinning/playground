# Research: Admin Clone Extension

**Feature**: 002-admin-clone-extension  
**Date**: 2025-11-29  
**Status**: Complete

## Research Tasks

### 1. Chrome Extension Manifest V3 最佳实践

**Decision**: 采用 Manifest V3 标准，使用 Service Worker 作为 Background Script

**Rationale**:
- Manifest V3 是 Chrome 扩展的最新标准，V2 已被弃用
- Service Worker 替代持久化 Background Page，更节省资源
- 需要注意 Service Worker 的生命周期限制（空闲 30 秒后可能被终止）

**Alternatives considered**:
- Manifest V2: 已弃用，Chrome 将逐步停止支持
- Firefox WebExtensions: 当前 MVP 仅支持 Chrome

**Key Implementation Notes**:
- 使用 `chrome.storage.session` 存储临时状态（Service Worker 重启后保持）
- 长时间任务需要使用 `chrome.alarms` 保持 Service Worker 活跃
- Content Script 通过 `chrome.runtime.sendMessage` 与 Background 通信

---

### 2. DOM 分析与组件识别策略

**Decision**: 基于 CSS 类名和 DOM 结构的启发式规则识别

**Rationale**:
- 主流 UI 框架（Ant Design, Element UI, iView）都有特征性的 CSS 类名前缀
- 无需外部 AI 服务，可完全离线运行
- 识别速度快，适合实时分析

**Component Detection Rules**:

| 组件类型 | 识别规则 |
|---------|---------|
| 表格 | `.ant-table`, `.el-table`, `.ivu-table`, `table[class*="table"]` |
| 表单 | `.ant-form`, `.el-form`, `.ivu-form`, `form[class*="form"]` |
| 菜单 | `.ant-menu`, `.el-menu`, `.ivu-menu`, `nav`, `[class*="sidebar"]` |
| 按钮 | `.ant-btn`, `.el-button`, `.ivu-btn`, `button` |
| 输入框 | `.ant-input`, `.el-input`, `.ivu-input`, `input[type="text"]` |
| 选择器 | `.ant-select`, `.el-select`, `.ivu-select` |
| 卡片 | `.ant-card`, `.el-card`, `.ivu-card` |
| 标签页 | `.ant-tabs`, `.el-tabs`, `.ivu-tabs` |
| 模态框 | `.ant-modal`, `.el-dialog`, `.ivu-modal` |
| 分页 | `.ant-pagination`, `.el-pagination`, `.ivu-page` |

**Fallback Strategy**:
- 无法识别的组件生成 `<div>` 容器，保留原始 HTML 作为注释
- 记录未识别组件的 CSS 类名，便于后续扩展规则库

---

### 3. 表格列配置提取

**Decision**: 解析表格 DOM 结构提取列配置

**Extraction Strategy**:
```
1. 定位 thead > tr > th 获取列标题
2. 分析 tbody > tr > td 获取数据类型提示
3. 提取列宽度（style.width 或 colgroup）
4. 识别特殊列（操作列、选择列、序号列）
```

**Data Type Inference**:
- 纯数字 → `number`
- 日期格式 → `date`
- 包含链接 → `link`
- 包含图片 → `image`
- 操作按钮 → `action`
- 默认 → `string`

---

### 4. 表单字段配置提取

**Decision**: 解析表单 DOM 结构提取字段配置

**Extraction Strategy**:
```
1. 定位 form-item / form-group 容器
2. 提取 label 文本作为字段名
3. 识别 input/select/textarea 类型
4. 解析 placeholder、required、disabled 等属性
5. 识别嵌套布局（行内表单、栅格布局）
```

**Field Type Mapping**:
| Input 类型 | Ant Design 组件 |
|-----------|----------------|
| text | Input |
| password | Input.Password |
| number | InputNumber |
| textarea | Input.TextArea |
| select | Select |
| checkbox | Checkbox |
| radio | Radio.Group |
| date | DatePicker |
| datetime | DatePicker (showTime) |
| file | Upload |
| switch | Switch |

---

### 5. 菜单结构解析

**Decision**: 递归解析菜单 DOM 树，提取层级结构

**Menu Detection Priority**:
1. 侧边栏菜单：`.ant-menu-inline`, `.el-menu--vertical`
2. 水平菜单：`.ant-menu-horizontal`, `.el-menu--horizontal`
3. 通用导航：`nav`, `[role="navigation"]`
4. 语义化菜单：`ul > li > a` 结构

**Extraction Data**:
- `key`: 菜单唯一标识（基于路径生成）
- `label`: 菜单显示文本
- `path`: 链接地址或路由路径
- `icon`: 图标类名（尝试映射到 Ant Design Icons）
- `children`: 子菜单列表

**Icon Mapping Strategy**:
- 识别 `<i class="icon-xxx">` 或 `<svg>` 元素
- 常见图标库映射到 Ant Design Icons（如 `icon-home` → `HomeOutlined`）
- 无法映射时使用通用图标占位

---

### 6. IndexedDB 存储设计

**Decision**: 使用 Dexie.js 封装 IndexedDB

**Rationale**:
- Dexie.js 提供 Promise-based API，使用简单
- 支持版本迁移和索引
- 比原生 IndexedDB API 更易于维护

**Database Schema**:
```typescript
// 数据库名称: AdminCloneDB
// 版本: 1

sessions: '++id, name, createdAt, status'
pages: '++id, sessionId, url, title, analyzedAt'
components: '++id, pageId, type, config'
menus: '++id, sessionId, structure'
```

**Storage Limits**:
- Chrome IndexedDB 配额：通常为可用磁盘空间的 60%
- 单个分析会话预估：50 页面 × 100KB/页 ≈ 5MB
- 保留最近 10 个会话，超出自动清理最旧会话

---

### 7. 代码生成模板引擎

**Decision**: 使用 Handlebars 作为模板引擎

**Rationale**:
- Handlebars 语法简洁，学习成本低
- 支持自定义 helpers，适合代码格式化
- 模板可独立存储，便于维护和扩展

**Alternatives considered**:
- EJS: 功能类似，但语法较繁琐
- 字符串模板: 难以维护复杂模板
- AST 生成: 实现复杂度高，MVP 阶段不必要

**Template Organization**:
```
templates/
├── react-antd/           # React + Ant Design 适配器
│   ├── component.hbs     # 通用组件模板
│   ├── table-page.hbs    # 表格页面模板
│   ├── form-page.hbs     # 表单页面模板
│   ├── layout.hbs        # 布局组件模板
│   ├── router.hbs        # 路由配置模板
│   ├── menu-config.hbs   # 菜单配置模板
│   └── vite.config.hbs   # Vite 配置模板
└── [future: vue-element/] # Vue + Element 适配器
```

---

### 8. 项目导出策略

**Decision**: 使用 JSZip 在浏览器端生成 ZIP 文件

**Rationale**:
- JSZip 是成熟的浏览器端 ZIP 库
- 无需服务器参与，完全客户端完成
- 支持流式写入，适合大型项目

**Export Process**:
1. 生成所有组件代码（并行处理）
2. 生成路由配置和菜单配置
3. 生成 package.json 和 vite.config.ts
4. 添加静态资源（图标、样式）
5. 打包为 ZIP 并触发下载

**Generated Project Structure**:
```
exported-project/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── router/
│   │   └── index.tsx
│   ├── layouts/
│   │   └── AdminLayout.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   └── index.tsx
│   │   └── [PageName]/
│   │       └── index.tsx
│   ├── components/
│   │   └── [shared components]
│   └── config/
│       └── menu.ts
└── public/
```

---

### 9. 自动遍历实现

**Decision**: 使用 Content Script 模拟点击 + MutationObserver 检测页面变化

**Traversal Algorithm**:
```
1. 从菜单结构获取所有叶子节点（可点击的菜单项）
2. 创建遍历队列
3. 对每个菜单项：
   a. 模拟点击菜单元素
   b. 等待页面加载（URL 变化 + DOM 稳定）
   c. 执行页面分析
   d. 保存分析结果
   e. 继续下一项
4. 遍历完成后汇总结果
```

**Page Load Detection**:
- 监听 `hashchange` / `popstate` 事件（SPA 路由）
- 使用 MutationObserver 检测主内容区域 DOM 变化
- 设置最大等待时间（默认 10 秒）
- DOM 稳定判断：连续 500ms 无变化视为加载完成

**Error Handling**:
- 超时：记录错误，跳过当前页面
- 权限不足：记录 403 状态，继续下一项
- 页面崩溃：通过 Background Script 检测，重新注入 Content Script

---

### 10. Chrome Extension 通信架构

**Decision**: 采用消息驱动架构

**Communication Channels**:

```
┌──────────┐    messages    ┌─────────────┐    messages    ┌───────────────┐
│  Popup   │ ◄───────────► │  Background  │ ◄───────────► │Content Script │
│  (React) │               │  (Service    │               │ (Page DOM)    │
└──────────┘               │   Worker)    │               └───────────────┘
                           └─────────────┘
                                 │
                                 ▼
                           ┌─────────────┐
                           │  IndexedDB  │
                           └─────────────┘
```

**Message Types**:
| Message | From | To | Description |
|---------|------|-----|-------------|
| `ANALYZE_PAGE` | Popup | Background → Content | 触发页面分析 |
| `ANALYSIS_RESULT` | Content | Background → Popup | 返回分析结果 |
| `START_TRAVERSAL` | Popup | Background | 开始自动遍历 |
| `TRAVERSAL_PROGRESS` | Background | Popup | 遍历进度更新 |
| `EXPORT_PROJECT` | Popup | Background | 触发项目导出 |
| `STORAGE_UPDATE` | Background | Popup | 数据变更通知 |

## Summary

所有技术选型研究完成，无未解决的 NEEDS CLARIFICATION 项。主要决策：

1. **Chrome Extension**: Manifest V3 + Service Worker
2. **组件识别**: CSS 类名启发式规则
3. **数据存储**: Dexie.js (IndexedDB)
4. **模板引擎**: Handlebars
5. **项目导出**: JSZip
6. **自动遍历**: Content Script 点击模拟 + MutationObserver

可以进入 Phase 1 设计阶段。
