# Admin Clone Extension

🔧 一个 Chrome 扩展，可以分析已登录的管理后台页面，并生成 React + Ant Design + Vite 项目代码。

## 功能特性

- ✅ **单页面分析**：分析当前页面 DOM，识别表格、表单、按钮等 UI 组件
- ✅ **菜单识别**：自动识别侧边栏/顶部菜单结构
- ✅ **自动遍历**：自动点击菜单项，分析所有页面
- ✅ **右侧栏常驻**：一键固定到 Chrome 右侧面板，分析过程不会因 Popup 关闭而中断
- ✅ **代码生成**：为每个识别的组件生成 React + Antd 代码
- ✅ **项目导出**：将分析结果导出为完整的 Vite 项目 (ZIP)
- ✅ **会话管理**：管理历史分析会话
- ✅ **交互捕获**：遍历页面时可自动切换 Tabs、Segmented/Radio 组，或点击带 `data-admin-clone-trigger` 等标记的按钮，生成交互后的页面快照

## 安装

### 开发模式

1. 克隆仓库

```bash
git clone <repository-url>
cd copydash
```

2. 安装依赖

```bash
npm install
```

3. 构建扩展

```bash
npm run build
```

4. 在 Chrome 中加载扩展
   - 打开 `chrome://extensions/`
   - 启用"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择 `dist` 目录

### 开发

```bash
# 开发模式（热重载）
npm run dev

# 类型检查
npm run type-check

# 代码格式化
npm run format

# 代码检查
npm run lint
```

## 使用说明

0. **固定到侧栏（可选）**
   - 点击 Popup 右上角的"固定到侧栏"按钮
   - Chrome 会在右侧面板中打开扩展，分析时窗口不会自动关闭
   - 若浏览器未展示侧栏，可在地址栏输入 `chrome://flags/#side-panel-unified-clobbering` 确保该功能已启用
   - 也可以在页面空白位置右键，选择"在侧栏打开 Admin Clone"快速唤起

1. **分析页面**
   - 打开任意管理后台页面
   - 点击扩展图标打开 Popup
   - 点击"分析当前页面"按钮

2. **分析菜单**
   - 在首页点击"分析菜单结构"
   - 查看识别到的菜单树

3. **自动遍历**
   - 分析菜单后，点击"开始遍历"
   - 扩展会自动点击每个菜单项并分析页面
   - 可以暂停/继续/停止遍历

4. **交互捕获**
   - 页面加载后会自动检测常见 Tab/切换组件（Ant Design Tabs、Segmented、Radio Button 等）
   - 如需自动触发特定按钮，请在目标元素上添加任意以下属性：`data-admin-clone-trigger` / `data-auto-trigger` / `data-clone-trigger`
   - 每次交互会被单独分析，并在“页面”Tab 中以标签形式展示

5. **导出项目**
   - 分析完成后，点击"导出项目"
   - 输入项目名称
   - 下载 ZIP 文件

6. **运行导出的项目**

```bash
cd <exported-project>
npm install
npm run dev
```

## 技术栈

- **扩展框架**: Chrome Manifest V3
- **前端**: React 18 + TypeScript 5
- **UI 库**: Ant Design 5
- **构建工具**: Vite + @crxjs/vite-plugin
- **存储**: Dexie.js (IndexedDB)
- **打包**: JSZip

## 项目结构

```
src/
├── background/          # Service Worker
├── content-scripts/     # Content Scripts
│   ├── analyzers/       # DOM 分析器
│   └── traverser/       # 页面遍历器
├── core/                # 核心模块
│   ├── generators/      # 代码生成器
│   ├── messaging/       # 消息传递
│   ├── storage/         # 数据存储
│   ├── types/           # TypeScript 类型
│   └── utils/           # 工具函数
└── popup/               # Popup UI
    ├── components/      # React 组件
    ├── hooks/           # React Hooks
    └── utils/           # UI 工具
```

## 支持的组件类型

| 组件类型 | 检测特征 | 生成的 Antd 组件 |
|---------|---------|-----------------|
| Table | ant-table, el-table | Table |
| Form | ant-form, el-form | Form |
| Button | ant-btn, el-button | Button |
| Modal | ant-modal, el-dialog | Modal |
| Card | ant-card, el-card | Card |
| Tabs | ant-tabs, el-tabs | Tabs |
| Menu | ant-menu, el-menu | Menu |

## 支持的 UI 框架

输入（源页面）:
- Ant Design (React)
- Element Plus (Vue)
- Arco Design

输出（生成代码）:
- React + Ant Design + Vite

## 自动交互支持范围

- **Tabs**：Ant Design Tabs、Ant Pro Card Tabs、Element Plus Tabs、Arco Tabs，或任意带 `role="tablist"` 的结构
- **切换类组件**：Ant Segmented、Ant Radio Button、Ant Button Group、Element Radio Button 等
- **显式标记按钮**：带 `data-admin-clone-trigger` / `data-auto-trigger` / `data-clone-trigger` 属性的按钮/链接/自定义组件；会跳过包含“删除/移除/关闭”等危险关键词的按钮
- 最多会为每个页面自动采集 5 个交互快照，避免生成数量失控

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

## 更新日志

### v0.1.0

- 初始版本
- 支持单页面分析
- 支持菜单识别
- 支持自动遍历
- 支持项目导出
