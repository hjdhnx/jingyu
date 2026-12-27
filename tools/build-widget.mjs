// 把多文件源码拼成单文件卡片原型 prototype.html（内联 CSS/JS，零外部请求）。
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'style.css'), 'utf8');
// 卡片宿主只走 hatchWidget 状态桥，剥掉独立页面的 localStorage 分支。
const js = ['js/data.js', 'js/engine.js', 'js/sound.js', 'js/ui-panels.js', 'js/ui.js']
  .map(f => readFileSync(join(root, f), 'utf8')).join('\n')
  .replace(/\/\* \[standalone-only\] \*\/[\s\S]*?\/\* \[\/standalone-only\] \*\//g, '');
if (js.includes('localStorage')) throw new Error('widget build still contains localStorage');
const assetJs = readFileSync(join(root, 'js/assets-data.js'), 'utf8');
const html = `<style>${css}</style><div id="app"></div><script>${assetJs}${js}</script>`;
writeFileSync(join(root, 'prototype.html'), html);
console.log(`prototype.html ${(html.length / 1024).toFixed(1)} KB`);
