# AGENTS.md — 鲸语维护手册

给接手维护的 AI（未来的我）：先读本文件 + ARCHITECTURE.md + CHANGELOG.md，
即可恢复全部上下文，不必通读代码。

## 架构（单一 React 源码，v2.4.3 落地）

- `client/src/App.tsx` — 全部 UI 与战斗循环；不 import 空间 SDK / api。
- `client/src/game.ts` — 数据表+纯逻辑引擎；`VERSION`/`EDITION` 单一源。
  加内容/改数值先看这里。
- `client/src/monsters.ts` / `skins.ts` / `assets/*.webp` — 美术唯一源。
- `client/src/save-adapter.ts` — 存档适配契约；VPM 本地实现
  （localStorage `jingyu-save`），空间版后端实现只在空间侧注入。
- `client/vpm.html` + `client/src/main.vpm.tsx` — VPM/独立页入口。
- `client/build-vpm.mjs` — Bun 构建分离产物+自检（见 ARCHITECTURE.md）。
- `tools/smoke.mjs` — jsdom 真实加载产物冒烟（老存档+新玩家）。
- `tools/slice-assets.py` — 精灵表切图抠图，产物直达 `client/src/assets/`。
- `module/` — VPM 宿主（Java WebView 页+module.json）；assets 由 CI 构建
  生成，不入仓库。`vodplus-sdk/` 打包 SDK（jar 以 b64 入仓，CI 还原）。

## 铁律

1. **单一源码**（主人 2026-12-30 定）：只维护一份 React 源码，构建静态
   产物（html/css/js/img 分离，禁 base64 内嵌）同时供空间版与 VPM 版；
   禁止第二套 UI、禁止人工双边同步。旧原生 JS 已于 v2.4.3 删除，
   不要复活。空间侧只多宿主壳（main.tsx/api.ts/index.html），游戏源码
   与美术必须与本仓库逐字一致，改完两边同版。
2. 美术只放压缩 WebP（`client/src/assets/`，单张 < 80KB），仓库 < 10MB。
   管线：AI 精灵表放 `art-src/`（不入仓）→ slice-assets.py 切图 →
   `client/src/assets/`。画风 Q 版卡通（主人选定，否决代码画占位）。
3. 存档结构变更必须 bump 存档 `v` 并在 `parseSave` 写迁移/清洗，
   禁止让老存档崩或被重置。
4. 数值平衡改动在 CHANGELOG 记一句理由；发版升版同步：`game.ts`
   VERSION/EDITION、`module/module.json`（version+versionCode）、
   `package.json`、`module/MARKET.md`、CHANGELOG。
5. 推送 GitHub 用专用细粒度 PAT（custom.github-jingyu，覆盖 jingyu +
   JLPlay-market），Git Data API 无需主人审批；主人已全权委托开发维护。

## 发布流程

1. 本地：`bun install && bun run typecheck && bun client/build-vpm.mjs
   && node tools/smoke.mjs` 全绿 + 超级倍速试玩（见下）。
2. 推 main（PAT）：`ci.yml` 校验，`module.yml` 构建产物进模块 assets、
   版本断言、冒烟、打包、包目录核对（React 产物在包/原生残留不在包）、
   发 Release `jingyu-v<版本>-any.vpm`。
3. 核对 Release 包目录，同步鲸落市场条目 version/url/size/sha256
   （市场只留最新 3 版），同步 Muse 空间同版。

## 试玩验收规矩（主人 2026-12-28 定）
- 隐藏超级倍速：连点版本号徽标 7 次开关开发者模式，速度按钮多出 10x/20x
  档（主循环分子步进结算，不写存档、不向玩家宣传、不进更新日志/市场文案）。
  每版开发完用它加速全程试玩：主线/副本/裂缝/转职/图鉴/成就/存档迁移，
  再正常速度抽查关键战斗；问题记 PLAYTEST.md 修完再发，汇报说明覆盖与修复。
- 整个游戏过程不能有明显 bug 和糟糕体验；设计原则「越玩越上头」：每个系统
  要有即时反馈和下一步钩子（掉装惊喜、图鉴问号、保底进度可见、每日目标、
  战力跳涨、收集差最后一件），避免长时间无收获空窗期。

## 发版冒烟铁律（2026-12-28 主人实机半残教训）
- 每次发 VPM 前必须真实加载分离产物冒烟：`node tools/smoke.mjs`
  （jsdom 经本地 http 加载 game.html+assets，注入老存档种子，零报错+
  按钮有标签+版本号徽标+老档等级显示才发；CI 的 module.yml 同样拦截）。
