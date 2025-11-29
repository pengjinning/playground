# Data Model: Admin Clone Extension

**Feature**: 002-admin-clone-extension  
**Date**: 2025-11-29  
**Status**: Complete

## Entity Relationship Diagram

```
┌─────────────────────┐
│   AnalysisSession   │
├─────────────────────┤
│ id: number (PK)     │
│ name: string        │
│ sourceUrl: string   │
│ createdAt: Date     │
│ updatedAt: Date     │
│ status: SessionStatus│
│ totalPages: number  │
│ analyzedPages: number│
└─────────┬───────────┘
          │ 1:N
          ▼
┌─────────────────────┐       ┌─────────────────────┐
│       Page          │       │        Menu         │
├─────────────────────┤       ├─────────────────────┤
│ id: number (PK)     │       │ id: number (PK)     │
│ sessionId: number(FK)│      │ sessionId: number(FK)│
│ url: string         │       │ items: MenuItem[]   │
│ title: string       │       │ extractedAt: Date   │
│ analyzedAt: Date    │       └─────────────────────┘
│ layout: LayoutInfo  │
│ status: PageStatus  │
└─────────┬───────────┘
          │ 1:N
          ▼
┌─────────────────────┐
│     Component       │
├─────────────────────┤
│ id: number (PK)     │
│ pageId: number (FK) │
│ type: ComponentType │
│ name: string        │
│ config: object      │
│ position: Position  │
│ children: Component[]│
│ rawHtml?: string    │
└─────────────────────┘
```

## Entity Definitions

### AnalysisSession

代表一次完整的管理后台分析会话。

```typescript
interface AnalysisSession {
  id?: number;                    // 自增主键
  name: string;                   // 会话名称（用户可编辑）
  sourceUrl: string;              // 分析的管理后台根URL
  createdAt: Date;                // 创建时间
  updatedAt: Date;                // 最后更新时间
  status: SessionStatus;          // 会话状态
  totalPages: number;             // 总页面数
  analyzedPages: number;          // 已分析页面数
}

type SessionStatus = 
  | 'idle'          // 空闲
  | 'analyzing'     // 正在分析
  | 'paused'        // 已暂停
  | 'completed'     // 已完成
  | 'error';        // 错误
```

### Page

代表一个被分析的页面。

```typescript
interface Page {
  id?: number;                    // 自增主键
  sessionId: number;              // 所属会话ID
  url: string;                    // 页面URL
  title: string;                  // 页面标题
  analyzedAt: Date;               // 分析时间
  layout: LayoutInfo;             // 布局信息
  status: PageStatus;             // 分析状态
}

type PageStatus = 
  | 'pending'       // 待分析
  | 'analyzing'     // 正在分析
  | 'completed'     // 已完成
  | 'failed';       // 失败

interface LayoutInfo {
  type: 'sidebar-left' | 'sidebar-right' | 'top-nav' | 'custom';
  hasSidebar: boolean;
  hasHeader: boolean;
  hasFooter: boolean;
  contentSelector: string;        // 主内容区域选择器
}
```

### Component

代表页面中识别出的 UI 组件。

```typescript
interface Component {
  id?: number;                    // 自增主键
  pageId: number;                 // 所属页面ID
  type: ComponentType;            // 组件类型
  name: string;                   // 组件名称（用于生成代码）
  config: ComponentConfig;        // 组件配置
  position: Position;             // 在页面中的位置
  children?: Component[];         // 子组件
  rawHtml?: string;               // 原始HTML（用于未识别组件）
  recognized: boolean;            // 是否被识别
}

type ComponentType = 
  | 'table'
  | 'form'
  | 'menu'
  | 'button'
  | 'input'
  | 'select'
  | 'card'
  | 'tabs'
  | 'modal'
  | 'pagination'
  | 'breadcrumb'
  | 'search-bar'
  | 'toolbar'
  | 'container'                   // 通用容器（未识别组件）
  | 'custom';

interface Position {
  top: number;
  left: number;
  width: number;
  height: number;
  selector: string;               // CSS选择器
}
```

### ComponentConfig（按类型细分）

