# Linux 系统及应用 · 期末复习题库

`public/index.html` 是完整题库。只发布 `public`。账号文件、个人进度、课件和历史备份均留在本机。

## 更新

1. 在 GitHub 替换 `public/index.html`，保留文件名。也可在本机修改该文件后，运行 `node tools/check.mjs` 检查题库，再提交到 `main`。
2. Cloudflare 部署成功后，同学刷新原网址即可。始终分享正式网址，预览网址只用来测试。
3. 本机若仍在修改桌面上的 `Linux系统及应用-期末复习题库.html`，在项目根目录用 `node tools/sync.mjs` 将它同步到发布目录，检查差异后再提交。目标文件有未提交修改时，同步会停止。

## Cloudflare 配置

使用 GitHub 连接到本仓库，生产分支选 `main`，根目录为仓库根目录。Worker 名称为 `linux-quiz`，构建命令为 `node tools/check.mjs`，部署命令为 `npx wrangler deploy`。不需要数据库。

## 保留做题进度

首次从本地文件迁移时，在原文件的“练习记录”中导出备份，然后在网页同一位置导入。导入会替换该浏览器在此站点的已有进度。切换浏览器、设备或域名前也应先导出。日常更新保留原题号、选项原始下标和存储键，新增题使用新的稳定题号。
