// Form 5 covers (1080x1920) -> output/covers/<file>_cover.jpg:  node engine/coversT5.mjs t5_01_00 q5_01_01 ...
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), ROOT = path.resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
fs.mkdirSync('output/covers', { recursive: true });
const br = await chromium.launch(), page = await br.newPage({ viewport: { width: 1080, height: 1920 } });
for (const id of process.argv.slice(2)) {
  await page.goto(`http://127.0.0.1:${srv.address().port}/engine/coverT5.html?ep=${id}`); await page.waitForFunction(() => window.__done === true);
  const err = await page.evaluate(() => window.__err); if (err) { console.error(id, err); process.exitCode = 1; continue; }
  const f = fs.readFileSync(`episodes/ep${id}.js`, 'utf8').match(/file: '([^']+)'/)[1];
  await page.screenshot({ path: `output/covers/${f}_cover.jpg`, type: 'jpeg', quality: 92 }); console.log(f);
}
await br.close(); srv.close();
