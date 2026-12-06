#!/usr/bin/env node
// Renders the Bab 2 PENUH YouTube thumbnail (1280×720, Bab 1 template engine/thumb_yt.html) to output/bab2/covers/.
// Usage: node engine/cover_yt.mjs [minutes]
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
const out = path.join(ROOT, 'output', 'bab2', 'covers');
fs.mkdirSync(out, { recursive: true });
const br = await chromium.launch();
const page = await br.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(`http://127.0.0.1:${srv.address().port}/engine-bab2/thumb_yt_bab2.html?m=${process.argv[2] || 41}`, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__done === true);
await page.screenshot({ path: path.join(out, 'Bab2_Kebangkitan_Nasionalisme_PENUH_16x9_thumbnail.jpg'), type: 'jpeg', quality: 92 });
await br.close(); srv.close();
console.log('thumbnail ->', out);
