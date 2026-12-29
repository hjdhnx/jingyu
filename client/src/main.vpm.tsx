// VPM / 独立静态页入口（v2.4.1 单源码双产物）：与空间版 main.tsx 共用
// 同一份 App.tsx / game.ts / 美术，区别只有存档落点——这里注入本地
// 适配器（localStorage 'jingyu-save'，老玩家存档延续），空间版注入后端
// actions。本文件不 import 任何空间 SDK 代码，client/build-vpm.mjs
// 构建出的分离静态产物（html/css/js/img）直接进 VPM 模块包，与空间
// 托管的产物同源同版。
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { createLocalSaveAdapter } from "./save-adapter";
import "./theme.css";

const saveAdapter = createLocalSaveAdapter();

const rootEl = document.querySelector<HTMLElement>("[data-jingyu-root]");
if (!rootEl) {
  throw new Error("missing jingyu root element");
}

createRoot(rootEl).render(
  <StrictMode>
    <App saveAdapter={saveAdapter} />
  </StrictMode>,
);
