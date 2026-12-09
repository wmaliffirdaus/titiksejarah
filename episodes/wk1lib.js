// Titik Sejarah – "Minggu Ulang Kaji Kertas 1" (resit Jan 2027) short-form kit: helpers for main videos (60–100 s) and bonus shorts (30–45 s).
// Chapter 1 doodle-notebook look, brand palette only. Subtitles occupy y 1372–1502 → content must stay above y 1345.
import { NAVY, GOLD, RED, PAPER, NOW, END, numCard } from './b4lib.js';
export { NAVY, GOLD, RED, PAPER, NOW, END, numCard };

const plain = (s) => String(s).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, 'x');
const nl = (html, fs, w, cw = 0.6) => String(html).split(/<br\s*\/?>/).reduce((a, seg) => a + Math.max(1, Math.ceil(plain(seg).length * fs * cw / w)), 0);

export const bd = (name, text, visual) => ({ name, visual: visual || 'Elemen doodle muncul mengikut sebutan.', doodle: 'Kad, cop, doodle.', text, anim: 'Kad meluncur / pop mengikut sebutan.' });
export const MUSIC = (key = 60, variant = 1) => ({ key, bpm: 100, variant });

// episode wrapper (brand end card appended)
export const ep = ({ id, file, title, chip, sub, music, scenes }) => ({
  id, file, title,
  header: { chip, sub },
  src: 'Sumber: Buku Teks Sejarah KSSM · Set Latihan Titik Sejarah',
  music: music || MUSIC(),
  scenes: [...scenes, END],
});

// ---- calendar grid (Day 1 bonus) ------------------------------------------------------------------------------
export function calendar(S, { y0 = 470, n = 30, cols = 6, w = 140, h = 128, gx = 20, gy = 18, at = 'start' } = {}) {
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    S.add(`<div style="width:${w}px;height:${h}px;border:5px solid ${NAVY};border-radius:16px;background:${PAPER};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:56px;color:${NAVY}">${i + 1}</div>`,
      { anim: 'none', x: 50 + c * (w + gx), y: y0 + r * (h + gy), w, at: 'start', d: -0.35 });
  }
}

