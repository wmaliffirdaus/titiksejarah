// Titik Sejarah – Latihan Kertas 1, format v3 (dari Set 03, 25 Dis 2026): pembukaan pantas + kuiz interaktif.
// Aliran: hook ("SPM kena repeat?" + soalan perangkap episod) ➜ Soalan 1–4 ➜ SEPARUH JALAN + promo ringkas ➜ Soalan 5–8 ➜ papan markah ➜ seterusnya ➜ promo penuh ➜ kad jenama.
// Set 01/02 kekal guna k1lib.js + k1promo.js. Palet jenama sahaja; tiada statistik rekaan.
import { NAVY, GOLD, RED, PAPER, NOW, END } from './b4lib.js';
import { _kit } from './k1lib.js';
const { LET, X, W, BOTTOM, plain, nlines, letterBadge, optRows, rowHtml, tableHtml, tableH, spk } = _kit;
// baris I–IV / P–S: tinggi minimum ikut lencana huruf supaya kad tidak bertindih
function extraRows(q, fs, labW) {
  let y = 0; const rows = [];
  q.pre.forEach(([lab, txt], i) => { const h = Math.max(labW - 4, Math.round(nlines(txt, fs, W - labW - 70) * fs * 1.25 + 8)); rows.push({ i, lab, txt, y, h }); y += h + 20; });
  return { rows, h: y, fs };
}
const mini = (svg) => svg.replace('<svg ', '<svg style="width:100%;height:104px;display:block" ');     // doodle sudut: tinggi tetap
const CREAM = '#F3EBDD', CWM = 0.64;
const N = (text, say) => ({ text, tempo: 1.0, ...(say ? { say } : {}) });     // rentak semula jadi
const SHOW = { anim: 'pop', at: 1, d: 0, sfx: false };                       // muncul bersama soalan perangkap (ayat ke-2)
const bd = (name, text, visual, anim) => ({ name, text, visual, doodle: 'Doodle, cop, kad.', anim: anim || 'Elemen muncul mengikut sebutan.' });
const STAR = { Mudah: 1, Sederhana: 2, Sukar: 3 };
const disc = (html, sz, bg, col, fs, bw = 6) => `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${bg};border:${bw}px solid ${NAVY};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${fs}px;color:${col};line-height:1">${html}</div>`;

// Papan kemajuan 8 bulatan: selesai = emas ✓, semasa = merah, belum = putih.
function tracker(S, idx, n, st) {
  let h = '';
  for (let i = 0; i < n; i++) h += disc(i < idx ? '✓' : i + 1, 46, i < idx ? GOLD : i === idx ? RED : PAPER, i === idx ? PAPER : NAVY, 24, 4);
  S.add(`<div style="display:flex;gap:9px">${h}</div>`, { ...st, x: 408, y: 282, w: 470 });
}
const stars = (lv) => `<div style="font-family:Marker;font-size:25px;color:${NAVY};white-space:nowrap">${lv.toUpperCase()} <span style="color:${RED};letter-spacing:3px">${'★'.repeat(STAR[lv] || 1)}</span><span style="color:rgba(23,44,99,.25);letter-spacing:3px">${'★'.repeat(3 - (STAR[lv] || 1))}</span></div>`;

