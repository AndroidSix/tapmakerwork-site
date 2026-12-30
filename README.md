# TapMakerWork 官网

创建于 2026-09-21

TapMakerWork（TapTap Maker 第三方桌面 IDE）产品官网静态站。

## 托管

**GitHub Pages**（Gitee 官网仓已删除，不再维护）

| 用途 | 地址 |
|------|------|
| 站点源码 + 发布 | [github.com/AndroidSix/tapmakerwork-site](https://github.com/AndroidSix/tapmakerwork-site) |
| 线上访问 | [androidsix.github.io/tapmakerwork-site](https://androidsix.github.io/tapmakerwork-site/) |
| 产品主仓（Gitee） | [gitee.com/AndroidSUP/tap-maker-work](https://gitee.com/AndroidSUP/tap-maker-work) |

官网源码只在本 GitHub 仓维护；产品本体、Issue、PR 仍以 Gitee 主仓为准。

## 内容来源

文案与功能说明来自主仓：

- 主仓：[gitee.com/AndroidSUP/tap-maker-work](https://gitee.com/AndroidSUP/tap-maker-work)
- 镜像：[github.com/AndroidSix/TapMakerWork](https://github.com/AndroidSix/TapMakerWork)

## 结构

```text
index.html                      # 单页官网
radar.html                      # 新游雷达网页版
css/styles.css                  # 与桌面 IDE 对齐的灰蓝主题与共用组件
css/radar.css                   # 雷达看板
js/site.js                      # 共用外观设置与移动导航
js/download.js                  # 安装包版本与设备推荐
js/radar-core.js                # 与桌面端对齐的计算
js/radar-app.js                 # 看板交互
data/                           # 榜单快照 + 安装包版本
data/release.json               # 最新安装包版本（CI 同步）
scripts/fetch-radar.mjs         # 拉取 TapTap / Steam 并写快照
scripts/sync-release.mjs        # 从 GitHub Releases 同步版本
assets/                         # 图标、赞助收款码、演示视频
assets/demo/                    # 核心演示 + 内置工具录屏
.github/workflows/pages.yml     # GitHub Pages 自动部署
```

## 安装包版本同步

创建于 2026-09-28

下载区版本与直链由 `data/release.json` 驱动，页面加载时自动套用。

本地手动同步：

```bash
node scripts/sync-release.mjs
```

Actions：每 6 小时拉取 `AndroidSix/TapMakerWork` 的最新版本，有变化才写回并发布。在 **Deploy GitHub Pages → Run workflow** 选择 `release` 可手动同步；主仓也可发 `repository_dispatch`（`release-published`）即时同步。

## 新游雷达网页版

创建于 2026-09-28

页面：`radar.html`。榜单、每日上线、洞察、分析台和可视化与桌面端同一套计算。浏览器不能直连 TapTap / Steam，页面读取 `data/` 里的快照。

本地更新快照：

```bash
node scripts/fetch-radar.mjs
```

Actions 计划在每 4 小时的第 27 分钟拉取雷达快照（北京时间 00:27、04:27、08:27、12:27、16:27、20:27），写回 `main` 后发布。

GitHub 的定时触发可能延迟或漏跑。快照未更新时，先在 Actions 查看有没有对应的 `schedule` 运行：没有记录就无法从任务日志定位；有记录则查看 `refresh` 和 `deploy` 的结果。需要立即刷新时，可在 **Deploy GitHub Pages → Run workflow** 选择 `radar`。

## 本地预览

浏览器直接打开 `index.html`，或：

```bash
python3 -m http.server 8080
```

## 发布

首次切换时，先在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**，再推送含统一工作流的 `main`。推送 `main`、定时任务写入新数据或同步到新版本后，都由同一个 `deploy` 任务发布。

```bash
git push origin main
```

如果数据已写入 `main` 但 Pages 部署失败，恢复后可在 **Deploy GitHub Pages → Run workflow** 选择 `publish`，只发布最新的 `main`，不重新抓取数据。

发布后验证：打开 `radar.html` 确认榜单与「每日上线」能加载，页面快照时间对应本次更新；打开首页下载区，确认版本和安装包链接与 `data/release.json` 一致。定时更新只应产生一次 Pages 部署，版本无变化时不部署。

## 视觉说明

- 配色对齐桌面 IDE（中性灰背景、灰色面板、蓝色操作按钮）
- 首页与新游雷达默认**跟随系统**，系统切换时实时更新；导航栏「外观」可选跟随系统 / 浅色 / 深色，手动设置保存在当前浏览器并在两页共享
- 首页首屏展示随页面外观变化的工作台示意；演示视频来自已有录屏
- 字体使用系统栈优先，避免国内环境访问 Google Fonts 失败

## 文案口径

- 主仓 / Issue / PR：**GitHub** `AndroidSix/TapMakerWork`
- Gitee：国内镜像下载
- 当前安装包版本由 `data/release.json` 驱动；同步数据不可用时，下载入口回退到 GitHub Releases
- 含社区 QQ 群、内置工具介绍（图片压缩 / 新游雷达）与后续开发计划摘要
