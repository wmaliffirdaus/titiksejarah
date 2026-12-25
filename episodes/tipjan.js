// Titik Sejarah – video tip Kertas 1 (4, 8, 11, 12 Jan 2027). Gaya doodle Bab 1, palet jenama, rentak semula jadi.
// Pembukaan sama seperti Set v3: "SPM Sejarah Kertas 1 kena repeat?" ➜ janji video. Kandungan mesti di atas y 1345.
import { NAVY, GOLD, RED, PAPER, NOW, END, bd, cta } from './wk1lib.js';
export { cta, NAVY, GOLD, RED, PAPER };
export const tip = ({ id, file, title, sub, music, scenes }) => ({
  id, file, title, header: { chip: 'TIP KERTAS 1', sub }, src: 'Sumber: Buku Teks Sejarah KSSM · Set Latihan Titik Sejarah', music, scenes: [...scenes, END],
});
const SHOW = { anim: 'pop', at: 1, d: 0, sfx: false }, plain = (s) => s.replace(/<[^>]*>/g, ' ');

export function hookT({ say, big, fs = 112, stamp, draw }) {
  const gone = { at: 1, d: -0.12 };
  return {
    id: 'hook', bg: 'dots', chrome: false, lead: 0.15, gap: 0.2, tail: 0.25, lines: ['SPM Sejarah Kertas 1 kena repeat?', say],
    board: bd('Hook', `SPM SEJARAH KERTAS 1 KENA REPEAT? · ${plain(big)} · ${stamp}`, 'Frame pertama lengkap: tajuk besar + skrol, mahkota, kapal, keris; bertukar kepada janji video.'),
    draw(S, { D }) {
      S.add(D.burst(), { anim: 'none', at: 'start', d: -0.35, x: -460, y: -260, w: 2000, sfx: false, cls: 'burst' });
      S.text('SPM SEJARAH<br><span class="red">KERTAS 1</span><br><span class="hl">KENA REPEAT?</span>', { size: 'title', x: 30, y: 236, w: 1020, align: 'center', ...NOW, out: gone, style: 'font-size:152px;line-height:1.1' });
      S.svg(D.scroll('', {}), { ...NOW, out: gone, x: 70, y: 775, w: 200 });
      S.add(D.crown(), { ...NOW, out: gone, x: 310, y: 800, w: 180, pulse: [{ at: 0, d: 0.9 }] });
      S.svg(D.ship(), { ...NOW, out: gone, x: 520, y: 780, w: 250, pulse: [{ at: 0, d: 1.3 }] });
      S.add(D.keris(), { ...NOW, out: gone, x: 860, y: 765, w: 100 });
      S.text(big, { size: 'title', x: 30, y: 270, w: 1020, align: 'center', ...SHOW, sfx: 'pop', style: `font-size:${fs}px;line-height:1.12` });
      draw(S, D);
      S.stamp(stamp, { x: 60, y: 1205, w: 960, ...NOW, fs: 62, style: 'text-align:center;white-space:nowrap' });
    },
  };
}

// satu perangkap: soalan + dua kad pilihan ➜ jeda ➜ jawapan betul diserlah, salah dipangkah, kad nota
export function trap({ n, of = 5, q, l, r, ans, ask, tell, note, dd, i = 0 }) {
  const cards = [l, r];
  return {
    id: `p${n}`, bg: i % 2 ? 'grid' : 'dots', transition: i ? 'paper' : 'wipe', lines: [{ text: ask, pause: 1.9 }, tell], tail: 0.45,
    board: bd(`Perangkap ${n}`, `${plain(q)} · ${cards.map((c) => plain(c[0])).join(' / ')} · JAWAPAN: ${plain(cards[ans][0])} · ${plain(note)}`, 'Dua kad pilihan; jeda; tanda semak dan pangkah; kad nota.'),
    draw(S, { D }) {
      S.add(`<span class="pill" style="font-size:42px;background:${RED};color:${PAPER}">PERANGKAP ${n}/${of}</span>`, { anim: 'pop', x: 50, y: 290, w: 480, at: 0, d: -0.3 });
      if (dd && D[dd]) S.add(D[dd](), { anim: 'pop', x: 860, y: 270, w: 140, at: 0, d: 0.1, sfx: false });
      S.card(`<div class="t-h3" style="font-size:64px;line-height:1.22;text-align:center">${q}</div>`, { tear: true, anim: 'slideU', x: 50, y: 420, w: 980, at: 0, d: 0 });
      cards.forEach(([t, s], k) => {
        const x = 50 + k * 510;
        S.card(`<div class="t-big" style="font-size:${Math.min(116, Math.floor(600 / t.length))}px;text-align:center;line-height:1.1;white-space:nowrap">${t}</div><div class="t-label" style="font-size:38px;text-align:center">${s}</div>`, { color: k ? '' : 'gold', notape: true, pad: '34px 10px', anim: 'pop', x, y: 750, w: 470, at: 0, d: 0.7 + k * 0.35, rot: k ? 2 : -2 });
        S.add(k === ans ? D.check() : D.cross(), { anim: 'stamp', x: x + 335, y: 655, w: 120, at: 1, d: k === ans ? 0 : 0.35, sfx: k === ans ? 'ding' : 'swish', z: 5 });
      });
      S.add(D.vs(), { anim: 'pop', x: 465, y: 775, w: 150, at: 0, d: 1.2, z: 3, sfx: false, out: { at: 1, d: -0.1 } });
      S.card(`<div class="t-h3" style="font-size:52px;text-align:center;line-height:1.22">${note}</div>`, { color: 'gold', anim: 'slideU', x: 70, y: 1080, w: 940, at: 1, d: 0.9 });
    },
  };
}

