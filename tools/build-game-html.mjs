// 把游戏源码拼成单文件 game.html（保留 localStorage 存档），供 VPM 模块 WebView 加载。
// 用法：node tools/build-game-html.mjs [输出路径]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2] || join(root, 'module/src/main/assets/game.html');
const css = readFileSync(join(root, 'style.css'), 'utf8');
const js = ['js/data.js', 'js/engine.js', 'js/sound.js', 'js/ui-panels.js', 'js/ui.js']
  .map(f => readFileSync(join(root, f), 'utf8')).join('\n');
const assets = readFileSync(join(root, 'js/assets-data.js'), 'utf8');
const html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">' +
  '<title>鲸语</title><style>html,body{margin:0;padding:0;background:#dff3fa}' + css +
  '</style></head><body><div id="app"></div><script>' + assets + js + '</script></body></html>';
writeFileSync(out, html);
console.log(`game.html ${(html.length / 1024).toFixed(0)} KB -> ${out}`);
