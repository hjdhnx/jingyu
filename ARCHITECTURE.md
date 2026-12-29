# 单源码双产物架构

现状：空间版 React 实现与仓库/VPM 原生 JS 两套 UI 分叉，靠人工同步，已多次不一致。

方案（推荐）：仓库原生 JS 为唯一源码。
- VPM：分离构建 assets/game.html+css+js+img（现状）。
- 空间：构建时把同一套 js/css/img 打进空间静态资源，game.html 同入口；存档层抽象 SaveAdapter：VPM 用 localStorage，空间用空间后端 API（同一接口 load/save/reset，含版本号防双开覆盖）。
- 美术：assets/*.webp 唯一源，空间构建拷贝，禁止空间单独加图。
- 版本：JY.VERSION 单一源，空间徽标读同一常量（构建注入）。
- CI 校验：两产物文件清单 diff、冒烟同脚本加载两边、版本号一致才发版。

迁移步骤：1) 抽 SaveAdapter；2) 空间改静态托管仓库产物；3) 下线 React UI；4) 发版流程只改一处。

## 新标准（2026-12-30）
- 单一 React 源码，构建静态分离产物双供空间/VPM。
- 旧原生 JS（js/、style.css、tools/build-widget.mjs、build-assets-data）为过渡遗留，React 源码导入仓库并 CI 切换后删除。
- 发版：构建自检+冒烟+包目录核对+市场只留最新3版。
