#!/usr/bin/env node
// Renders the TikTok cover thumbnails (1080x1920 JPG) to output/covers/.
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
const names = { 'lk1_p1': 'LK1_Set01_Bahagian1_Soalan_01-08', 'lk1_p2': 'LK1_Set01_Bahagian2_Soalan_09-16', 'lk1_p3': 'LK1_Set01_Bahagian3_Soalan_17-24', 'lk1_p4': 'LK1_Set01_Bahagian4_Soalan_25-32', 'lk1_p5': 'LK1_Set01_Bahagian5_Soalan_33-40', 'b8_01': '01_Bab8_Pengenalan', 'b8_02': '02_Bab8_Subtopik_8.1', 'b8_03': '03_Bab8_Subtopik_8.2', 'b8_04': '04_Bab8_Subtopik_8.3', 'b8_05': '05_Bab8_Subtopik_8.4', 'b8_06': '06_Bab8_Ulang_Kaji', 'b7_01': '01_Bab7_Pengenalan', 'b7_02': '02_Bab7_Subtopik_7.1', 'b7_03': '03_Bab7_Subtopik_7.2', 'b7_04': '04_Bab7_Subtopik_7.3', 'b7_05': '05_Bab7_Subtopik_7.4', 'b7_06': '06_Bab7_Subtopik_7.5', 'b7_07': '07_Bab7_Ulang_Kaji', 'b6_01': '01_Bab6_Pengenalan', 'b6_02': '02_Bab6_Subtopik_6.1', 'b6_03': '03_Bab6_Subtopik_6.2', 'b6_04': '04_Bab6_Subtopik_6.3', 'b6_05': '05_Bab6_Subtopik_6.4', 'b6_06': '06_Bab6_Ulang_Kaji', 'khas_k2': '00_Episod_Khas_Kertas2_Cara_Menjawab_KBAT', 'khas_k1': '00_Episod_Khas_Kertas1_Wajib_30plus', 'b5_01': '01_Bab5_Pengenalan', 'b5_02': '02_Bab5_Subtopik_5.1', 'b5_03': '03_Bab5_Subtopik_5.2', 'b5_04': '04_Bab5_Subtopik_5.3', 'b5_05': '05_Bab5_Subtopik_5.4', 'b5_06': '06_Bab5_Ulang_Kaji', 'b4_01': '01_Bab4_Pengenalan', 'b4_02': '02_Bab4_Subtopik_4.1', 'b4_03': '03_Bab4_Subtopik_4.2', 'b4_04': '04_Bab4_Subtopik_4.3', 'b4_05': '05_Bab4_Subtopik_4.4', 'b4_06': '06_Bab4_Subtopik_4.5', 'b4_07': '07_Bab4_Subtopik_4.6', 'b4_08': '08_Bab4_Subtopik_4.7', 'b4_09': '09_Bab4_Ulang_Kaji', '03s': '03_Bab1_1.2A_Kampung_Nelayan_Jadi_Empayar', '02a': '02_Bab1_1.1A_Siapa_Lebih_Dulu', '01': '01_Bab1_Introduction', '02': '02_Bab1_Subtopik_1.1', '03': '03_Bab1_Subtopik_1.2', '04': '04_Bab1_Subtopik_1.3', '05': '05_Bab1_Subtopik_1.4', '06': '06_Bab1_Complete_Revision' };
const B3 = ['01_Bab3_Introduction', '02_Bab3_Subtopik_3.1', '03_Bab3_Subtopik_3.2', '04_Bab3_Subtopik_3.3', '05_Bab3_Subtopik_3.4', '06_Bab3_Subtopik_3.5', '07_Bab3_Subtopik_3.6', '08_Bab3_Subtopik_3.7', '09_Bab3_Subtopik_3.8', '10_Bab3_Subtopik_3.9', '11_Bab3_Complete_Revision'];
Object.assign(names, { '03s': '03_Bab1_1.2A_Kampung_Nelayan_Jadi_Empayar', '02a': '02_Bab1_1.1A_Siapa_Lebih_Dulu', '01': '01_Bab1_Introduction', '02': '02_Bab1_Subtopik_1.1', '03': '03_Bab1_Subtopik_1.2', '04': '04_Bab1_Subtopik_1.3', '05': '05_Bab1_Subtopik_1.4', '06': '06_Bab1_Complete_Revision' });
for (const [i, n] of B3.entries()) names['b3-' + String(i + 1).padStart(2, '0')] = n;
names['b3-04b'] = '04B_Bab3_Episod_Tambahan_Patriotisme_Rasisme_Fasisme';
names['spm26'] = '02B_Episod_Khas_Analisis_Topik_SPM2026_Sejarah';
names['gred26'] = '07B_Episod_Khas_Anggaran_Markah_Gred_SPM2026_Sejarah';
const only = process.argv[2];   // e.g. 'b3' renders only keys starting with b3
const names = { 'tips01': 'T01_Tips_Belajar_Sejarah_Masa_Singkat', '03s': '03_Bab1_1.2A_Kampung_Nelayan_Jadi_Empayar', '02a': '02_Bab1_1.1A_Siapa_Lebih_Dulu', '01': '01_Bab1_Introduction', '02': '02_Bab1_Subtopik_1.1', '03': '03_Bab1_Subtopik_1.2', '04': '04_Bab1_Subtopik_1.3', '05': '05_Bab1_Subtopik_1.4', '06': '06_Bab1_Complete_Revision' };
const br = await chromium.launch();
const page = await br.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.error('[page error]', e.message));
for (const ep of Object.keys(names).filter((k) => !only || k.startsWith(only))) {
const names = { promo: 'PROMO01_Bahan_Ulang_Kaji_Sejarah_SPM', '03s': '03_Bab1_1.2A_Kampung_Nelayan_Jadi_Empayar', '02a': '02_Bab1_1.1A_Siapa_Lebih_Dulu', '01': '01_Bab1_Introduction', '02': '02_Bab1_Subtopik_1.1', '03': '03_Bab1_Subtopik_1.2', '04': '04_Bab1_Subtopik_1.3', '05': '05_Bab1_Subtopik_1.4', '06': '06_Bab1_Complete_Revision' };
const br = await chromium.launch();
const page = await br.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.error('[page error]', e.message));
const only = process.argv.slice(2);   // e.g. node engine/covers.mjs promo
for (const ep of Object.keys(names).filter((k) => !only.length || only.includes(k))) {
  await page.goto(`http://127.0.0.1:${srv.address().port}/engine/cover.html?ep=${ep}`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__done === true);
  await page.screenshot({ path: path.join(out, `${names[ep]}_cover.jpg`), type: 'jpeg', quality: 92 });
}
// 16:9 YouTube thumbnail for the full Bab 1 compilation (1280x720)
const yt = await br.newPage({ viewport: { width: 1280, height: 720 } });
await yt.goto(`http://127.0.0.1:${srv.address().port}/engine/thumb_yt.html`, { waitUntil: 'networkidle' });
await yt.waitForFunction(() => window.__done === true);
await yt.screenshot({ path: path.join(out, 'Bab1_Warisan_Negara_Bangsa_PENUH_16x9_thumbnail.jpg'), type: 'jpeg', quality: 92 });
await br.close(); srv.close();
console.log('covers ->', out);
