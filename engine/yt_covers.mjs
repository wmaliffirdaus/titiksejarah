#!/usr/bin/env node
// Vertical covers for YouTube Shorts: same cover engine as TikTok, without the "EP n/n" badge.
// node engine/yt_covers.mjs [shortId ...]
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'youtube/shorts.json'))).filter((s) => process.argv.length < 3 || process.argv.includes(s.id));
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
for (const s of list) {
  await pg.goto(`http://127.0.0.1:${srv.address().port}/engine/cover.html?ep=${s.cover}`, { waitUntil: 'networkidle' });
  await pg.waitForFunction(() => window.__done === true);
  await pg.addStyleTag({ content: '.ep{display:none!important}' });
  // a clip has no mini quiz unless it says so, and `stamp` in shorts.json replaces a stamp about something outside the clip
  await pg.evaluate((stamp) => { document.querySelectorAll('.sub').forEach((e) => { e.innerHTML = e.innerHTML.replace(/\s*\+\s*Kuiz Mini/i, ''); }); if (stamp) document.querySelector('.stamp').textContent = stamp; }, s.stamp || '');
  await pg.screenshot({ path: path.join(ROOT, 'output/youtube/shorts', `${s.id}.jpg`), type: 'jpeg', quality: 92 });
}
await br.close(); srv.close(); console.log('covers', list.length);
