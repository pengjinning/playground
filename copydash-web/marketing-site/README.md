# Admin Clone Chrome 扩展营销站点

React + TypeScript + Vite 构建的单页网站，用来宣传 Admin Clone Chrome 扩展，并提供 ZIP 下载与安装指引。

## 技术栈

- React 19 + TypeScript 5
- Vite 5.2（`.nvmrc` 默认 Node v21.0.0，也兼容 Node >= 18）
- 纯静态构建，dist 输出可直接放入任何 Nginx/静态文件服务

## 快速开始

```bash
nvm use
npm install
npm run dev
```

> `nvm use` 会读取仓库根目录的 `.nvmrc` 并切换到 21.0.0；如果你本地已经是 Node 21，无需切换。

## 构建与部署

```bash
npm run build
```

编译产物位于 `dist/`：

- `index.html`：单页入口
- `assets/`：打包后的 JS/CSS
- `downloads/`：自动复制 `public/downloads` 下的 ZIP

在 Nginx 中可使用最简配置：

```nginx
server {
    listen 80;
    server_name admin-clone.site;
    root /var/www/admin-clone/dist;
    location / {
        try_files $uri $uri/ /index.html;
    }
    add_header Cache-Control "public, max-age=31536000" always;
}
```

> 若放在静态对象存储（OSS、COS、S3），同样只需上传 `dist/` 内容并开启 `index.html` 作为默认文档。

## 更新 ZIP 下载包

1. 在 Chrome 插件源码目录（与本仓库同级）执行 `npm install && npm run build` 生成最新 `dist/`。
2. 将 `dist/` 压缩为 `admin-clone-extension.zip`。
3. 覆盖 `public/downloads/admin-clone-extension.zip`（或在 CI 中自动复制）。
4. 重新运行 `npm run build` 以便输出最新静态资源。

网站会在多个 CTA（导航、Hero、安装区、页尾）指向 `/downloads/admin-clone-extension.zip`，不用修改代码即可复用。

## 内容结构

- `src/data/siteContent.ts`：所有文案/数据配置（特性、工作流、价格、FAQ 等）。
- `public/downloads`：静态 ZIP、示例文件。
- `src/App.tsx`：单页布局与表单逻辑。

如需改版，仅调整数据文件即可，不影响组件结构。
