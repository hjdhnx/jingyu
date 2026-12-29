# 鲸语 (jingyu)

深海打宝 RPG v2.4.2《每周悬赏》：四职业、60 关主线+无尽深渊、龙宫小队战、异次元裂缝、
专武/定海神针、时装衣橱、瑶池仙宫二周目、无尽魔域、15 档轮回、归墟图鉴/潮晶神器、
宠物超进化、每周悬赏。

## 架构（单一源码）
- 一份 React 源码，构建静态分离产物（html/css/js/img），同时供 Muse 空间与 VPM 模块。
- 存档适配层：空间走后端 DB，VPM 走 localStorage（jingyu-save），老档迁移不重置。
- VPM 分离构建：game.html 骨架 + css/js + img 原样打包，禁止 base64 内嵌。
- 发版：构建自检+冒烟+包目录核对，鲸落市场只留最新 3 版，旧版归档。
- 旧原生 JS 为过渡遗留，CI 切换 React 产物后删除。详见 ARCHITECTURE.md / AGENTS.md。