// ---------------------------------------------------------------- hook
// Cangkuk terbukti (10/10 video Set 01–02 melepasi 2,000 tontonan): ayat + bingkai pertama "SPM Sejarah Kertas 1 kena repeat?",
// kemudian soalan perangkap episod (soalan yang dijawab awal), kemudian "Jom kita ulang kaji!".
// meta.hook = { say, sayAs?, big (HTML besar), fs, draw(S,D), n (nombor soalan yang menjawab) }
function hookScene(meta, a, b) {
  const h = meta.hook, gone = { at: 1, d: -0.12 };
  return {
    id: 'hook', bg: 'dots', chrome: false, lead: 0.15, gap: 0.2, tail: 0.2,
    lines: [N('SPM Sejarah Kertas 1 kena repeat?'), N(h.say, h.sayAs), N('Jom kita ulang kaji!')],
    board: bd('Hook – SPM kena repeat? + soalan perangkap', `SPM SEJARAH KERTAS 1 KENA REPEAT? · ${plain(h.big)} · JAWAPAN DALAM SOALAN ${h.n} · SET ${meta.set} | EPISOD ${meta.ep} · SOALAN ${a}–${b}`, 'Frame pertama lengkap: "SPM SEJARAH KERTAS 1 KENA REPEAT?" + skrol, mahkota, kapal, keris; bertukar kepada soalan perangkap episod; cop "JOM KITA ULANG KAJI!".'),
    draw(S, { D }) {
      S.add(D.burst(), { anim: 'none', at: 'start', d: -0.35, x: -460, y: -260, w: 2000, sfx: false, cls: 'burst' });
      // 1 – panggilan kepada calon ulangan
      S.text('SPM SEJARAH<br><span class="red">KERTAS 1</span><br><span class="hl">KENA REPEAT?</span>', { size: 'title', x: 30, y: 236, w: 1020, align: 'center', ...NOW, out: gone, style: 'font-size:152px;line-height:1.1' });
      S.svg(D.scroll('', {}), { ...NOW, out: gone, x: 70, y: 775, w: 200, pulse: [{ at: 0, d: 0.5 }] });
      S.add(D.crown(), { ...NOW, out: gone, x: 310, y: 800, w: 180, pulse: [{ at: 0, d: 0.9 }] });
      S.svg(D.ship(), { ...NOW, out: gone, x: 520, y: 780, w: 250, pulse: [{ at: 0, d: 1.3 }] });
      S.add(D.keris(), { ...NOW, out: gone, x: 860, y: 765, w: 100, pulse: [{ at: 0, d: 1.7 }] });
      // 2 – soalan perangkap episod ini
      S.add(`<div style="text-align:center"><span class="pill" style="font-size:40px;background:${RED};color:${PAPER}">BOLEH JAWAB TAK?</span></div>`, { ...SHOW, x: 40, y: 232, w: 1000 });
      S.text(h.big, { size: 'title', x: 30, y: 325, w: 1020, align: 'center', ...SHOW, sfx: 'pop', style: `font-size:${h.fs || 100}px;line-height:1.12` });
      h.draw(S, D);
      // 3 – ajakan
      S.card(`<div class="t-big" style="font-size:66px;text-align:center;line-height:1.1;white-space:nowrap">SET ${meta.set} <span class="red">|</span> EPISOD ${meta.ep}</div>`, { color: 'gold', pad: '12px 20px', ...NOW, x: 150, y: 1050, w: 780, pulse: [{ at: 2 }] });
      S.stamp('JOM KITA ULANG KAJI!', { x: 60, y: 1205, w: 960, at: 2, d: 0.05, fs: 68, style: 'text-align:center;white-space:nowrap' });
    },
  };
}
// visual siap guna untuk hook (muncul pada ayat ke-2)
export const VS = (l, r, sub) => (S, D) => {
  S.card(`<div class="t-big" style="font-size:170px;text-align:center;line-height:1">${l[0]}</div><div class="t-label" style="font-size:44px;text-align:center">${l[1]}</div>`, { color: 'gold', notape: true, ...SHOW, x: 70, y: 660, w: 420, rot: -3, wob: { a: 2.2, f: 0.7 } });
  S.card(`<div class="t-big" style="font-size:170px;text-align:center;line-height:1;color:${RED}">${r[0]}</div><div class="t-label" style="font-size:44px;text-align:center">${r[1]}</div>`, { notape: true, ...SHOW, x: 590, y: 660, w: 420, rot: 3, wob: { a: -2.2, f: 0.7 } });
  S.add(D.vs(), { ...SHOW, x: 450, y: 730, w: 180, z: 3, pulse: [{ at: 1, d: 0.7 }] });
  if (sub) S.text(sub, { size: 'label', ...SHOW, x: 40, y: 965, w: 1000, align: 'center', style: 'font-size:44px' });
};
export const PICK = (icon, l, r) => (S, D) => {
  S.add(D[icon](), { ...SHOW, x: icon === 'question' ? 470 : icon === 'inscription' ? 450 : 400, y: icon === 'inscription' ? 610 : 630, w: icon === 'question' ? 140 : icon === 'inscription' ? 180 : 280, wob: { a: 5, f: 0.8 } });
  S.card(`<div class="t-h3" style="font-size:50px;text-align:center;line-height:1.1">${l}</div>`, { color: 'gold', notape: true, ...SHOW, x: 50, y: 880, w: 470, rot: -2, pad: '18px 14px', pulse: [{ at: 1.5 }] });
  S.card(`<div class="t-h3" style="font-size:50px;text-align:center;line-height:1.1;color:${RED}">${r}</div>`, { notape: true, ...SHOW, x: 560, y: 880, w: 470, rot: 2, pad: '18px 14px', pulse: [{ at: 1.8 }] });
};
export const BIG = (items) => (S, D) => {           // deretan kad: [[atas, bawah, warna]]
  const n = items.length, gap = 24, w = Math.floor((980 - gap * (n - 1)) / n);
  items.forEach(([t, s, c], i) => S.card(`<div class="t-big" style="font-size:${n > 3 ? 88 : 110}px;text-align:center;line-height:1.05;${c === 'red' ? `color:${GOLD}` : ''}">${t}</div><div class="t-label" style="font-size:${n > 3 ? 35 : 38}px;text-align:center;line-height:1.1;${c === 'red' ? `color:${PAPER}` : ''}">${s}</div>`, { color: c || '', notape: true, pad: '18px 8px', ...SHOW, x: 50 + i * (w + gap), y: 700, w, h: 270, wob: { a: c === 'red' ? 3.5 : 1.2, f: 0.8 }, ...(c === 'red' ? { pulse: [{ at: 1, d: 0.8 }] } : {}) }));
};

