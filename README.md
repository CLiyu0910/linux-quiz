# Linux 系统及应用 · 期末复习题库

**[一键下载最新版离线题库（HTML）](https://github.com/CLiyu0910/linux-quiz/releases/latest/download/linux-quiz.html)** · [在线练习](https://linux-quiz.cliyu0910o-o.workers.dev/) · [历史版本](https://github.com/CLiyu0910/linux-quiz/releases)

把 `linux-quiz.html` 保存到设备，用浏览器打开即可离线答题。下载链接始终指向最新发布的版本。已下载的文件不会自动更新，需要时点同一个链接重新下载。

练习记录保存在当前浏览器中。换文件、浏览器或设备前，建议在「练习记录」中导出备份，在新版中导入。导入会替换目标页面的已有记录。

## 基础版怎么练

首页默认只练基础题。选择「常见应用」可练习创建用户、换算权限和挂载分区等操作。模拟考试从全部六章组卷，共 49 题，基础题 80 分、常见应用 20 分。五种题型的分值来自考试通知，题数与难度比例是练习安排。

从 380 题版升级时，同一浏览器和网址下会自动迁移仍保留题目的进度。删去部分题目的旧答卷按剩余题目回顾，不重新换算成百分制成绩。原始记录留在原浏览器，可在「练习记录」中导出。离线版换文件前请手动导出备份。

## 维护和发布

本仓库公开。请勿提交账号文件、个人进度、课件或本地备份。题库更新只需修改 `public/index.html`。

本机最简单的做法是保存桌面同名 HTML 文件，双击项目根目录的 `发布桌面题库.cmd`，核对地址后输入 Y。脚本仅提交题库首页。请在网页和桌面两种修改方式中选择一种，避免旧副本覆盖新版本。

1. 在 GitHub 替换 `public/index.html`，保留文件名。也可在本机修改该文件后，运行 `node tools/check.mjs` 检查题库，再提交到 `main`。
2. 题库提交到 `main` 后，Cloudflare 更新网页，GitHub Actions 同时检查并将同一份 HTML 发布至 Releases。两边分别成功后，刷新网页或用上面的固定链接下载新版即可。[查看离线版发布状态](https://github.com/CLiyu0910/linux-quiz/actions/workflows/release.yml)
3. 本机若仍在修改桌面上的 `Linux系统及应用-期末复习题库.html`，在项目根目录用 `node tools/sync.mjs` 将它同步到发布目录，检查差异后再提交。目标文件有未提交修改时，同步会停止。

## Cloudflare 配置

使用 GitHub 连接到本仓库，生产分支选 `main`，根目录为仓库根目录。Worker 名称为 `linux-quiz`，构建命令为 `node tools/check.mjs`，部署命令为 `npx wrangler deploy`。不需要数据库。

日常更新保留原题号、选项原始下标和存储键，新增题使用新的稳定题号。
