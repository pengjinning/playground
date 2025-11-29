# readme

## TODO 状态

- [x] 在 `cicd/scripts` 文件夹新增一键打包脚本，完成 build → zip → 同步复制到 `/Users/ningjinpeng/Desktop/git/github/admin-clone` Git 仓库并自动提交。
- [x] 提供脚本把生成的 zip 上传到服务器 `124.220.58.234:/var/www/html/weiyuai/download`。
- [x] 根据当前项目创建 `cicd/docs/readme.md` & `cicd/docs/readme.zh.md`。 **请手动将两份文档拷贝到 `/Users/ningjinpeng/Desktop/git/github/admin-clone/README.md` 与 README.zh.md 中（当前工作区无法直接写入）。**

## 使用说明

### 1. package_and_sync.sh

```
chmod +x cicd/scripts/package_and_sync.sh   # 首次赋予执行权限
cicd/scripts/package_and_sync.sh
```

- 自动运行 `npm install && npm run build`。
- 最新包固定命名为 `cicd/output/admin-clone.zip`，脚本会在覆盖前把旧文件重命名为 `admin-clone-<timestamp>.zip` 作为备份。
- 同步 `dist/` 与 zip 至 `/Users/ningjinpeng/Desktop/git/github/admin-clone`，并以 `chore: update admin-clone dist` 自动提交。

### 2. upload_zip.sh

```
chmod +x cicd/scripts/upload_zip.sh   # 首次赋予执行权限
cicd/scripts/upload_zip.sh
```

- 自动读取 `cicd/output/admin-clone.zip` 并上传至 `root@124.220.58.234:/var/www/html/weiyuai/download`。
- 上传前会在服务器端检测 `admin-clone.zip`，若存在则先重命名为 `admin-clone-<timestamp>.zip` 再覆盖。

### 3. README 模板

- 英文版：`cicd/docs/readme.md`
- 中文版：`cicd/docs/readme.zh.md`

> 复制命令示例（在可访问 admin-clone 仓库的终端执行）：

```
cp cicd/docs/readme.md /Users/ningjinpeng/Desktop/git/github/admin-clone/README.md
cp cicd/docs/readme.zh.md /Users/ningjinpeng/Desktop/git/github/admin-clone/README.zh.md
```
