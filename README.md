# 鲸语 (jingyu)

深海打宝 RPG v2.4.3《每周悬赏》：四职业、60 关主线+无尽深渊、龙宫小队战、异次元裂缝、
专武/定海神针、时装衣橱、瑶池仙宫二周目、无尽魔域、15 档轮回、归墟图鉴/潮晶神器、
宠物超进化、每周悬赏。

## 架构（单一源码，已落地）
- 一份 React 源码（`client/`），Bun 构建静态分离产物（html/css/js/img，
  禁止 base64 内嵌），同时供 Muse 空间与 VPM 模块，两边同源同版。
- 存档适配层是唯一差异：空间走后端 DB，VPM 走 localStorage
  （`jingyu-save`），老玩家存档迁移不重置。
- 版本号单一源：`client/src/game.ts` 的 `VERSION`/`EDITION`。
- CI：`ci.yml` 类型检查+构建自检+冒烟；`module.yml` 构建产物进模块
  assets、版本断言、冒烟、包目录核对后打包签名发 Release。
- 旧原生 JS 实现已于 v2.4.3 整套删除下线。详见 ARCHITECTURE.md / AGENTS.md。

## 本地构建
```sh
bun install
bun run typecheck
bun client/build-vpm.mjs   # 产物 client/dist-vpm/，内置自检
node tools/smoke.mjs       # 真实加载产物冒烟（老存档+新玩家）
```