```typescript
// 表格配置
interface TableConfig {
  columns: TableColumn[];
  hasPagination: boolean;
  hasSelection: boolean;
  hasActions: boolean;
  bordered: boolean;
  size: 'small' | 'middle' | 'large';
}

interface TableColumn {
  key: string;
  title: string;
  dataType: 'string' | 'number' | 'date' | 'link' | 'image' | 'action' | 'boolean';
  width?: number;
  fixed?: 'left' | 'right';
  sortable?: boolean;
  filterable?: boolean;
}

// 表单配置
interface FormConfig {
  fields: FormField[];
  layout: 'horizontal' | 'vertical' | 'inline';
  labelCol?: number;              // 标签栅格宽度
  wrapperCol?: number;            // 内容栅格宽度
  hasSubmit: boolean;
  hasReset: boolean;
}

interface FormField {
  key: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required: boolean;
  disabled: boolean;
  options?: SelectOption[];       // 用于select/radio/checkbox
  rules?: ValidationRule[];
}

type FormFieldType = 
  | 'input'
  | 'password'
  | 'number'
  | 'textarea'
  | 'select'
  | 'multi-select'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'date'
  | 'datetime'
  | 'daterange'
  | 'upload'
  | 'cascader'
  | 'tree-select';

interface SelectOption {
  label: string;
  value: string | number;
}

interface ValidationRule {
  type: 'required' | 'email' | 'url' | 'pattern' | 'min' | 'max';
  message?: string;
  value?: any;
}

// 菜单配置（内联在MenuItem中）
interface MenuConfig {
  mode: 'vertical' | 'horizontal' | 'inline';
  theme: 'light' | 'dark';
  collapsed: boolean;
}

// 按钮配置
interface ButtonConfig {
  text: string;
  type: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  icon?: string;
  danger?: boolean;
  loading?: boolean;
}

// 搜索栏配置
interface SearchBarConfig {
  fields: FormField[];
  hasSearch: boolean;
  hasReset: boolean;
  expandable: boolean;
}

// 工具栏配置
interface ToolbarConfig {
  buttons: ButtonConfig[];
  position: 'top' | 'bottom';
}

// 通用配置（未识别组件）
interface ContainerConfig {
  className: string;
  style: Record<string, string>;
  htmlComment: string;            // 原始HTML作为注释
}

type ComponentConfig = 
  | TableConfig 
  | FormConfig 
  | MenuConfig 
  | ButtonConfig 
  | SearchBarConfig 
  | ToolbarConfig 
  | ContainerConfig;
```

### Menu & MenuItem

代表导航菜单结构。

```typescript
interface Menu {
  id?: number;                    // 自增主键
  sessionId: number;              // 所属会话ID
  items: MenuItem[];              // 顶级菜单项
  config: MenuConfig;             // 菜单配置
  extractedAt: Date;              // 提取时间
}

interface MenuItem {
  key: string;                    // 唯一标识
  label: string;                  // 显示文本
  path?: string;                  // 链接路径
  icon?: string;                  // 图标名称（映射到Ant Design Icons）
  iconRaw?: string;               // 原始图标类名
  children?: MenuItem[];          // 子菜单
  disabled?: boolean;
  visible: boolean;               // 是否可见
  level: number;                  // 层级（0-based）
}
```

### Project（导出项目结构）

```typescript
interface Project {
  name: string;                   // 项目名称
  sessionId: number;              // 来源会话ID
  files: ProjectFile[];           // 文件列表
  dependencies: Record<string, string>;  // npm依赖
  devDependencies: Record<string, string>;
  generatedAt: Date;
}

interface ProjectFile {
  path: string;                   // 文件路径（相对项目根目录）
  content: string;                // 文件内容
  type: 'tsx' | 'ts' | 'json' | 'html' | 'css' | 'config';
}
```

## Validation Rules

### AnalysisSession
- `name`: 必填，1-100 字符
- `sourceUrl`: 必填，有效 URL 格式
- `status`: 必须是有效枚举值

### Page
- `sessionId`: 必填，必须存在对应 Session
- `url`: 必填，有效 URL 格式
- `title`: 必填，1-200 字符

### Component
- `pageId`: 必填，必须存在对应 Page
- `type`: 必须是有效枚举值
- `name`: 必填，有效的 JavaScript 标识符（用于生成组件名）

### MenuItem
- `key`: 必填，同一菜单内唯一
- `label`: 必填，非空字符串
- `level`: 必须 >= 0

## State Transitions

### SessionStatus

```
         ┌──────────────┐
         │              │
         ▼              │
     ┌───────┐    ┌──────────┐    ┌───────────┐
     │ idle  │───►│ analyzing │───►│ completed │
     └───────┘    └──────────┘    └───────────┘
                       │ ▲              
                       │ │              
                       ▼ │              
                  ┌────────┐           
                  │ paused │           
                  └────────┘           
                       │               
                       ▼               
                  ┌────────┐           
                  │ error  │           
                  └────────┘           
```

### PageStatus

```
     ┌─────────┐    ┌───────────┐    ┌───────────┐
     │ pending │───►│ analyzing │───►│ completed │
     └─────────┘    └───────────┘    └───────────┘
                         │
                         ▼
                    ┌────────┐
                    │ failed │
                    └────────┘
```

## Indexes

### IndexedDB Indexes (Dexie)

```typescript
// Database schema definition
const db = new Dexie('AdminCloneDB');

db.version(1).stores({
  sessions: '++id, name, createdAt, status',
  pages: '++id, sessionId, url, analyzedAt, status',
  components: '++id, pageId, type',
  menus: '++id, sessionId'
});
```

**Index Usage**:
- `sessions.createdAt`: 按时间排序显示历史记录
- `sessions.status`: 筛选进行中的会话
- `pages.sessionId`: 查询某会话的所有页面
- `pages.status`: 筛选待分析页面
- `components.pageId`: 查询某页面的所有组件
- `components.type`: 按类型统计组件
