// 分离构建：game.html 骨架 + style.css + js/*.js + img/*.webp 原样打包。
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'module/src/main/assets');
mkdirSync(join(outDir, 'js'), { recursive: true });
mkdirSync(join(outDir, 'img'), { recursive: true });
copyFileSync(join(root, 'style.css'), join(outDir, 'style.css'));
for (const f of ['data.js','engine.js','sound.js','ui-panels.js','ui.js'])
  copyFileSync(join(root, 'js', f), join(outDir, 'js', f));
for (const f of readdirSync(join(root, 'assets')))
  if (f.endsWith('.webp')) copyFileSync(join(root, 'assets', f), join(outDir, 'img', f));
const html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">' +
  '<title>鲸语</title><link rel="stylesheet" href="style.css">' +
  '<style>html,body{margin:0;padding:0;background:#dff3fa}</style></head>' +
  '<body><div id="app"></div>' +
  ['data','engine','sound','ui-panels','ui'].map(f => `<script src="js/${f}.js"></script>`).join('') +
  '</body></html>';
writeFileSync(join(outDir, 'game.html'), html);
console.log('separated build ->', outDir);