// ---------------------------------------------------------------- soalan
function layoutQ(q, cap) {
  const stemFs = Math.round(46 * cap), optFs = Math.round(40 * cap), preFs = Math.round(35 * cap), tabFs = Math.round(32 * cap);
  let y = 402; const g = { cap, stemFs, optFs };
  g.stemH = Math.round(nlines(q.stem, stemFs, W - 60, CWM) * stemFs * 1.28 + 44); g.stemY = y; y += g.stemH + 20;
  if (q.info) { g.infFs = preFs; g.infH = q.info.reduce((s, t) => s + Math.round(nlines(t, preFs, W - 110) * preFs * 1.25 + 8), 0) + 26; g.infY = y; y += g.infH + 20; }
  if (q.pre) { g.ex = extraRows(q, preFs, 64); g.preY = y; y += g.ex.h + 8; }
  if (q.table) { g.tabFs = tabFs; g.tabH = tableH(q.table, tabFs); g.tabY = y; y += g.tabH + 22; }
  if (q.pairHead) { g.headY = y; y += 46; }
  g.og = optRows(q, optFs, y, Math.round(8 * cap), Math.round(74 * cap), Math.round(60 * cap));
  g.end = g.og.end;
  return g;
}
const infoHtml = (q, fs) => q.info.map((t) => `<div class="t-body" style="font-size:${fs}px;line-height:1.25;padding-left:34px;position:relative;margin-bottom:8px"><span style="position:absolute;left:0;color:${RED}">●</span>${t}</div>`).join('');
const THINK = 5.6;
function qScene(q, ctx) {
  let g = null;
  for (const cap of [1.6, 1.5, 1.4, 1.3, 1.2, 1.1, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]) { g = layoutQ(q, cap); if (g.end <= BOTTOM) break; }
  const sp = spk(q.say.q), end = { at: 0.999 };
  return {
    id: `q${q.n}`, bg: ctx.i % 2 ? 'grid' : 'dots', transition: ctx.i ? 'paper' : 'wipe', chrome: true,
    lines: [{ ...(typeof sp === 'string' ? { text: sp } : sp), pause: THINK }],
    board: bd(`Soalan ${q.n} – kad soalan`, `SOALAN ${q.n} · ${q.stem}${q.info ? ' · ' + q.info.join(' · ') : ''}${q.pre ? ' · ' + q.pre.map((p) => p.join(' ')).join(' · ') : ''}${q.table ? ' · [JADUAL] ' + q.table.head.join(' | ') + ' · ' + q.table.rows.map((r) => r.join(' | ')).join(' · ') : ''} · ${q.opts.map((o, i) => LET[i] + '. ' + (Array.isArray(o) ? o.join(' — ') : o)).join(' · ')}`, 'Kad soalan, papan kemajuan 8 bulatan, bintang aras, bar masa yang menyusut, jam undur 5–1 dan butang "PILIH A B C D".', 'Pilihan meluncur; bar masa menyusut; butang A–D pop semasa masa berfikir.'),
    draw(S, { D }) {
      const a = (anim, d, extra = {}) => ({ anim, at: 0, d, ...extra });
      S.add(`<span class="pill" style="font-size:36px;white-space:nowrap">SOALAN ${q.n}</span>`, { ...a('pop', -0.3), x: 50, y: 282, w: 340 });
      tracker(S, ctx.i, ctx.n, a('fade', -0.2, { sfx: false }));
      S.add(stars(q.level), { ...a('pop', 0.3, { sfx: false }), x: 410, y: 337, w: 420 });
      if (q.dd && D[q.dd]) S.add(mini(D[q.dd]()), { ...a('pop', 0.2, { sfx: false }), x: 902, y: 256, w: 112, wob: { a: 6, f: 0.8 }, out: { ...end, d: 0 } });
      // bar masa
      S.add(`<div style="width:100%;height:100%;border:4px solid ${NAVY};border-radius:12px;background:${PAPER};box-sizing:border-box"></div>`, { ...a('fade', 0, { sfx: false }), x: 50, y: 374, w: 836, h: 22 });
      S.add(`<div style="width:100%;height:100%;border-radius:8px;background:${RED}"></div>`, { anim: 'drain', at: 0.999, d: 0.1, dur: 5.1, sfx: false, x: 54, y: 378, w: 828, h: 14 });
      S.add(`<div style="width:100%;height:100%;border-radius:8px;background:${GOLD}"></div>`, { ...a('fade', 0, { sfx: false }), x: 54, y: 378, w: 828, h: 14, out: { ...end, d: 0 } });
      S.card(`<div class="t-h3" style="font-size:${g.stemFs}px;line-height:1.28">${q.stem}</div>`, { tear: true, ...a('slideU', 0.1), x: 50, y: g.stemY, w: W });
      if (q.info) S.card(infoHtml(q, g.infFs), { notape: true, pad: '14px 24px 4px', ...a('slideU', 0.3, { sfx: false }), x: 50, y: g.infY, w: W });
      if (q.pre) g.ex.rows.forEach((r) => S.card(`<div style="display:flex;align-items:center;gap:16px;min-height:${r.h}px">${letterBadge(r.lab, RED, PAPER, 56)}<div class="t-body" style="font-size:${g.ex.fs}px">${r.txt}</div></div>`, { notape: true, pad: '2px 18px', ...a('slideL', 0.3 + r.i * 0.15, { sfx: false }), x: 50, y: g.preY + r.y, w: W }));
      if (q.table) S.card(tableHtml(q.table, g.tabFs), { notape: true, pad: '0', ...a('slideU', 0.3), x: 50, y: g.tabY, w: W });
      if (q.pairHead) S.text(q.pairHead, { size: 'label', ...a('fade', 0.4), x: 50, y: g.headY, w: W, style: 'font-size:34px' });
      g.og.rows.forEach((r) => S.card(rowHtml(q, r), { notape: true, pad: '0 20px', ...a('slideR', 0.6 + r.i * 0.25, { sfx: r.i ? false : 'swish' }), x: X, y: r.y, w: W }));
      // masa berfikir: jam undur + butang pilihan di ruang sari kata (tiada sari kata ketika ini)
      ['5', '4', '3', '2', '1'].forEach((c, i) => S.add(disc(c, 122, i > 2 ? RED : GOLD, i > 2 ? PAPER : NAVY, 72), { anim: 'pop', x: 900, y: 256, w: 122, at: 0.999, d: 0.15 + i, out: { ...end, d: 1.1 + i }, sfx: 'tick' }));
      const o = { ...end, d: 5.2 };
      S.add(`<div style="font-family:Marker;font-size:46px;color:${RED};white-space:nowrap;line-height:1.05">PILIH<br>SEKARANG!</div>`, { anim: 'pop', x: 62, y: 1392, w: 280, at: 0.999, d: 0.1, out: o, rot: -3, sfx: 'pop' });
      LET.split('').forEach((c, i) => S.add(disc(c, 116, i % 2 ? PAPER : GOLD, NAVY, 66), { anim: 'pop', x: 352 + i * 146, y: 1384, w: 116, at: 0.999, d: 0.25 + i * 0.12, out: o, sfx: false, wob: { a: 7, f: 1.1 } }));
    },
  };
}

