# AGENTS.md — 鲸语维护手册

给接手维护的 AI（未来的我）：先读本文件 + ROADMAP.md + CHANGELOG.md，
即可恢复全部上下文，不必通读代码。

## 架构

- `js/data.js` — 全部游戏数据表（职业/技能/区域/怪物/装备/词条）。加内容只改这里。
- `js/engine.js` — 纯逻辑（属性/伤害/掉落/经验），无 DOM，Node 可测。
- `js/ui.js` — 界面与战斗循环；存档适配 hatchWidget 状态桥 / localStorage。
- `js/ui-panels.js` — 成长面板（转职/天赋/套装）、成就面板、剧情/离线弹窗队列、战斗特效。
- `js/sound.js` — WebAudio 合成音效，零音频素材。
- `tools/sim.mjs` — 数值模拟（不入游戏）：改 BALANCE/成长曲线后跑它确认通关时长 6~9h（2 倍速）。
- `style.css` — 面板用宿主主题变量（--hatch-widget-*，带 fallback），舞台固定深海配色。
- `tools/build-widget.mjs` — 拼单文件卡片原型 `prototype.html`（生成物，不手改）。

## 铁律

1. 零依赖、零构建；美术素材只放压缩 WebP（`assets/`，单张 < 80KB），仓库体积 < 10MB（主人 2026-12-28 放宽，不要太限制大小）。
   美术管线：AI 生成精灵表放 `art-src/`（不入仓库）→ `python3 tools/slice-assets.py` 切图抠图 → `assets/`（本地原图）→ `node tools/build-assets-data.mjs` 编码为 `js/assets-data.js`（纯文本，随代码入 GitHub 仓库；连接器快照推送不支持二进制）。
   当前画风：Q 版卡通（主人 2026-12-26 选定，否决了代码画的占位小人）。
2. 改 engine 必须同步加/改 `tests/engine.test.mjs`，`node --test` 全绿才提交。
3. 存档结构变更必须 bump `defaultSave().v` 并写迁移，禁止让老存档崩。
4. 单文件尽量 < 600 行；数值平衡改动在 CHANGELOG 里记一句理由。
5. 本地 git 自由提交；推送 GitHub 用仓库专用细粒度 PAT（custom.github-jingyu，
   2026-12-27 主人提供，只覆盖 hjdhnx/jingyu），走 Git Data API 无需主人审批。
   主人已把《鲸语》全权交给 Muse 开发维护；鲸落市场（JLPlay-market）条目更新
   仍走 Muse GitHub 连接器，需主人点一次审批。

## 发布流程

0. 升版本号时同步三处：`module/module.json`、`js/data.js` 的 `JY.VERSION`（资料片名 `JY.EDITION` 随大版本更新）、CHANGELOG/MARKET.md。界面顶栏显示版本号。

1. 本地开发 + 测试 + commit。
2. 更新 Muse 空间（主人游玩入口），无需审批。
3. 用专用 PAT 同步 GitHub 公开仓库跑 CI 发版（无需审批），再同步鲸落市场条目
   version/url/size/sha256（连接器推送需主人点一次审批）。

## 试玩验收规矩（主人 2026-12-28 定）
- 隐藏超级倍速：连点版本号徽标 7 次开关开发者模式，速度按钮多出 10x/20x
  档（主循环分子步进结算，不写存档、不向玩家宣传、不进更新日志/市场文案）。
  每版开发完用它加速全程试玩：主线/副本/裂缝/转职/图鉴/成就/存档迁移，
  再正常速度抽查关键战斗；问题记 PLAYTEST.md 修完再发，汇报说明覆盖与修复。
- 整个游戏过程不能有明显 bug 和糟糕体验；设计原则「越玩越上头」：每个系统
  要有即时反馈和下一步钩子（掉装惊喜、图鉴问号、保底进度可见、每日目标、
  战力跳涨、收集差最后一件），避免长时间无收获空窗期。

## 发版冒烟铁律（2026-12-28 主人实机半残教训）
- 空间版与 VPM 版是两套实现，空间试玩通过不等于 VPM 正常。
- 每次发 VPM 前必须真实加载单文件冒烟：`cd ~/workspace/jingyu/tools/smoke && node run.mjs`
  （jsdom 加载 prototype.html，注入 warrior 存档，零报错+按钮有文本+
  面板非空才发）。改 ui.js 控制栏/启动路径尤其必跑。

## 分离构建铁律（2026-12-29 主人定）
- VPM 构建一律分离文件：game.html 骨架 + style.css + js/*.js + img/*.webp 原样打包，禁止美术 base64 内嵌拼单 HTML。
- build-game-html 组装分离目录；build-assets-data 仅空间版 build-widget 用。冒烟真实加载分离目录验证相对路径。

## 单一源码铁律（2026-12-30 主人定）
鲸语只维护一份 React 源码，构建静态产物（html/css/js/img 分离）同时供空间版与 VPM 版；禁止再维护第二套 UI 实现，禁止人工双边同步。存档仅适配层不同。发版核对包内目录与空间产物一致。
