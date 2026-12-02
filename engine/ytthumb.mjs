#!/usr/bin/env node
// Renders the YouTube 16:9 thumbnail (1280x720 JPG) for the full Bab 3 video to output/covers/.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const out = path.join(ROOT, 'output', 'covers');
fs.mkdirSync(out, { recursive: true });
const br = await chromium.launch();
const page = await br.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', (e) => console.error('[page error]', e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/engine/yt-thumb.html`, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__done === true);
const file = path.join(out, 'YT_Bab3_Konflik_Dunia_dan_Pendudukan_Jepun_FULL_thumbnail.jpg');
await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
await br.close(); srv.close();
console.log('thumbnail ->', file, (fs.statSync(file).size / 1024).toFixed(0), 'KB');