// ---------------------------------------------------------------- jawapan
function layoutA(q, cap) {
  const optFs = Math.round(33 * cap), exFs = Math.round(31 * cap), whyFs = Math.round(34 * cap), tipFs = Math.round(32 * cap);
  const g = { cap, optFs, whyFs, tipFs }; let y = 290;
  g.top = y; y += 74; g.label = y; y += 48;
  if (q.seq) { g.seq = y; g.seqH = Math.round(190 * cap); y += g.seqH + 14; }
  else if (q.pre) { g.ex = extraRows(q, exFs, 56); g.pre = y; y += g.ex.h + 4; }
  else if (q.table) { g.tabFs = Math.round(28 * cap); g.tab = y; y += tableH(q.table, g.tabFs) + 14; }
  g.og = optRows(q, optFs, y, 4, Math.round(60 * cap), Math.round(50 * cap)); y = g.og.end + 16;
  g.why = y; g.whyH = Math.round(nlines(q.why, whyFs, W - 250) * whyFs * 1.28 + 28); y += g.whyH + 14;
  g.tip = y; g.tipH = Math.round(nlines(q.tip, tipFs, W - 200) * tipFs * 1.28 + 34); y += g.tipH;
  g.end = y;
  return g;
}
function aScene(q, ctx) {
  const lns = q.say.a, tipLine = Math.max(0, lns.findIndex((l) => l.tip));
  let g = null;
  for (const cap of [1.6, 1.5, 1.42, 1.35, 1.25, 1.15, 1.05, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]) { g = layoutA(q, cap); if (g.end <= BOTTOM) break; }
  const R = 1.25;                                   // hujung kad jawapan gergasi (s selepas mula sebutan)
  return {
    id: `a${q.n}`, bg: ctx.i % 2 ? 'dots' : 'grid', transition: 'flip', chrome: true, lead: 0.55,
    lines: lns.map((l) => spk(l.t)),
    board: bd(`Soalan ${q.n} – jawapan`, `JAWAPAN: ${LET[q.ans]} · ${plain(q.why)} · TIP: ${plain(q.tip)} · ${q.bab}`, `Huruf jawapan gergasi ${LET[q.ans]} atas sinar kuning; "+1 MARKAH"; pangkah satu demi satu${q.trap != null ? '; cop PERANGKAP pada pilihan ' + LET[q.trap] : ''}; kad KENAPA dan TIP.`, 'Huruf gergasi dihentak lalu hilang; +1 markah pop; pangkah mengikut penerangan.'),
    draw(S, { D }) {
      S.add(`<span class="pill" style="font-size:38px;background:${GOLD};white-space:nowrap">JAWAPAN ${q.n}: <span style="color:${RED}">${LET[q.ans]}</span></span>`, { anim: 'pop', x: 50, y: g.top, w: 420, at: 0, d: 0.1, sfx: false });
      S.add(`<span class="pill" style="font-size:32px;background:${RED};color:${PAPER};white-space:nowrap">BETUL? +1 MARKAH</span>`, { anim: 'pop', x: 480, y: g.top + 4, w: 420, at: 0, d: R + 0.15, sfx: 'ding' });
      if (q.dd && D[q.dd]) S.add(mini(D[q.dd]()), { anim: 'pop', x: 902, y: g.top - 36, w: 112, at: 0, d: R + 0.3, sfx: false });
      S.text(q.bab, { size: 'label', x: 50, y: g.label, w: W, at: 0, d: 0.3, anim: 'fade', style: 'font-size:30px;white-space:nowrap' });
      if (q.seq) {
        const n = q.seq.length, cw = Math.floor((W - (n - 1) * 40) / n);
        q.seq.forEach(([lab, txt, dt], i) => {
          const at = q.seqAts ? { at: q.seqAts[i], d: 0.1 } : { at: q.seqAt ?? 1, d: 0.15 + i * 0.9 };
          S.card(`<div style="text-align:center"><div style="display:flex;justify-content:center">${letterBadge(lab, i === 0 || i === n - 1 ? RED : NAVY, PAPER, 56)}</div><div class="t-body" style="font-size:${Math.round(25 * g.cap)}px;line-height:1.1;margin-top:6px">${txt}</div><div class="t-label red" style="font-size:${Math.round(27 * g.cap)}px;margin-top:4px">${dt || ''}</div></div>`, { notape: true, pad: '10px 4px', anim: 'pop', x: 50 + i * (cw + 40), y: g.seq, w: cw, ...at, sfx: 'pop' });
          if (i) S.add(`<div class="t-h3" style="color:${RED};font-size:44px">➜</div>`, { anim: 'pop', x: 50 + i * (cw + 40) - 38, y: g.seq + g.seqH / 2 - 26, w: 40, ...at, sfx: false });
        });
      } else if (q.pre) {
        g.ex.rows.forEach((r) => {
          const mk = (q.marks || [])[r.i];
          S.card(`<div style="display:flex;align-items:center;gap:14px;min-height:${r.h}px">${letterBadge(r.lab, RED, PAPER, 50)}<div class="t-body" style="font-size:${g.ex.fs}px;flex:1">${r.txt}</div><div style="width:58px;flex:none"></div></div>`, { notape: true, pad: '2px 14px', anim: 'none', x: 50, y: g.pre + r.y, w: W, at: 'start', d: -0.35 });
          if (mk) S.add(mk.ok ? D.check() : D.cross(), { anim: 'pop', x: 50 + W - 82, y: g.pre + r.y + Math.max(0, (r.h - 54) / 2), w: 54, at: mk.at, d: Math.max(mk.d ?? 0.2, Math.floor(mk.at) === 0 && mk.at === 0 ? R : 0), sfx: mk.ok ? 'pop' : 'swish' });
        });
      } else if (q.table) S.card(tableHtml(q.table, g.tabFs), { notape: true, pad: '0', anim: 'none', x: 50, y: g.tab, w: W, at: 'start', d: -0.35 });
      g.og.rows.forEach((r) => {
        S.card(rowHtml(q, r), { notape: true, pad: '0 20px', anim: 'none', x: X, y: r.y, w: W, at: 'start', d: -0.35 });
        if (r.i === q.ans) {
          S.add(`<div style="width:100%;height:100%;border:9px solid ${GOLD};border-radius:24px;background:rgba(245,201,40,.5);box-sizing:border-box"></div>`, { anim: 'pop', x: X - 4, y: r.y - 3, w: W + 8, h: r.h + 14, at: 0, d: 0.25, sfx: false, style: 'mix-blend-mode:multiply' });
          S.add(D.check(), { anim: 'pop', x: X + W - 84, y: r.y + (r.h - 58) / 2, w: 60, at: 0, d: R, sfx: false });
        } else {
          const li = lns.findIndex((l) => (l.cross || []).includes(r.i));
          const at = li < 0 ? Math.max(1, lns.length - 2) : li;
          S.add('<div style="width:100%;height:100%;background:rgba(243,235,221,.82);border-radius:22px"></div>', { anim: 'fade', x: X, y: r.y, w: W, h: r.h + 8, at, d: 0.15, sfx: false });
          S.add(D.cross(), { anim: 'stamp', x: X + W - 82, y: r.y + (r.h - 56) / 2, w: 56, at, d: 0.25 + (lns[at]?.cross || []).indexOf(r.i) * 0.22, sfx: 'swish' });
          if (r.i === q.trap) S.stamp('PERANGKAP!', { x: X + W - 372, y: r.y + (r.h - 50) / 2, w: 240, at, d: 0.7, fs: 34, rot: -6, style: 'text-align:center;white-space:nowrap' });
        }
      });
      S.card(`<div style="display:flex;align-items:center;gap:14px"><div class="t-h3" style="color:${RED};font-size:${Math.round(32 * g.cap)}px;flex:none">KENAPA?</div><div class="t-body" style="font-size:${g.whyFs}px">${q.why}</div></div>`, { color: 'gold', notape: true, pad: '12px 20px', anim: 'slideL', x: 50, y: g.why, w: W, at: 0, d: R + 0.3 });
      S.card(`<div style="display:flex;align-items:center;gap:16px"><div style="width:70px;flex:none">${D.bulb()}</div><div><div class="t-label red" style="font-size:${Math.round(28 * g.cap)}px">TIP SPM</div><div class="t-body" style="font-size:${g.tipFs}px">${q.tip}</div></div></div>`, { notape: true, pad: '10px 20px', anim: 'slideU', x: 50, y: g.tip, w: W, at: tipLine, d: 0.3 });
      // huruf jawapan gergasi (≈1.2 s) kemudian memberi laluan kepada penerangan
      const out = { at: 0, d: R - 0.1 };
      S.add(`<div style="width:1080px;height:1100px;background:${CREAM}"></div>`, { anim: 'fade', dur: 0.12, x: 0, y: 264, w: 1080, at: 0, d: -0.12, out, sfx: false, z: 20 });
      S.add(`<div style="width:1080px;height:1100px;overflow:hidden;position:relative"><div style="position:absolute;left:-460px;top:-450px;width:2000px">${D.burst()}</div></div>`, { anim: 'fade', dur: 0.15, x: 0, y: 264, w: 1080, at: 0, d: -0.1, out, sfx: false, z: 21 });
      S.add(disc(LET[q.ans], 520, GOLD, RED, 360, 18), { anim: 'stamp', dur: 0.3, x: 280, y: 520, w: 520, at: 0, d: -0.05, out, sfx: 'stamp', z: 22 });
      S.add('<div class="t-title" style="font-size:88px;text-align:center">JAWAPANNYA…</div>', { anim: 'none', x: 40, y: 370, w: 1000, at: 0, d: -0.1, out, sfx: false, z: 22 });
      [[120, 520], [840, 560], [150, 940], [830, 960]].forEach(([x, y], i) => S.add(D.star(), { anim: 'pop', x, y, w: 120, at: 0, d: 0.12 + i * 0.06, out, sfx: false, z: 22 }));
    },
  };
}

