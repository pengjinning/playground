# readme

TODO:

- [x] 在 cicd/scripts 文件夹创建脚本，将 dist 内容上传到服务器 154.89.155.120，/var/www/html/adminclone 文件夹

## 使用

```bash
chmod +x cicd/scripts/deploy.sh
DEPLOY_USER=root \
DEPLOY_HOST=154.89.155.120 \
DEPLOY_PATH=/var/www/html/adminclone \
./cicd/scripts/deploy.sh
```

> 可选环境变量：`DEPLOY_PORT`（默认为 22）、`BUILD_CMD`（默认会根据是否存在 `pnpm-lock.yaml` 自动选择 `--frozen-lockfile` 或 `--no-frozen-lockfile`）。脚本将通过 `rsync` 直接同步 `dist/` 内容并清理远端多余文件。
