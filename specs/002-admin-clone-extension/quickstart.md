# Quickstart: Admin Clone Extension

**Feature**: 002-admin-clone-extension  
**Date**: 2025-11-29

## Prerequisites

- Node.js 18+ (推荐 20 LTS)
- pnpm 8+ (推荐) 或 npm 9+
- Chrome 浏览器 (最新稳定版)
- VS Code (推荐，含扩展开发工具)

## Quick Setup

```bash
# 1. 克隆仓库并进入项目目录
cd /path/to/admin-clone-extension

# 2. 安装依赖
pnpm install

# 3. 构建扩展
pnpm build

# 4. 在 Chrome 中加载扩展
# - 打开 chrome://extensions/
# - 启用"开发者模式"
# - 点击"加载已解压的扩展程序"
# - 选择 dist/ 目录
```

## Development Mode

```bash
# 启动开发服务器（支持热重载）
pnpm dev

# 每次代码变更后，在 Chrome 扩展页面点击刷新图标
```

## Project Structure

```
admin-clone-extension/
├── src/
│   ├── manifest.json         # Chrome Extension 配置
│   ├── background/           # Service Worker
│   ├── content-scripts/      # 页面注入脚本
│   ├── popup/                # 插件弹出面板 (React)
│   └── core/                 # 核心业务逻辑
├── tests/
├── dist/                     # 构建输出
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Key Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | 启动开发模式，监听文件变化 |
| `pnpm build` | 构建生产版本 |
| `pnpm test` | 运行单元测试 |
| `pnpm test:e2e` | 运行端到端测试 |
| `pnpm lint` | 代码风格检查 |
| `pnpm type-check` | TypeScript 类型检查 |

## Basic Usage

### 1. 分析单个页面

1. 打开目标管理后台页面（需已登录）
2. 点击浏览器工具栏的扩展图标
3. 点击"分析当前页面"
4. 查看识别出的组件列表
5. 点击"生成代码"预览代码

### 2. 分析菜单结构

1. 在管理后台首页点击扩展图标
2. 点击"分析菜单"
3. 查看识别出的菜单树结构

### 3. 自动遍历所有页面

1. 先完成菜单分析
2. 点击"开始遍历"
3. 等待自动分析完成（可随时暂停）
4. 查看分析进度和结果

### 4. 导出项目

1. 完成页面分析后
2. 点击"导出项目"
3. 选择项目名称
4. 下载 ZIP 文件

### 5. 运行导出的项目

```bash
# 解压下载的 ZIP 文件
unzip my-admin-clone.zip
cd my-admin-clone

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:5173
```

## Development Tips

### 调试 Content Script

1. 打开目标页面
2. 按 F12 打开开发者工具
3. 在 Sources 面板找到 `content-script.js`
4. 设置断点调试

### 调试 Background Script

1. 打开 `chrome://extensions/`
2. 点击扩展的"Service Worker"链接
3. 在打开的 DevTools 中调试

### 调试 Popup

1. 右键点击扩展图标
2. 选择"检查弹出内容"
3. 在打开的 DevTools 中调试

## Troubleshooting

### 扩展加载失败

- 确保 `manifest.json` 语法正确
- 检查是否有缺失的必需权限
- 查看 Chrome 扩展页面的错误信息

### Content Script 不工作

- 确保页面已添加到 `manifest.json` 的 `matches` 配置
- 检查是否被 CSP (Content Security Policy) 阻止
- 尝试刷新页面或重新加载扩展

### 组件识别不准确

- 检查目标页面使用的 UI 框架
- 查看控制台是否有识别相关的日志
- 可在 `component-detector.ts` 中添加新的识别规则

### IndexedDB 存储问题

- 打开 DevTools > Application > IndexedDB
- 检查 `AdminCloneDB` 数据库状态
- 如有损坏，可删除数据库后重新创建

## Next Steps

- 查看 [data-model.md](./data-model.md) 了解数据结构
- 查看 [research.md](./research.md) 了解技术决策
- 查看 [contracts/](./contracts/) 了解 API 契约