// ---------------------------------------------------------------- produk
const productSvg = (D) => `<svg viewBox="0 0 620 520">
${D.R.rect(40, 90, 400, 390, { fill: RED, strokeWidth: 5 })}<text x="240" y="466" font-family="Marker" font-size="38" fill="${PAPER}" text-anchor="middle">KERTAS 2</text>
${D.R.rect(120, 20, 440, 400, { fill: CREAM, strokeWidth: 5 })}
${D.R.rect(120, 30, 440, 92, { fill: NAVY, strokeWidth: 5 })}
<text x="340" y="94" font-family="Marker" font-size="56" fill="${GOLD}" text-anchor="middle">KERTAS 1</text>
${[165, 225, 285, 345].map((y) => `${D.R.rect(156, y, 40, 40, { fill: PAPER, strokeWidth: 3 })}<path d="M164 ${y + 20} L174 ${y + 32} L192 ${y + 6}" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/>${D.R.line(218, y + 22, 528, y + 22, { strokeWidth: 5 })}`).join('')}
</svg>`;
const priceTag = (sz) => `<div style="width:100%;height:100%;border-radius:50%;background:${RED};border:10px solid ${NAVY};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:8px 9px 0 ${NAVY}"><div style="font-family:Marker;font-size:${Math.round(sz * 0.095)}px;color:${CREAM}">SEMUA SEKALI</div><div style="font-family:Marker;font-size:${Math.round(sz * 0.2)}px;color:${GOLD};line-height:1.05">RM17.45</div></div>`;
const RM = 'tujuh belas ringgit empat puluh lima sen';

