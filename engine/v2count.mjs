// Script v2 cost check: node engine/v2count.mjs 5 -> new vs stored narration (characters, ~0.4 credit each), length estimate, full script text.
import fs from 'node:fs';
const bab = process.argv[2];
const { SCRIPT } = await import(`../episodes/b${bab}v2_script.js`);
// same spoken-form rules as the build (numbers written out are longer than what is on screen)
const src = fs.readFileSync('engine/build.mjs', 'utf8'), a = src.indexOf('const SAY'), b = src.indexOf('\n', src.indexOf('const toSay ='));
const toSay = new Function(src.slice(a, b) + '; return toSay;')();
const plain = (t) => t.replace(/\*\*/g, '');
const cache = {}, ep = async (n) => (cache[n] ||= (await import(`../episodes/epb${bab}_${n}.js`)).default);
let chars = 0, n = 0, est = 0, md = '', sec = '';
for (const [s, vis, L] of SCRIPT) {
  if (s !== sec) { md += `\n### ${s}\n\n`; sec = s; }
  md += `**Visual:** ${vis}\n\n`;
  for (const l of L) {
    if (!Array.isArray(l) && typeof l === 'object') { est += plain(l.text).length / 13.5 + 0.4; md += `- sedia ada (video lain) · ${plain(l.text)}\n`; continue; }
    if (typeof l === 'string') { const t = toSay(l); chars += t.length; n++; est += t.length / 13.5 + 0.4; md += `- **BAHARU** · ${l.replace(/\*\*/g, '')}\n`; continue; }
    const e = await ep(l[0]); const i = e.scenes.findIndex((x) => x.id === l[1]); if (i < 0) throw new Error('no scene ' + l);
    const tl = JSON.parse(fs.readFileSync(`build/epb${bab}_${l[0]}/timeline.json`)).scenes[i];
    e.scenes[i].lines.forEach((x, k) => { if (l[2] && !l[2].includes(k)) return; est += tl.lineEnds[k] - tl.lineStarts[k] + (x.pause ?? 0.36); md += `- sedia ada · ${(x.text || x).replace(/\*\*/g, '')}\n`; });
  }
  est += 1.1; md += '\n';
}
console.log(`new lines ${n}, characters ${chars}, credits ~${Math.ceil(chars * 0.4)}, length ~${Math.floor(est / 60)}:${String(Math.round(est % 60)).padStart(2, '0')}`);
if (process.argv[3]) fs.writeFileSync(process.argv[3], md);