// ---- first scene (frame 1 = complete image + hook) -------------------------------------------------------------
export function hook({ say, title, size = 'title', boardText, draw, stamp, stampY = 1000, id = 'hook' }) {
  return {
    id, bg: 'dots', chrome: false,
    lines: [{ text: say, pause: 0.3 }],
    board: bd('Hook', boardText || title.replace(/<[^>]*>/g, ' '), 'Frame pertama lengkap: tajuk besar + doodle + cop.'),
    draw(S, ctx) {
      S.text(title, { size, x: 60, y: 300, w: 960, align: 'center', ...NOW });
      if (draw) draw(S, ctx);
      if (stamp) S.stamp(stamp, { x: 100, y: stampY, w: 880, at: 0, d: 1.8, fs: 58, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

// ---- numbered steps: card i appears on spoken line i+1 (line 0 = intro) ---------------------------------------
export function steps({ id, lines, title, items, y0 = 430, gap = 230, trans = 'paper', bg, fs = 50, boardText }) {
  return {
    id, bg, transition: trans,
    lines,
    board: bd(title.replace(/<[^>]*>/g, ''), boardText || items.map((i) => plain(i.html)).join(' · ')),
    draw(S) {
      S.text(title, { size: 'h3', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.3 });
      items.forEach((it, i) => S.card(numCard(it.n ?? i + 1, it.html, it.color || RED, it.fs || fs), { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: y0 + i * gap, w: 960, at: it.at ?? i + 1, d: it.d ?? 0.15, color: it.card || '', rot: i % 2 ? 1 : -1, pad: '16px 24px' }));
    },
  };
}

// ---- 2–3 "pair" rows (label ➜ big answer) revealed on lines -----------------------------------------------------
export function rows({ id, lines, title, items, y0 = 450, gap = 250, trans = 'paper', bg, stamp }) {
  return {
    id, bg, transition: trans, lines,
    board: bd(title.replace(/<[^>]*>/g, ''), items.map((i) => plain(i.l) + ' = ' + plain(i.r)).join(' · ')),
    draw(S) {
      S.text(title, { size: 'h3', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.3 });
      items.forEach((it, i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:${it.lf || 54}px">${it.l}</div><div class="t-big red" style="font-size:${it.rf || 84}px;white-space:nowrap">${it.r}</div></div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: y0 + i * gap, w: 960, at: it.at ?? i, d: it.d ?? 0.2, color: i === 0 ? 'gold' : '', pad: '18px 26px', rot: i % 2 ? 1 : -1 }));
      if (stamp) S.stamp(stamp.t, { x: 90, y: stamp.y || 1190, w: 900, at: stamp.at ?? 0, d: stamp.d ?? 2, fs: stamp.fs || 54, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

// ---- one MCQ: question card, options, countdown during the narration pause, tick + JAWAPAN stamp ----------------
export function mcq({ id, label, q, opts, ans, qSay, aSay, count = 3, first = false, trans, bg = 'grid', letters = 'ABCD', chrome, reveal = true, noteStamp }) {
  const LET = letters;
  const countdown = Array.from({ length: count }, (_, i) => String(count - i));
  const pause = count + 0.4;
  // layout (shrink fonts until it clears the subtitle zone)
  let L = null;
  for (const cap of [1.0, 0.92, 0.85, 0.78, 0.7]) {
    const stemFs = Math.round(48 * cap), optFs = Math.round(42 * cap);
    const stemH = Math.round(nl(q, stemFs, 880, 0.62) * stemFs * 1.28 + 44);
    const optH = Math.round(optFs * 1.28 + 36);
    const y0 = 390 + stemH + 26;
    const end = y0 + opts.length * (optH + 12);
    L = { cap, stemFs, optFs, stemH, optH, y0, end };
    if (end <= 1180) break;
  }
  return {
    id, bg, transition: trans, chrome,
    lines: [{ text: qSay, pause }, aSay],
    board: bd(`Kuiz – ${label}`, `${label} · ${plain(q)} · ${opts.map((o, i) => (LET[i] || '') + ' ' + plain(o)).join(' · ')} · JAWAPAN: ${plain(opts[ans])}`, 'Kad soalan kertas koyak; pilihan; jam undur; tanda semak; cop JAWAPAN.'),
    draw(S, { D }) {
      const st = first ? { anim: 'none', at: 'start' } : null;
      const a = (anim, d) => (st ? { ...st, d: -0.35 } : { anim, at: 0, d });
      S.add(`<span class="pill" style="font-size:36px">${label}</span>`, { ...a('pop', -0.3), x: 60, y: 300, w: 500 });
      S.card(`<div class="t-h3" style="font-size:${L.stemFs}px;line-height:1.28">${q}</div>`, { tear: true, ...a('slideU', 0.1), x: 60, y: 390, w: 960 });
      opts.forEach((o, i) => S.card(`<div style="display:flex;align-items:center;gap:16px;min-height:${L.optH - 24}px">${LET[i] && LET[i] !== ' ' ? `<div style="flex:none;width:${L.optFs + 14}px;height:${L.optFs + 14}px;border-radius:50%;background:${NAVY};border:4px solid ${NAVY};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${Math.round(L.optFs * 0.6)}px;color:${GOLD}">${LET[i]}</div>` : ''}<div class="t-body" style="font-size:${L.optFs}px;padding-right:70px">${o}</div></div>`,
        { notape: true, pad: '0 20px', ...a('slideR', 1.0 + i * 0.28), x: 60, y: L.y0 + i * (L.optH + 12), w: 960, sfx: first ? false : (i ? false : 'swish') }));
      countdown.forEach((c, i) => S.add(`<div style="width:130px;height:130px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:76px;color:#172C63">${c}</div>`, { anim: 'pop', x: 880, y: 265, w: 130, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
      if (!reveal) { S.stamp(noteStamp || 'JAWAPAN: DI VIDEO PENUH', { x: 60, y: Math.min(L.end + 14, 1235), w: 960, at: 1, d: 0.15, fs: 50, rot: -2, style: 'text-align:center;white-space:nowrap' }); return; }
      S.add(D.check(), { anim: 'pop', x: 920, y: L.y0 + ans * (L.optH + 12) + (L.optH - 70) / 2, w: 70, at: 1, sfx: 'ding' });
      S.add(`<div style="width:100%;height:100%;border:8px solid #F5C928;border-radius:22px;background:rgba(245,201,40,.25);box-sizing:border-box"></div>`, { anim: 'pop', x: 56, y: L.y0 + ans * (L.optH + 12) - 3, w: 968, h: L.optH + 6, at: 1, d: 0.05, sfx: false });
      const t = plain(opts[ans]);
      S.stamp(`JAWAPAN: ${LET[ans] && LET[ans] !== ' ' ? LET[ans] : t}`, { x: 60, y: Math.min(L.end + 14, 1235), w: 960, at: 1, d: 0.15, fs: 56, rot: -2, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

// ---- closing CTA scene with maskot, then brand end card (END) ---------------------------------------------------
export function cta({ say, stamp = 'SAVE &amp; SHARE', sub, id = 'cta', trans = 'zoom' }) {
  return {
    id, bg: 'grid', transition: trans, tail: 0.5,
    lines: [say],
    board: bd('Ajakan penutup', `${plain(stamp)} · ${sub ? plain(sub) : ''}`, 'Maskot rasmi, cop SAVE & SHARE, bintang.'),
    draw(S, { D }) {
      S.mascot({ x: 280, y: 340, w: 520, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
      S.stamp(stamp, { x: 80, y: 900, w: 920, at: 0, d: 1.0, fs: 64, style: 'text-align:center;white-space:nowrap' });
      if (sub) S.text(sub, { size: 'h3', x: 60, y: 1060, w: 960, align: 'center', at: 0, d: 1.6 });
      S.add(D.star(), { anim: 'pop', x: 860, y: 330, w: 120, at: 0, d: 1.4, pulse: [{ at: 0, d: 2 }], sfx: false });
    },
  };
}
