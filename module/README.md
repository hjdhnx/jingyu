# 鲸语 VPM 模块

影视＋手机版扩展模块：深海打宝小游戏《鲸语》（四职业、60 关主线+无尽深渊、
龙宫小队战、双神器、时装衣橱、二周目、魔域、轮回、宠物超进化、每周悬赏）。

游戏为单一 React 源码（仓库 `client/`）构建的静态分离产物，CI
（`.github/workflows/module.yml`）构建进 `src/main/assets/` 后打包；
与 Muse 空间版同源同版。存档走 WebView localStorage（`jingyu-save`）。

安装：影视＋「设置 → 扩展模块 → ＋」选择 `jingyu-v<版本>-any.vpm`。
入口：扩展模块卡片、更多菜单「鲸语」Tab，或添加桌面入口。
存档保存在本机 WebView 存储中，卸载模块/清除宿主数据会丢失。

游戏源码：https://github.com/hjdhnx/jingyu
