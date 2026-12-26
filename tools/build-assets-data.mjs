// 把 assets/*.webp 编码成 js/assets-data.js（纯文本）。
// 原因：GitHub 连接器快照推送只支持 UTF-8 文本，图片以 data URI 随代码走，
// 仓库自包含、零外部请求；assets/ 原图只留在维护者本地。
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const assets = {};
for (const f of readdirSync(join(root, 'assets')).sort()) {
  if (f.endsWith('.webp')) {
    assets[f.slice(0, -5)] = 'data:image/webp;base64,' +
      readFileSync(join(root, 'assets', f)).toString('base64');
  }
}
const out = '// 生成文件，勿手改：node tools/build-assets-data.mjs\n' +
  'window.JY = window.JY || {}; JY.ASSET_DATA = ' + JSON.stringify(assets) + ';\n';
writeFileSync(join(root, 'js/assets-data.js'), out);
console.log(`js/assets-data.js ${(out.length / 1024).toFixed(0)} KB, ${Object.keys(assets).length} assets`);
