// 发版冒烟（v2.4.3 起）：真实加载 build-vpm 分离产物（game.html +
// assets/*.js|css|webp，相对路径经本地 http 服务），两遍校验：
// 1) 老玩家存档种子（原生 JS 时代 localStorage 'jingyu-save'）载入后
//    界面完整、版本号徽标正确、零报错——老档延续不重置；
// 2) 无存档新玩家看到选职业界面。
// 任一不过 exit 非零，CI 不许带病打包。用法：node tools/smoke.mjs [产物目录]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { JSDOM, VirtualConsole } from "jsdom";

const dist = process.argv[2] ?? "client/dist-vpm";
const info = JSON.parse(await readFile(join(dist, "build-info.json"), "utf8"));
console.log(`smoke: ${dist} v${info.version} · ${info.edition}，${info.files.length} files`);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".json": "application/json",
  ".png": "image/png",
};
const server = createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/, "");
    const data = await readFile(join(dist, path || "game.html"));
    res.writeHead(200, { "content-type": MIME[extname(path)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

async function loadPage(seedSave) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => {
    // jsdom 不实现 canvas/audio 等宿主 API，这类噪声不算游戏报错
    if (!/Not implemented/.test(e.message)) errors.push(e.message);
  });
  const dom = await JSDOM.fromURL(`${base}/game.html`, {
    resources: "usable",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      window.addEventListener("error", (e) => errors.push(e.message));
      if (seedSave) window.localStorage.setItem("jingyu-save", JSON.stringify(seedSave));
      window.HTMLCanvasElement.prototype.getContext = () => null;
      window.scrollTo = () => {};
      if (!window.matchMedia)
        window.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
    },
  });
  // 等 React 挂载+存档载入完成（按钮出现且稳定）
  const deadline = Date.now() + 15000;
  let buttons = [];
  while (Date.now() < deadline) {
    buttons = [...dom.window.document.querySelectorAll("button")];
    if (buttons.length >= 10) break;
    await new Promise((r) => setTimeout(r, 250));
  }
  await new Promise((r) => setTimeout(r, 1500)); // 让战斗循环跑几拍
  const text = dom.window.document.body.textContent ?? "";
  const empty = buttons.filter((b) => !b.textContent.trim() && !b.getAttribute("aria-label"));
  const result = { errors, buttonCount: buttons.length, emptyCount: empty.length, text };
  dom.window.close();
  return result;
}

const problems = [];
const oldSave = { v: 9, cls: "warrior", lv: 80, stage: 60, maxStage: 80, gold: 50000, stones: 500 };
const veteran = await loadPage(oldSave);
console.log(`老存档: buttons=${veteran.buttonCount} empty=${veteran.emptyCount} errors=${veteran.errors.length}`);
if (veteran.errors.length) problems.push(`老存档载入报错: ${veteran.errors.join(" | ")}`);
if (veteran.buttonCount < 10) problems.push("老存档载入后按钮过少，界面可能半残");
if (veteran.emptyCount > 0) problems.push(`老存档界面有 ${veteran.emptyCount} 个无标签按钮`);
if (!veteran.text.includes(`v${info.version}`)) problems.push(`界面找不到版本号徽标 v${info.version}`);
if (!/Lv\.?80/.test(veteran.text)) problems.push("老存档等级 Lv80 未显示，存档可能被重置");

const fresh = await loadPage(null);
console.log(`新玩家: buttons=${fresh.buttonCount} empty=${fresh.emptyCount} errors=${fresh.errors.length}`);
if (fresh.errors.length) problems.push(`新玩家载入报错: ${fresh.errors.join(" | ")}`);
if (!fresh.text.includes("选择职业")) problems.push("新玩家未看到选职业界面");

server.close();
if (problems.length) {
  for (const p of problems) console.error(`smoke 失败: ${p}`);
  process.exit(1);
}
console.log("smoke 全过：老档延续、新玩家选职业、零报错、按钮有标签");