// pasangan tarikh: kad kiri pada ayat 0, kanan pada ayat 1, petua ingatan pada ayat 2
export function pair({ n, of = 5, title, l, r, says, memo, dd, i = 0 }) {
  return {
    id: `t${n}`, bg: i % 2 ? 'grid' : 'dots', transition: i ? 'paper' : 'wipe', lines: says, tail: 0.4,
    board: bd(`Tarikh ${n}`, `${plain(title)} · ${l.join(' = ')} · ${r.join(' = ')} · ${plain(memo)}`, 'Dua kad tarikh besar muncul mengikut sebutan; cop petua ingatan.'),
    draw(S, { D }) {
      S.add(`<span class="pill" style="font-size:42px;background:${RED};color:${PAPER}">TARIKH ${n}/${of}</span>`, { anim: 'pop', x: 50, y: 290, w: 440, at: 0, d: -0.3 });
      if (dd && D[dd]) S.add(D[dd](), { anim: 'pop', x: 885, y: 262, w: 108, at: 0, d: 0.1, sfx: false });
      S.text(title, { size: 'h2', x: 40, y: 420, w: 1000, align: 'center', at: 0, d: -0.2, style: 'font-size:76px' });
      [l, r].forEach(([a, b], k) => S.card(`<div style="display:flex;align-items:center;justify-content:space-between;gap:20px"><div class="t-h3" style="font-size:54px;line-height:1.1">${a}</div><div class="t-big red" style="font-size:${b.length > 8 ? 66 : 92}px;white-space:nowrap">${b}</div></div>`, { color: k ? '' : 'gold', pad: '30px 28px', anim: k ? 'slideR' : 'slideL', x: 50, y: 600 + k * 230, w: 980, at: k, d: 0.15, rot: k ? 1 : -1 }));
      S.stamp(memo, { x: 50, y: 1130, w: 980, at: 2, d: 0.1, fs: Math.min(60, Math.floor(1330 / plain(memo).length)), style: 'text-align:center;white-space:nowrap' });
    },
  };
}

// senarai: baris [kiri, kanan] muncul pada ayat ke-i
export function list({ id, title, says, items, stamp, stampAt, i = 0, tag = 'TIP' }) {
  const gap = Math.min(215, Math.floor(700 / items.length));
  return {
    id, bg: i % 2 ? 'grid' : 'dots', transition: i ? 'paper' : 'wipe', lines: says, tail: 0.45,
    board: bd(plain(title), items.map((x) => x.slice(0, 2).map(plain).join(' ')).join(' · ') + (stamp ? ' · ' + stamp : ''), 'Kad meluncur mengikut sebutan; cop di hujung.'),
    draw(S) {
      S.text(title, { size: 'h2', x: 40, y: 310, w: 1000, align: 'center', at: 0, d: -0.3, style: 'font-size:82px;line-height:1.1' });
      items.forEach(([a, b, at, d], k) => S.card(`<div style="display:flex;align-items:center;gap:26px"><div class="t-big red" style="font-size:72px;min-width:${a.length > 2 ? 250 : 90}px;text-align:center;white-space:nowrap;line-height:1">${a}</div><div class="t-h3" style="font-size:50px;line-height:1.15">${b}</div></div>`, { color: k % 2 ? '' : 'gold', pad: '20px 22px', notape: true, anim: k % 2 ? 'slideR' : 'slideL', x: 50, y: 480 + k * gap, w: 980, at: at ?? k, d: d ?? 0.1 }));
      if (stamp) S.stamp(stamp, { x: 50, y: 1215, w: 980, at: stampAt ?? says.length - 1, d: 0.6, fs: Math.min(60, Math.floor(1330 / plain(stamp).length)), style: 'text-align:center;white-space:nowrap' });
    },
  };
}
