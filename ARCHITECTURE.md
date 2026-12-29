# 单源码双产物架构（v2.4.3 落地完成）

定案与现状：**React 源码一份，构建后的静态产物两边共用**。此前空间版
React 与仓库/VPM 原生 JS 两套 UI 分叉、人工同步多次不一致；v2.4.1 定案、
v2.4.2 空间侧备好构建、v2.4.3 React 源码导入本仓库、CI 切换、原生 JS
整套删除，迁移完成。

## 源码布局（唯一源，在本仓库）

- `client/src/App.tsx` — 全部 UI 与战斗循环；不 import 空间 SDK / api。
- `client/src/game.ts` — 数据与纯逻辑引擎；`VERSION`/`EDITION` 单一源，
  空间徽标与 VPM 包版本都读这里，发版只改这一处（module.json 同步）。
- `client/src/monsters.ts` / `skins.ts` / `assets/*.webp` — 美术唯一源，
  禁止任一产物单独加图。切图工具 `tools/slice-assets.py` 产物直达
  `client/src/assets/`。
- `client/src/save-adapter.ts` — 两边唯一差异的收敛点（见下）。
- `client/vpm.html` + `client/src/main.vpm.tsx` — VPM/独立页入口
  （localStorage `jingyu-save`，沿用原生 JS 版 key，老档延续）。
- 空间版宿主壳（`main.tsx`/`api.ts`/`index.html`，接后端 actions 存档）
  只在 Muse 空间侧，不入本仓库；游戏源码与美术与本仓库逐字一致。

## 产物与构建

`bun client/build-vpm.mjs [outdir]`（默认 `client/dist-vpm/`）：分离文件
静态产物（`index.html`+`game.html` 双入口、`assets/*.js|css|webp`，
相对路径 `./assets/...`，不内嵌 base64）。VPM 宿主兼容处理：IIFE 经典
脚本（避 WebView file:// module CORS 白屏）、script 移 `</body>` 前、
去 `crossorigin`。构建末尾自检：引用全存在、禁 base64/绝对路径/
module 残留、JS 含 VERSION 与存档 key、无空间 SDK 泄漏，不过 exit 非零。
`build-info.json` 带版本号+文件清单供 CI 断言。

## CI

- `.github/workflows/ci.yml`：bun install → typecheck → build-vpm 自检
  → `tools/smoke.mjs` 真实加载产物（老存档种子+新玩家选职业，零报错、
  按钮有标签）→ 仓库体积预算 <10MB。
- `.github/workflows/module.yml`（Build VPM）：还原 SDK 二进制 → bun
  install → typecheck → build-vpm 直达 `module/src/main/assets`
  （构建先清空，不许与旧产物混包）→ 断言 build-info 版本 ==
  module.json → 冒烟 → 还原图标 → module-check → Gradle 打包 →
  包目录核对（`assets/game.html`/`build-info.json`/`assets/assets/vpm-*.js`
  在包，`assets/js|img|style.css` 原生残留不在包）→ 发 Release。

## 发版流程

1. 只改这一份源码，`game.ts` 升 `VERSION`，同步 `module/module.json`
   （version+versionCode）、`package.json`、`module/MARKET.md`、CHANGELOG。
2. 超级倍速试玩 + 本地冒烟（见 AGENTS.md）。
3. 推 main：CI 与 Build VPM 自动跑，Release 出 `jingyu-v<版本>-any.vpm`。
4. 核对包目录（CI 已断言，人工再看一眼清单），同步鲸落市场条目
   version/url/size/sha256，市场只留最新 3 版。
5. 同步 Muse 空间（同一份 client 源码+空间宿主壳），版本号徽标一致。
