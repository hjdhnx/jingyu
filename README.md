# 鲸语 (jingyu)

深海打宝小游戏：开局四职业（战士/法师/弓手/牧师），半自动战斗打怪掉装备，
升级解锁技能，刷词条、强化装备、推关卡打 Boss。

## 设计约束（为 AI 独立维护而生）

- **零依赖、零构建**：原生 HTML/CSS/JS；美术是 Q 版卡通生成素材，压缩 WebP 共约 460KB（`assets/`）。
- 整个仓库目标 < 2MB；图片由玩家浏览器加载，不在维护者机器上常驻任何服务，防 OOM。
- 数据与逻辑分离：扩内容改 `js/data.js` 数据表，核心公式在 `js/engine.js`
  （纯函数，Node 单测覆盖），界面在 `js/ui.js`。
- 同一份代码两种宿主：Muse 空间/卡片（hatchWidget 状态桥存档）与独立页面
  （localStorage 存档）。

## 运行

直接用浏览器打开 `index.html`，或任意静态服务器托管本目录。

## 测试

```bash
node --test
node tools/build-widget.mjs   # 生成单文件卡片原型 prototype.html
```

## 维护

见 `AGENTS.md`（维护手册）与 `ROADMAP.md`（待办）。