function midScene(half) {
  return {
    id: 'separuh', bg: 'grid', transition: 'wipe', chrome: false, lead: 0.45, gap: 0.3, tail: 0.3,
    lines: [
      N('Separuh jalan! Dapat berapa markah setakat ni?'),
      N('Nak lebih banyak latihan? Kami ada 300 PDF Kertas 1 dan Kertas 2, hanya RM17.45!', `Nak lebih banyak latihan? Kami ada tiga ratus pi di ef Kertas 1 dan Kertas 2, hanya ${RM}!`),
      N('Okay, sambung! Soalan seterusnya.'),
    ],
    board: bd('Separuh jalan + promo ringkas', `SEPARUH JALAN! · MARKAH ANDA ?/${half} · 300 PDF · KERTAS 1 + KERTAS 2 · RM17.45`, 'Papan markah ?/4, kemudian produk doodle + "300 PDF" + lencana harga.'),
    draw(S, { D }) {
      S.text('SEPARUH <span class="hl">JALAN!</span>', { size: 'title', x: 30, y: 240, w: 1020, align: 'center', at: 0, d: -0.3, anim: 'pop', style: 'font-size:118px' });
      S.card(`<div style="display:flex;align-items:center;justify-content:center;gap:26px"><div class="t-h3" style="font-size:54px">MARKAH ANDA</div><div class="t-big" style="font-size:120px;line-height:1;color:${RED}">?/${half}</div></div>`, { color: 'gold', pad: '14px 20px', anim: 'pop', x: 90, y: 415, w: 900, at: 0, d: 0.9, pulse: [{ at: 0.7 }] });
      S.svg(productSvg(D), { anim: 'pop', x: 40, y: 650, w: 560, at: 1, d: 0, wob: { a: 2, f: 0.6 } });
      S.stamp('300 PDF', { x: 590, y: 660, w: 450, at: 1.42, d: 0, fs: 92, style: 'text-align:center;white-space:nowrap' });
      S.add(priceTag(330), { anim: 'pop', x: 660, y: 810, w: 330, h: 330, at: 1.75, d: 0, pulse: [{ at: 1.92 }], sfx: 'ding' });
      S.card('<div class="t-h3" style="font-size:44px;text-align:center;white-space:nowrap">TINGKATAN 4 <span class="red">·</span> TINGKATAN 5 <span class="red">·</span> T4 + T5</div>', { notape: true, pad: '10px 14px', anim: 'slideU', x: 50, y: 1165, w: 980, at: 1.6, d: 0 });
      S.stamp('SAMBUNG!', { x: 220, y: 1262, w: 640, at: 2, d: 0.2, fs: 66, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

function scoreScene(qs, a, b) {
  const rank = [['8/8', 'LAGENDA SEJARAH!', 'gold'], ['6–7', 'HEBAT!', ''], ['4–5', 'SIKIT LAGI!', ''], ['0–3', 'SIMPAN &amp; ULANG!', '']];
  return {
    id: 'markah', bg: 'grid', transition: 'wipe', lead: 0.5, tail: 0.6,
    lines: [
      N('Itu dia lapan soalan! Semak jawapan, dan kira markah anda.'),
      N('Lapan markah, lagenda sejarah! Enam atau tujuh, hebat! Kurang daripada itu, simpan video ni dan cuba lagi.'),
      N('Komen markah anda, dan soalan mana yang paling susah!'),
    ],
    board: bd('Kunci + papan markah', `KUNCI: ${qs.map((q) => q.n + LET[q.ans]).join(' · ')} · 8/8 LAGENDA SEJARAH · 6–7 HEBAT · 4–5 SIKIT LAGI · 0–3 SIMPAN & ULANG · KOMEN MARKAH + SOALAN PALING SUSAH`, 'Lapan kad jawapan pop, tangga gelaran markah, cop ajakan komen.'),
    draw(S, { D }) {
      S.text(`Kunci <span class="hl">Soalan ${a}–${b}</span>`, { size: 'h2', x: 50, y: 285, w: W, align: 'center', at: 0, d: -0.3 });
      qs.forEach((q, i) => S.card(`<div style="display:flex;align-items:center;justify-content:center;gap:14px"><div class="t-label" style="font-size:40px">${q.n}</div><div class="t-big" style="font-size:84px;color:${RED};line-height:1">${LET[q.ans]}</div></div>`, { notape: true, pad: '6px', color: i % 3 === 0 ? 'gold' : '', anim: 'pop', x: 50 + (i % 4) * 250, y: 395 + Math.floor(i / 4) * 140, w: 230, at: 0, d: 0.5 + i * 0.3, sfx: i % 2 ? false : 'pop' }));
      const at = [{ at: 1, d: 0.1 }, { at: 1.3 }, { at: 1.58 }, { at: 1.7 }];
      rank.forEach(([m, t, c], i) => S.card(`<div style="display:flex;align-items:center;gap:26px"><div class="t-big" style="font-size:66px;width:170px;text-align:center;line-height:1;color:${RED}">${m}</div><div class="t-h3" style="font-size:52px;white-space:nowrap">${t}</div></div>`, { notape: true, color: c, pad: '10px 20px', anim: 'slideL', x: 110, y: 700 + i * 118, w: 860, ...at[i], sfx: i ? 'swish' : 'ding' }));
      S.add(D.crown(), { anim: 'pop', x: 850, y: 655, w: 150, at: 1, d: 0.6, sfx: false, wob: { a: 5, f: 0.8 } });
      S.stamp('KOMEN MARKAH ANDA!', { x: 60, y: 1205, w: 960, at: 2, d: 0.1, fs: 70, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

function nextScene(nx) {
  return {
    id: 'seterusnya', bg: 'dots', transition: 'zoom', chrome: false, tail: 0.4, lead: 0.5,
    lines: [N(nx.say)],
    board: bd('Seterusnya', `${nx.label} · ${plain(nx.card)} · FOLLOW TITIK SEJARAH`, 'Maskot rasmi dan kad episod seterusnya.'),
    draw(S) {
      S.text('Jom <span class="hl">sambung!</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
      S.mascot({ x: 90, y: 480, w: 440, at: 0, d: 0 });
      S.arrow(560, 700, 720, 880, { at: 0, d: 0.5, color: RED, bend: -0.25 });
      S.card(`<div class="t-label red" style="font-size:40px">${nx.label}</div><div class="t-h3" style="font-size:62px">${nx.card}</div>`, { color: 'gold', x: 500, y: 900, w: 520, at: 0, d: 0.7 });
      S.stamp('FOLLOW + SIMPAN', { x: 120, y: 1190, w: 840, at: 0, d: 1.6, fs: 72, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

const promo = () => [
  {
    id: 'promo-1', bg: 'grid', transition: 'wipe', chrome: false, lead: 0.5, gap: 0.35, tail: 0.35,
    lines: [
      N('Nak latihan lebih banyak sebelum SPM?'),
      N('Pakej Titik Sejarah ada 300 fail PDF: set Kertas 1 dan Kertas 2.', 'Pakej Titik Sejarah ada tiga ratus fail pi di ef: set Kertas 1 dan Kertas 2.'),
      N('Untuk Tingkatan 4, Tingkatan 5, dan gabungan Tingkatan 4 dan 5.'),
    ],
    board: bd('Promo – pakej 300 PDF', 'PAKEJ TITIK SEJARAH · 300 FAIL PDF · KERTAS 1 + KERTAS 2 · TINGKATAN 4 · TINGKATAN 5 · GABUNGAN T4 + T5', 'Produk doodle Kertas 1 + Kertas 2, cop 300, tiga kad tingkatan.'),
    draw(S, { D }) {
      S.text('Nak <span class="red">lebih banyak</span><br>latihan <span class="hl">SPM?</span>', { size: 'title', x: 30, y: 240, w: 1020, align: 'center', at: 0, d: -0.3, dur: 0.8, style: 'font-size:92px;line-height:1.12' });
      S.svg(productSvg(D), { anim: 'pop', x: 40, y: 490, w: 540, at: 1, d: 0, wob: { a: 2, f: 0.6 } });
      S.stamp('300', { x: 600, y: 500, w: 420, at: 1.35, d: 0, fs: 170, style: 'text-align:center;white-space:nowrap' });
      S.text('FAIL PDF', { size: 'h2', anim: 'pop', x: 600, y: 745, w: 420, align: 'center', at: 1.5, style: 'font-size:70px' });
      S.card('<div class="t-h3" style="font-size:56px;text-align:center;white-space:nowrap">KERTAS 1 <span class="red">+</span> 2</div>', { color: 'gold', notape: true, pad: '8px', anim: 'pop', x: 590, y: 850, w: 440, at: 1.72, style: 'zoom:1' });
      [['TINGKATAN 4', 2.05], ['TINGKATAN 5', 2.35], ['GABUNGAN T4 + T5', 2.6]].forEach(([t, at], i) => S.card(`<div style="display:flex;align-items:center;gap:18px"><div style="width:60px;flex:none">${D.check()}</div><div class="t-h3" style="font-size:52px;white-space:nowrap">${t}</div></div>`, { notape: true, pad: '8px 22px', anim: 'slideL', x: 160, y: 985 + i * 112, w: 760, at }));
    },
  },
  {
    id: 'promo-2', bg: 'dots', transition: 'zoom', chrome: false, lead: 0.4, gap: 0.35, tail: 0.5,
    lines: [N('Semua sekali hanya RM17.45!', `Semua sekali hanya ${RM}!`), N('Berminat? PM kami di TikTok sekarang!')],
    board: bd('Promo – harga & ajakan', '300 PDF · SEMUA SEKALI RM17.45 · NAK BELI? PM DI TIKTOK', 'Lencana harga besar berdenyut; kad "NAK BELI? PM DI TIKTOK"; maskot.'),
    draw(S, { D }) {
      S.add('<div style="text-align:center"><span class="pill" style="font-size:46px">300 PDF · KERTAS 1 + 2</span></div>', { anim: 'pop', x: 40, y: 250, w: 1000, at: 0, d: -0.3 });
      S.add(priceTag(520), { anim: 'pop', x: 280, y: 360, w: 520, h: 520, at: 0, d: 0.4, pulse: [{ at: 0.75 }], sfx: 'ding' });
      S.card(`<div class="t-big" style="font-size:96px;text-align:center;line-height:1.05;color:${RED}">NAK BELI?</div><div class="t-h3" style="font-size:72px;text-align:center"><span class="hl">PM DI TIKTOK</span></div>`, { color: 'gold', notape: true, anim: 'pop', x: 330, y: 960, w: 700, at: 1, d: 0 });
      S.mascot({ x: 40, y: 940, w: 270, at: 1, d: 0.3 });
    },
  },
];

// susun atur sebenar (untuk engine/k1lint.mjs)
const fit = (f, q, caps) => { let g; for (const c of caps) { g = f(q, c); if (g.end <= BOTTOM) break; } return g; };
export const _layout3 = (q) => ({ max: BOTTOM, q: fit(layoutQ, q, [1.6, 1.5, 1.4, 1.3, 1.2, 1.1, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]), a: fit(layoutA, q, [1.6, 1.5, 1.42, 1.35, 1.25, 1.15, 1.05, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]) });

export function makeEpisodeV3(meta, qs) {
  const a = qs[0].n, b = qs[qs.length - 1].n, half = Math.floor(qs.length / 2);
  const scenes = [hookScene(meta, a, b)];
  qs.forEach((q, i) => {
    if (i === half) scenes.push(midScene(half));
    scenes.push(qScene(q, { i, n: qs.length }), aScene(q, { i }));
  });
  scenes.push(scoreScene(qs, a, b), nextScene(meta.next), ...promo(), END);
  return {
    id: meta.id, file: meta.file, title: meta.title, hookN: meta.hook.n,
    header: { chip: `LATIHAN K1 • SET 0${meta.set}`, sub: `Soalan ${a}–${b}` },
    src: 'Sumber: Set Latihan Titik Sejarah · Buku Teks KSSM',
    music: meta.music || { key: 60, bpm: 102, variant: 0 },
    scenes,
  };
}

// bahagian yang diguna semula oleh siri Tingkatan 5 (episodes/k5lib.js)
export const _v3 = { qScene, aScene, scoreScene, layoutQ, layoutA };
