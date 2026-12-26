// Bab 9 full chapter, version 2: native 16:9 drawings, one function per scene of b9v2_script.js (same order).
import * as K from './v2kit.js';
import { quizPair, strip, calendar, longTable, hall, idCard, doc, newspaper, letter } from './widelib.js';
import { school, ballot } from './b7lib.js';
import { plane } from './b9lib.js';
import { onn, tunku, razak, tcl, suit, india, cina, british, raja, kids } from './v2cast.js';
const { NAVY, GOLD, RED, PAPER, CREAM, GREY, WOOD, LN, NOW, head, mkr, pill, body, card, bubble, num, slab, row, who, line, vsplit, one, stage, O, people } = K;
const P = (o) => (D, x = {}) => D.person({ ...o, ...x });
const reid = P({ hat: 'hair', shirt: NAVY, pants: NAVY, sash: RED }), jennings = P({ hat: 'hair', shirt: LN, pants: NAVY }), mckell = P({ hat: 'hair', shirt: CREAM, pants: NAVY }), malik = P({ hat: 'hair', shirt: GOLD, pants: NAVY }), hamid = P({ hat: 'hair', shirt: RED, pants: NAVY });
const five = (D) => [reid(D), jennings(D), mckell(D), malik(D), hamid(D)];
const plas = (D, o) => doc(D, 'PERLEMBAGAAN', { fs: 40, seal: '1957', ...o });
const shake = (D, a, b, w) => people([a, b], w);
const mosque = (D) => `<svg viewBox="0 0 300 240">${D.R.path('M70 130 Q74 60 150 34 Q226 60 230 130 Z', { fill: GOLD, strokeWidth: 6 })}${D.R.rect(40, 130, 220, 96, { fill: PAPER, strokeWidth: 6 })}${D.R.path('M124 226 L124 176 Q150 146 176 176 L176 226 Z', { fill: NAVY, strokeWidth: 4 })}<path d="M150 34 L150 16" stroke="${NAVY}" stroke-width="7"/><path d="M158 2 A11 11 0 1 0 160 18 A9 9 0 0 1 158 2 Z" fill="${RED}"/>${D.R.rect(6, 60, 26, 166, { fill: CREAM, strokeWidth: 5 })}${D.R.rect(268, 60, 26, 166, { fill: CREAM, strokeWidth: 5 })}${D.R.poly([[2, 60], [19, 28], [36, 60]], { fill: RED, strokeWidth: 4 })}${D.R.poly([[264, 60], [281, 28], [298, 60]], { fill: RED, strokeWidth: 4 })}</svg>`;
const cradle = (D) => `<svg viewBox="0 0 260 200">${D.R.path('M30 70 Q30 170 130 170 Q230 170 230 70 Z', { fill: GOLD, strokeWidth: 6 })}${D.R.circle(130, 66, 74, { fill: '#EFC39A', strokeWidth: 5 })}${D.R.path('M98 46 Q130 14 162 46', { strokeWidth: 9 })}<circle cx="116" cy="66" r="5" fill="${NAVY}"/><circle cx="144" cy="66" r="5" fill="${NAVY}"/><path d="M118 82 Q130 92 142 82" stroke="${NAVY}" stroke-width="4" fill="none"/>${D.R.path('M20 186 Q130 210 240 186', { strokeWidth: 8, stroke: WOOD })}</svg>`;
const perkara = (n, t, c = '') => `<div class="card notape ${c}" style="height:100%;box-sizing:border-box;padding:16px;text-align:center">${mkr('PERKARA', 40, NAVY, 'center')}${num(n, 150, RED, 'center')}${body(t, 44, 'center')}</div>`;

export const DRAW = [
  // 0 – hook
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3), o4 = O(4);
    S.add(num('31 OGOS 1957', 210, GOLD, 'center'), { ...NOW, x: 200, y: 110, w: 1520, out: o1 }); S.add(slab('MERDEKA!', 230), { anim: 'stamp', x: 440, y: 360, w: 1040, at: at(0, 'merdeka'), rot: -2, sfx: 'stamp', out: o1 }); S.add(D.star(), { ...NOW, x: 140, y: 420, w: 230, out: o1 }); S.add(D.star(), { ...NOW, x: 1550, y: 420, w: 230, out: o1 }); S.add(mkr('Tetapi tahukah anda…', 72, CREAM, 'center'), { anim: 'wipe', x: 200, y: 740, w: 1520, at: at(0, 'Tetapi'), out: o1 });
    stage(S, 120, 120, 620, 740, { at: 1, out: o3 }); S.add(plas(D), { anim: 'zoom', x: 185, y: 150, w: 500, at: 1, out: o3 }); S.add(mkr('Siapa yang<br><span style="color:#F5C928">MENULISNYA?</span>', 128, CREAM), { anim: 'wipe', x: 830, y: 240, w: 1040, at: 1, out: o2 }); S.add(D.question(RED), { anim: 'pop', x: 350, y: 400, w: 180, at: at(1, 'menulis'), z: 5, out: o2 });
    S.add(slab('5 ORANG ASING!', 130), { anim: 'stamp', x: 810, y: 130, w: 1050, at: at(2, 'lima'), rot: -2, sfx: 'stamp', out: o3 }); stage(S, 800, 370, 1070, 250, { at: at(2, 'lima'), out: o3 }); row(S, five(D), { x: 830, step: 205, y: 385, w: 165, at: at(2, 'lima'), out: o3 }); S.add(mkr('Bagaimana <span style="color:#F5C928">pelbagai kaum</span><br>boleh menerimanya?', 74, CREAM, 'center'), { anim: 'wipe', x: 790, y: 665, w: 1090, at: at(2, 'bagaimana'), out: o3 });
    S.add(D.burst(), { anim: 'fade', x: 360, y: -100, w: 1200, at: 3, sfx: false, cls: 'burst', out: o4 }); S.add(mkr('TITIK <span style="color:#F5C928">SEJARAH</span>', 200, CREAM, 'center'), { anim: 'pop', x: 100, y: 290, w: 1720, at: 3, out: at(3, 'Perlembagaan', -0.03) }); S.add(slab('PERLEMBAGAAN 1957', 170), { anim: 'stamp', x: 170, y: 290, w: 1580, at: at(3, 'Perlembagaan'), rot: -2, sfx: 'stamp', out: o4 }); S.add(mkr('Bab 9 · Persekutuan Tanah Melayu', 70, GOLD, 'center'), { anim: 'fade', x: 100, y: 680, w: 1720, at: at(3, 'Bab 9'), out: o4 });
    K.tenIntro(S, 4, at);
  },
  // 1 – timeline, why it matters
  (S, { D }, at) => {
    const o = O(2);
    head(S, 'Jalan ke <span class="red">perlembagaan</span>', { out: o });
    [[220, 'JAN–FEB 1956', 'Rundingan di <b>London</b>', at(0, 'Januari'), hall(D, 'LONDON'), 330], [710, '8 MAC 1956', '<b>Suruhanjaya Reid</b>', at(0, '8 Mac'), people(five(D).slice(0, 3), 95, 8), 330], [1190, '5 OGOS 1957', '<b>Perjanjian Persekutuan</b>', at(1, '5 Ogos'), doc(D, 'PERJANJIAN', { fs: 54, seal: '5/8' }), 200], [1680, '31 OGOS 1957', '<b>Berkuat kuasa!</b>', at(1, '31 Ogos'), plas(D), 200]].forEach(([x, d, t, c, ic, w], i) => {
      S.add(ic, { anim: 'pop', x: x - w / 2, y: [330, 390, 295, 295][i], w, at: c, out: o }); S.add(`<div style="width:44px;height:44px;box-sizing:border-box;border-radius:50%;background:${i === 3 ? GOLD : RED};border:7px solid ${NAVY}"></div>`, { anim: 'pop', x: x - 22, y: 577, w: 44, at: c, z: 3, sfx: false, out: o }); S.add(`<div style="text-align:center">${pill(d, 50)}</div>`, { anim: 'pop', x: x - 230, y: 640, w: 460, at: c, sfx: false, out: o }); S.add(body(t, 46, 'center'), { anim: 'fade', x: x - 220, y: 735, w: 440, at: c, d: 0.15, sfx: false, out: o });
    });
    S.add(`<div style="height:14px;background:${NAVY};border-radius:8px"></div>`, { ...NOW, x: 60, y: 592, w: 1800, z: 1, out: o });
    S.add(plas(D), { anim: 'zoom', x: 130, y: 120, w: 580, at: 2 }); S.add(mkr('Undang-undang', 90), { anim: 'wipe', x: 820, y: 170, w: 1000, at: at(2, 'undang') }); S.add(slab('TERTINGGI', 170), { anim: 'stamp', x: 820, y: 290, w: 1000, at: at(2, 'tertinggi'), rot: -2, sfx: 'stamp' }); row(S, kids(D), { x: 830, step: 240, y: 560, w: 230, at: at(2, 'permuafakatan') });
  },
  // 2 – 9.1 ship, not plane; three reasons
  (S, { D }, at) => {
    const o = O(2);
    S.add(tunku(D, { pose: 'point' }), { anim: 'slideU', x: 430, y: 190, w: 440, at: 0, out: at(0, 'kapal laut', -0.02) }); S.add(mkr('ke <span class="red">London</span>!', 130), { anim: 'wipe', x: 960, y: 360, w: 760, at: at(0, 'London'), out: at(0, 'kapal laut', -0.02) });
    S.add(D.ship(), { anim: 'slideL', x: 130, y: 260, w: 760, at: at(0, 'kapal laut'), out: o }); S.add(D.check(), { anim: 'stamp', x: 660, y: 190, w: 200, at: at(0, 'kapal laut'), d: 0.3, sfx: 'ding', out: o }); S.add(mkr('KAPAL LAUT', 90, RED, 'center'), { anim: 'fade', x: 130, y: 110, w: 760, at: at(0, 'kapal laut'), out: o });
    S.add(plane(D), { anim: 'slideR', x: 1040, y: 330, w: 760, at: at(0, 'bukan'), out: o }); S.add(D.cross(), { anim: 'stamp', x: 1270, y: 330, w: 300, at: at(0, 'bukan'), d: 0.35, sfx: 'stamp', out: o }); S.add(mkr('KAPAL TERBANG', 90, NAVY, 'center'), { anim: 'fade', x: 1020, y: 110, w: 820, at: at(0, 'bukan'), out: o }); S.add(slab('KENAPA?', 110, GOLD), { anim: 'stamp', x: 1080, y: 690, w: 680, at: 1, sfx: 'stamp', out: o });
    head(S, '3 faktor <span class="red">rundingan</span>', { at: 2, d: 0 });
    strip(S, [[D.globe(), 300, '<b>Mesir, India, Burma, Filipina</b> sudah merdeka', 2], [people([british(D, { pose: 'present' })], 220), 220, 'British <b>berjanji</b> membantu kita', at(3, 'berjanji'), 'gold'], [ballot(D), 300, '<b>PRU 1955</b> asas perlembagaan', at(3, 'PRU 1955')]], { fs: 54, from: 2, h: 640, y: 210 });
  },
  // 3 – two sides, one delegation
  (S, { D }, at) => {
    head(S, 'Satu rombongan, <span class="red">dua pihak</span>'); vsplit(S, { y: 210, h: 500 });
    S.add(slab('RAJA-RAJA MELAYU', 60, GOLD), { anim: 'stamp', x: 130, y: 205, w: 730, at: at(0, 'Raja-raja'), sfx: 'stamp' }); ['Perak', 'Selangor', 'Johor', 'Kelantan'].forEach((n, i) => S.add(who(D.person({ hat: 'songkok', shirt: [GOLD, LN, PAPER, RED][i], samping: [RED, GOLD, RED, GOLD][i] }), n, '', 200, 40), { anim: 'slideU', x: 60 + i * 222, y: 345, w: 220, at: at(0, n) })); S.add(mkr('4 Menteri Besar', 50, RED, 'center'), { anim: 'fade', x: 60, y: 680, w: 860, at: at(0, 'Kelantan') });
    S.add(slab('PERIKATAN', 60), { anim: 'stamp', x: 1120, y: 205, w: 560, at: at(1, 'Perikatan'), sfx: 'stamp' }); [[tunku(D), 'Tunku', 'Tunku'], [razak(D), 'Razak', 'Razak'], [tcl(D), 'H.S. Lee', 'H.S.'], [razak(D, { hat: 'hair' }), 'Dr. Ismail', 'Dr.']].forEach(([p, n, w], i) => S.add(who(p, n, '', 200, 34), { anim: 'slideU', x: 985 + i * 222, y: 345, w: 220, at: at(1, w) }));
    S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:30px"><div style="width:80px">${D.heart()}</div>${mkr('Disokong <span class="red">semua kaum</span>, termasuk Parti Rakyat dan Parti Negara', 46)}</div>`, { color: 'gold', h: 124 }), { anim: 'slideU', x: 60, y: 752, w: 1800, at: at(1, 'Semua kaum') }); S.illus({ x: 1690, y: 130, at: 0 });
  },
  // 4 – the journey
  (S, { D }, at) => {
    const o = O(2);
    head(S, 'Dari Singapura ke <span class="red">London</span>', { out: o });
    [[260, 640, '1 JAN 1956', '<b>Tanjung Pagar</b>, Singapura', at(0, '1 Januari'), D.ship(), 440, 300], [960, 520, 'KARACHI', 'Singgah, kemudian naik <b>kapal terbang</b>', at(1, 'Karachi'), plane(D), 400, 220], [1620, 600, '14 JAN 1956', 'Tiba di <b>London</b>', at(1, 'London'), hall(D, 'LONDON'), 400, 330]].forEach(([x, y, d, t, c, ic, w, up], i, A) => {
      if (i) S.svg(`<svg viewBox="0 0 1920 1080"><path d="M${A[i - 1][0]} ${A[i - 1][1]} Q ${(x + A[i - 1][0]) / 2} ${Math.min(y, A[i - 1][1]) - 90} ${x} ${y}" fill="none" stroke="${RED}" stroke-width="12" stroke-dasharray="30 22" stroke-linecap="round"/></svg>`, { anim: 'fade', x: 0, y: 0, w: 1920, at: c, sfx: false, out: o });
      S.add(ic, { anim: i === 1 ? 'slideL' : 'pop', x: x - w / 2, y: y - up - 20, w, at: i === 1 ? at(1, 'kapal terbang') : c, out: o }); S.add(`<div style="width:52px;height:52px;box-sizing:border-box;border-radius:50%;background:${RED};border:8px solid ${NAVY}"></div>`, { anim: 'pop', x: x - 26, y: y - 26, w: 52, at: c, z: 3, sfx: false, out: o }); S.add(`<div style="text-align:center">${pill(d, 58)}</div>`, { anim: 'pop', x: x - 240, y: y + 40, w: 480, at: c, sfx: false, out: o }); S.add(body(t, 50, 'center'), { anim: 'fade', x: x - 245, y: y + 145, w: 490, at: c, d: 0.15, sfx: false, out: o });
    });
    S.add(card(mkr('10 ribu orang <span class="red">menghantar!</span>', 38, NAVY, 'center'), { color: 'gold' }), { anim: 'stamp', x: 470, y: 215, w: 620, at: at(0, '10 ribu'), sfx: 'stamp', out: { at: at(1, 'Karachi'), d: 0 } });
    S.add(D.ship(), { anim: 'slideL', x: 60, y: 170, w: 860, at: 2 }); S.add(mkr('Kenapa <span class="red">kapal laut</span>?', 66), { anim: 'wipe', x: 980, y: 120, w: 880, at: 2 });
    stack2(S, [[people([tunku(D), raja(D)], 95, 6), 200, '<b>Berbincang</b> dengan wakil Raja-raja', at(2, 'berbincang')], [doc(D, 'STRATEGI', { fs: 60 }), 130, 'Menyusun <b>strategi bersama</b>', at(2, 'menyusun'), 'gold']]);
    function stack2(s, items) { K.stack(s, items, { x: 980, y: 290, w: 870, h: 230, fs: 58, gap: 30 }); }
    S.add(mkr('Masa pelayaran digunakan sebaik-baiknya', 33, NAVY, 'center'), { anim: 'fade', x: 60, y: 790, w: 860, at: at(2, 'masa'), sfx: false });
  },
  // 5 – Lancaster House
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    S.add(hall(D, 'LANCASTER HOUSE'), { anim: 'zoom', x: 80, y: 120, w: 700, at: 0, d: -0.2, out: o1 }); S.add(`<div style="text-align:center">${pill('18 JAN – 6 FEB 1956', 54)}</div>`, { anim: 'pop', x: 80, y: 690, w: 700, at: at(0, '18 Januari'), out: o1 }); S.add(tunku(D, { mood: 'talk', pose: 'present' }), { anim: 'slideU', x: 850, y: 270, w: 430, at: at(0, 'Tunku'), out: o1 }); S.illus({ x: 880, y: 230, at: at(0, 'Tunku'), out: o1 });
    S.add(card(`${mkr('Kerajaan sendiri', 58, NAVY, 'center')}${mkr('SERTA-MERTA', 70, RED, 'center')}`), { anim: 'slideR', x: 1290, y: 190, w: 570, at: at(0, 'kerajaan sendiri'), out: o1 }); S.add(card(`${mkr('Merdeka', 58, NAVY, 'center')}${mkr('TAHUN HADAPAN', 54, RED, 'center')}`, { color: 'gold' }), { anim: 'slideR', x: 1290, y: 450, w: 570, at: at(0, 'tahun hadapan'), out: o1 });
    head(S, 'Apa yang <span class="red">dirundingkan</span>?', { at: 1, d: 0, out: o2 }); vsplit(S, { at: 1, y: 210, h: 650, out: o2 });
    const side = (x, p, n, items) => { S.add(who(p, n, '', 250, 46), { anim: 'slideU', x: x + 160, y: 200, w: 540, at: items[0][1], d: -0.2, out: o2 }); items.forEach(([t, c, k], i) => S.add(card(body(t, 48, 'center'), { h: 128, color: k }), { anim: 'slideU', x, y: 600 + i * 142, w: 860, at: c, out: o2 })); };
    side(60, british(D), 'BRITISH', [['<b>Perjanjian Pertahanan</b> dengan British', at(1, 'Perjanjian')], ['<b>Ganti rugi</b> pegawai British', at(1, 'ganti rugi')]]); side(1000, tunku(D), 'TANAH MELAYU', [['<b>Menteri</b> daripada rakyat tempatan', at(1, 'menteri'), 'gold'], ['Merdeka tidak lewat <b>31 Ogos 1957</b>', at(1, 'merdeka tidak'), 'gold']]);
    S.add(calendar(D, '8', 'FEB 1956'), { anim: 'pop', x: 90, y: 130, w: 420, at: at(2, '8 Februari'), out: o3 }); S.add(doc(D, 'PERJANJIAN|KEMERDEKAAN', { seal: '8 FEB', fs: 42 }), { anim: 'zoom', x: 600, y: 130, w: 520, at: at(2, 'Perjanjian'), out: o3 }); S.add(D.check(), { anim: 'stamp', x: 1190, y: 150, w: 190, at: at(2, 'bersetuju'), sfx: 'ding', out: o3 }); S.add(mkr('British<br><span class="red">SETUJU!</span>', 90), { anim: 'pop', x: 1390, y: 140, w: 480, at: at(2, 'bersetuju'), out: o3 }); S.add(card(`${mkr('Suruhanjaya Perlembagaan', 44, RED, 'center')}<div style="height:12px"></div>${people(five(D), 118)}`), { anim: 'slideU', x: 1170, y: 470, w: 690, at: at(2, 'membentuk'), out: o3 });
    S.add(shake(D, tunku(D, { pose: 'cheer' }), british(D), 340), { anim: 'slideL', x: 90, y: 190, w: 760, at: 3 }); S.add(num('20', 360), { anim: 'stamp', x: 900, y: 160, w: 480, at: at(3, '20 halaman'), sfx: 'stamp' }); S.add(mkr('halaman<br>laporan', 88), { anim: 'wipe', x: 1400, y: 240, w: 480, at: at(3, 'halaman') }); S.add(mkr('Hasil rundingan London', 70, RED, 'center'), { anim: 'fade', x: 970, y: 690, w: 880, at: 3 });
  },
  // 6 – Melaka
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    S.add(calendar(D, '20', 'FEB 1956'), { anim: 'pop', x: 80, y: 120, w: 380, at: 0, out: o1 }); S.add(plane(D), { anim: 'slideL', x: 560, y: 110, w: 560, at: at(0, 'tiba'), out: o1 }); S.add(card(mkr('Batu Berendam, <span class="red">Melaka</span>', 42, NAVY, 'center')), { anim: 'pop', x: 1160, y: 160, w: 700, at: at(0, 'Batu'), out: o1 });
    S.add(num('100 RIBU', 190, RED, 'right'), { anim: 'stamp', x: 760, y: 320, w: 1090, at: at(0, '100 ribu'), sfx: 'stamp', out: o1 }); S.add(mkr('berhimpun di Padang Banda Hilir', 52, NAVY, 'right'), { anim: 'wipe', x: 700, y: 520, w: 1150, at: at(0, 'berhimpun'), out: o1 }); row(S, [...kids(D), D.petani({ prop: null }), razak(D), D.wanita(), india(D), cina(D), D.rakyat()], { x: 50, step: 184, y: 640, w: 165, at: at(0, '100 ribu'), gap: 0.05, out: o1 });
    S.add(tunku(D, { pose: 'cheer', mood: 'talk' }), { anim: 'slideU', x: 160, y: 130, w: 520, at: 1, out: o2 }); S.illus({ x: 90, y: 120, at: 1, out: o2 }); S.add(mkr('Tarikh merdeka:', 80), { anim: 'fade', x: 820, y: 120, w: 1000, at: 1, out: o2 }); S.add(num('31 OGOS 1957', 150), { anim: 'stamp', x: 810, y: 230, w: 1050, at: at(1, '31 Ogos'), sfx: 'stamp', out: o2 }); S.add(slab('MERDEKA!', 200), { anim: 'stamp', x: 860, y: 480, w: 940, at: at(1, 'Merdeka!'), rot: -3, sfx: 'boom', out: o2 }); S.add(mkr('bergemuruh', 64, NAVY, 'center'), { anim: 'pop', x: 860, y: 780, w: 940, at: at(1, 'bergemuruh'), out: o2 });
    S.add(slab('TAHUKAH ANDA?', 80, GOLD), { anim: 'stamp', x: 90, y: 110, w: 760, at: 2, sfx: 'stamp' }); S.add(who(D.person({ hat: 'serban', shirt: PAPER, dress: true }), 'SHEIKH ABDULLAH FAHIM', 'Ulama besar, Kepala Batas', 360, 42), { anim: 'slideU', x: 1060, y: 150, w: 740, at: at(2, 'Sheikh') }); S.illus({ x: 1070, y: 140, at: at(2, 'Sheikh') }); S.add(tunku(D, { mood: 'think' }), { anim: 'slideL', x: 110, y: 300, w: 380, at: at(2, 'Tunku') }); S.add(bubble('31 Ogos 1957?', 60), { anim: 'pop', x: 500, y: 330, w: 460, at: at(2, 'pandangan') });
  },
  // 7
  (S, { D }) => quizPair(S, D, 1, 1, [['Di manakah rundingan kemerdekaan diadakan di London?', 'Lancaster House', ['Lancaster House', "King's House", 'Padang Banda Hilir']], ['Bilakah Perjanjian Kemerdekaan Tanah Melayu ditandatangani?', '8 Februari 1956', ['5 Ogos 1957', '8 Februari 1956', '31 Ogos 1957']]]),

  // 8 – 9.2 the Reid Commission
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3);
    row(S, five(D), { x: 90, step: 350, y: 330, w: 330, at: 0, d: -0.2, out: o2 }); S.add(slab('5 ORANG ASING', 130), { anim: 'stamp', x: 380, y: 110, w: 1160, at: at(0, 'lima'), rot: -2, sfx: 'stamp', out: o2 }); S.add(D.question(RED), { anim: 'pop', x: 1610, y: 100, w: 115, at: 1, out: o2 }); S.illus({ x: 90, y: 290, at: 0, out: o2 });
    S.add(hall(D, 'LONDON'), { anim: 'zoom', x: 510, y: 170, w: 900, at: 2, out: at(2, '8 Mac', -0.02) });
    S.add(calendar(D, '8', 'MAC 1956'), { anim: 'pop', x: 80, y: 130, w: 430, at: at(2, '8 Mac'), out: o3 }); S.add(mkr('British mengumumkan', 70, NAVY, 'center'), { anim: 'fade', x: 590, y: 130, w: 1260, at: at(2, 'British'), out: o3 }); S.add(slab('SURUHANJAYA REID', 130), { anim: 'stamp', x: 600, y: 230, w: 1240, at: at(2, 'Suruhanjaya'), rot: -1, sfx: 'stamp', out: o3 }); S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:34px"><div style="width:300px">${people([raja(D), raja(D, { shirt: GOLD }), raja(D, { shirt: LN })], 95)}</div>${mkr('dengan persetujuan<br><span class="red">Raja-raja Melayu</span>', 60)}</div>`, { color: 'gold', h: 260 }), { anim: 'slideU', x: 600, y: 540, w: 1240, at: at(2, 'persetujuan'), out: o3 });
    S.add(calendar(D, 'JUN', '1956'), { anim: 'pop', x: 80, y: 130, w: 430, at: at(3, 'akhir Jun') }); S.add(mkr('mula <span class="red">bertugas</span>', 72, NAVY, 'center'), { anim: 'wipe', x: 60, y: 640, w: 480, at: at(3, 'bertugas') }); S.add(people(five(D), 215), { anim: 'slideU', x: 610, y: 170, w: 1230, at: 3 }); S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:34px"><div style="width:130px">${plas(D)}</div>${mkr('<span class="red">merangka</span> perlembagaan<br>Persekutuan yang merdeka', 64)}</div>`, { h: 280 }), { anim: 'slideU', x: 610, y: 560, w: 1230, at: at(3, 'merangka') });
  },
  // 9 – the five members
  (S, { D }, at) => {
    head(S, '5 anggota <span class="red">Suruhanjaya Reid</span>');
    [['Lord Reid', 'BRITAIN', reid(D), at(0, 'Lord Reid')], ['Sir W. Ivor Jennings', 'BRITAIN', jennings(D), at(0, 'Sir William Ivor')], ['Sir William McKell', 'AUSTRALIA', mckell(D), at(0, 'Sir William McKell')], ['Hakim B. Malik', 'INDIA', malik(D), at(1, 'B. Malik')], ['Hakim Abdul Hamid', 'PAKISTAN', hamid(D), at(1, 'Abdul Hamid')]].forEach(([n, c, p, cue], i) => S.add(`<div class="card notape ${i ? '' : 'gold'}" style="height:500px;box-sizing:border-box;padding:16px 12px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:${i ? 215 : 190}px;${i ? '' : 'margin-top:44px'}">${p}</div>${mkr(n, 36, NAVY, 'center')}<div style="text-align:center">${pill(c, 38)}</div></div>`, { anim: 'pop', x: 55 + i * 364, y: 205, w: 346, at: cue }));
    S.add(slab('PENGERUSI', 42), { anim: 'stamp', x: 70, y: 180, w: 316, at: at(0, 'pengerusi'), rot: -3, sfx: 'stamp', z: 5 }); S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:28px"><div style="width:110px">${D.book('', RED)}</div>${mkr('Pakar <span class="red">undang-undang</span> dan sistem <span class="red">Komanwel</span>', 58)}</div>`, { h: 140 }), { anim: 'slideU', x: 60, y: 735, w: 1800, at: at(1, 'pakar') }); S.illus({ x: 1690, y: 130, at: 0 });
  },
  // 10 – seven terms of reference
  (S, { D }, at) => {
    head(S, '7 terma <span class="red">rujukan</span>');
    strip(S, [[hall(D, 'PARLIMEN'), 215, 'Negara bebas dalam <b>Komanwel</b>, <b>Demokrasi Berparlimen</b>', 0], [people([D.person({ hat: 'hair', shirt: RED, dress: true, sash: GOLD }), raja(D)], 95), 200, 'Periksa kedudukan <b>Ratu England</b> dan Raja-raja', at(1, 'Ratu England')], [K.mapIcon(S, D), 150, '<b>Kerajaan pusat kuat</b>, negeri ada autonomi', at(1, 'kerajaan pusat')], [raja(D), 115, 'Lindungi <b>Raja Berperlembagaan</b>', at(1, 'Raja Berper')],
      [D.crown(), 210, 'Ketua negara: <b>Yang di-Pertuan Agong</b>', at(2, 'jawatan'), 'gold'], [idCard(D), 215, '<b>Satu bentuk</b> kewarganegaraan', at(3, 'satu bentuk')], [people(kids(D), 82), 350, '<b>Kedudukan istimewa Melayu</b> dan kepentingan sah kaum lain', at(3, 'kedudukan'), 'gold']], { cols: 4, fs: 38, y: 200, h: 675, gap: 18, nfs: 50 });
  },
  // 11 – how they worked
  (S, { D }, at) => {
    head(S, 'Bagaimana mereka <span class="red">bekerja</span>?');
    strip(S, [[letter(D), 330, 'Minta <b>cadangan penduduk</b>, bertulis atau lisan', at(0, 'cadangan')], [people([jennings(D), raja(D), onn(D)], 145), 450, '<b>Melawat negeri</b>, bertemu Raja, Menteri Besar, Penasihat British', at(1, 'melawat')], [`<div style="font-family:Marker;font-size:230px;line-height:1;color:${RED};text-align:center">118</div>`, 480, '<b>perjumpaan</b><br>Jun – Oktober 1956', at(1, '118'), 'gold']], { fs: 52, y: 215, h: 640 });
  },
  // 12
  (S, { D }) => quizPair(S, D, 2, 3, [['Siapakah pengerusi Suruhanjaya Reid?', 'Lord Reid', ['Lord Reid', 'Sir William McKell', 'Hakim Abdul Hamid']], ['Berapakah bilangan terma rujukan Suruhanjaya Reid?', 'Tujuh', ['Lima', 'Tujuh', 'Sembilan']]]),

  // 13 – 9.3 memoranda
  (S, { D }, at) => {
    const o = O(2);
    S.add(num('131', 470), { anim: 'stamp', x: 90, y: 120, w: 900, at: 0, sfx: 'stamp', out: o }); S.add(mkr('memorandum', 120), { anim: 'wipe', x: 100, y: 620, w: 900, at: at(0, 'memorandum'), out: o }); [[1050, 150, -8], [1330, 210, 6], [1580, 130, -4], [1120, 430, 7], [1420, 480, -6]].forEach(([x, y, r], i) => S.add(letter(D), { anim: 'pop', x, y, w: 280, rot: r, at: at(0, '131'), d: i * 0.1, sfx: i ? false : 'paper', out: o })); S.add(bubble('Apa yang <b class="red">rakyat</b> mahu?', 64), { anim: 'pop', x: 1080, y: 710, w: 720, at: at(0, 'Apa'), out: o });
    head(S, 'Langkah 1: <span class="red">siapa mahu apa?</span>', { at: 2, d: 0 });
    const r = (i, ic, iw, n, t, cue, c) => S.add(`<div class="card notape ${c || ''}" style="height:154px;box-sizing:border-box;padding:8px 26px;display:flex;align-items:center;gap:28px"><div style="width:170px;flex:none;display:flex;justify-content:center"><div style="width:${iw}px">${ic}</div></div><div style="width:500px;flex:none">${mkr(n, 46, RED)}</div>${body(t, 48)}</div>`, { anim: 'slideR', x: 60, y: 205 + i * 168, w: 1800, at: cue });
    r(0, raja(D), 98, 'Raja-raja Melayu', '<b>Yang di-Pertuan Agong</b> ikut kekananan, <b>5 tahun</b>', at(2, 'memorandum'), 'gold'); r(1, tunku(D), 98, 'Perikatan', '<b>Testament Amanah Politik Perikatan</b>', at(3, 'Testament')); r(2, school(D, 'SEKOLAH'), 170, 'MCA', 'Sekolah <b>Inggeris</b> dan <b>vernakular</b> diteruskan', at(3, 'MCA')); r(3, people([onn(D), cina(D)], 80, 4), 168, 'Dewan Perniagaan', 'Melayu: kewarganegaraan <b>diketatkan</b> · Cina: melalui <b>kelahiran</b>', at(4, 'Dewan'), 'gold');
  },
  // 14 – the Reid draft
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, 'Langkah 2: <span class="red">draf Reid</span>');
    S.add(plas(D, { seal: 'DRAF' }), { anim: 'zoom', x: 70, y: 220, w: 460, at: 0, d: -0.1 });
    const L = [[K.mapIcon(S, D), 120, 'Sistem <b>Persekutuan</b> diteruskan', at(0, 'Sistem')], [cradle(D), 160, 'Kewarganegaraan <b>jus soli</b>', at(0, 'jus soli'), 'gold'], [people([onn(D), D.wanita()], 72, 4), 155, '<b>Kedudukan istimewa</b> Melayu diteruskan', at(2, 'Kedudukan')], [D.crown(), 150, '<b>Raja Berperlembagaan</b>, seorang Agong', at(2, 'Raja Berper')], [hall(D, 'PARLIMEN'), 160, '<b>Dewan Negara</b> dan <b>Dewan Rakyat</b>', at(2, 'Parlimen')]];
    L.forEach(([ic, w, t, c, k], i) => S.add(`<div class="card notape ${k || ''}" style="height:122px;box-sizing:border-box;padding:4px 26px;display:flex;align-items:center;gap:28px"><div style="width:170px;flex:none;display:flex;justify-content:center"><div style="width:${i === 0 ? 74 : i === 2 ? 130 : i === 1 ? 130 : i === 3 ? 130 : 130}px">${ic}</div></div>${body(t, 52)}</div>`, { anim: 'slideR', x: 600, y: 205 + i * 134, w: 1260, at: c }));
    S.add(`<div style="height:680px;box-sizing:border-box;background:${NAVY};border:8px solid ${GOLD};border-radius:26px;padding:30px;display:flex;align-items:center;gap:50px"><div style="width:520px;background:${CREAM};border-radius:20px;padding:26px;box-sizing:border-box">${cradle(D)}</div><div>${mkr('JUS SOLI', 150, GOLD)}${mkr('= kewarganegaraan<br>ikut <span style="color:#F5C928">tempat lahir</span>', 80, CREAM)}</div></div>`, { anim: 'zoom', x: 45, y: 198, w: 1830, at: 1, z: 8, out: o2 });
  },
  // 15 – reactions
  (S, { D }, at) => {
    const o = O(2);
    head(S, 'Langkah 3: <span class="red">reaksi</span>', { out: o });
    const c = (i, p, n, t, cue, k) => S.add(`<div class="card notape ${k || ''}" style="height:316px;box-sizing:border-box;padding:16px 24px;display:flex;align-items:center;gap:26px"><div style="width:180px;flex:none">${p}</div><div>${mkr(n, 54, RED)}${body(t, 46)}</div></div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60 + (i % 2) * 910, y: 205 + Math.floor(i / 2) * 336, w: 890, at: cue, out: o });
    c(0, tunku(D, { mood: 'think' }), 'UMNO & PAS', 'Tolak <b>jus soli</b>. Mahu <b>Islam</b> agama rasmi, <b>bahasa Melayu</b> bahasa rasmi', at(0, 'reaksi')); c(1, onn(D, { mood: 'angry' }), 'Parti Negara', '<b>Dato\' Onn</b> tolak syarat kewarganegaraan yang longgar', at(1, 'Dato')); c(2, cina(D), 'Sebahagian Cina', 'Mahu bahasa <b>Mandarin</b> sebagai bahasa kebangsaan', at(1, 'Sebahagian Cina')); c(3, india(D), 'MIC', 'Mahu bahasa <b>Tamil</b> diberi perhatian', at(1, 'MIC'));
    S.add(calendar(D, '4–7', 'MEI 1957'), { anim: 'pop', x: 90, y: 140, w: 470, at: 2 }); S.add(slab('KONGRES', 170), { anim: 'stamp', x: 680, y: 130, w: 1000, at: at(2, 'kongres'), rot: -2, sfx: 'stamp' }); [[onn(D), 'PARTI NEGARA', 'Parti Negara'], [razak(D), 'PAS', 'PAS'], [D.rakyat(), 'PARTI RAKYAT', 'Parti Rakyat']].forEach(([p, n, w], i) => S.add(who(p, n, '', 260, 44), { anim: 'slideU', x: 660 + i * 400, y: 410, w: 390, at: at(2, w) })); S.add(mkr('bincang draf', 64, RED, 'center'), { anim: 'fade', x: 80, y: 690, w: 490, at: at(2, 'membincangkan') });
  },
  // 16 – amended until in force
  (S, { D }, at) => {
    const o = O(2);
    head(S, 'Langkah 4: <span class="red">draf dipinda</span>', { out: o });
    strip(S, [[plane(D), 370, '<b>9 Mei 1957</b><br>Tunku, Razak, Ong Yoke Lin, Sambanthan ke <b>London</b>', 0], [people([raja(D), raja(D, { shirt: GOLD })], 125), 260, 'Dibincang di <b>Majlis Raja-Raja</b>', at(1, 'Majlis Raja')], [hall(D, 'MPP'), 340, '<b>10–11 Julai</b><br>dibahas di Majlis Perundangan', at(1, 'dibahas')], [D.check(), 190, '<b>27 Ogos</b><br>diluluskan', at(1, 'Diluluskan')], [plas(D), 170, '<b>31 Ogos 1957</b><br>berkuat kuasa!', at(1, 'berkuat'), 'gold']], { fs: 40, y: 215, h: 640, out: o });
    head(S, 'Iktibar: <span class="red">permuafakatan</span>', { at: 2, d: 0 });
    strip(S, [[people(kids(D), 115), 490, '<b>Permuafakatan</b> membawa kestabilan', at(2, 'permuafakatan'), 'gold'], [people([tunku(D, { mood: 'think' }), cina(D, { mood: 'talk' })], 175), 400, '<b>Keterbukaan</b> menerima pandangan', at(2, 'Keterbukaan')], [D.heart(), 280, '<b>Toleransi</b>: merdeka tanpa pertumpahan darah', at(2, 'toleransi'), 'gold']], { fs: 54, y: 215, h: 640, from: 2, num: false });
  },
  // 17
  (S, { D }) => quizPair(S, D, 3, 5, [['Berapakah bilangan memorandum yang diterima Suruhanjaya Reid?', '131', ['118', '131', '152']], ['Bilakah Perlembagaan Persekutuan Tanah Melayu berkuat kuasa?', '31 Ogos 1957', ['5 Ogos 1957', '27 Ogos 1957', '31 Ogos 1957']]]),

  // 18 – 9.4 signing
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3);
    S.add(doc(D, 'PERJANJIAN|PERSEKUTUAN', { fs: 44, seal: '5/8' }), { anim: 'zoom', x: 110, y: 120, w: 580, at: 0, d: -0.2, out: o2 }); S.add(num('5', 480), { anim: 'stamp', x: 800, y: 110, w: 400, at: at(0, 'Lima'), sfx: 'stamp', out: o2 }); S.add(mkr('perkara<br>penting', 130), { anim: 'wipe', x: 1130, y: 200, w: 720, at: at(0, 'perkara'), out: o2 }); S.add(bubble('Boleh anda sebut <b class="red">semuanya</b>?', 66), { anim: 'pop', x: 850, y: 660, w: 940, at: 1, out: o2 });
    S.add(calendar(D, '5', 'OGOS 1957'), { anim: 'pop', x: 130, y: 150, w: 560, at: 2, out: o3 }); S.add(hall(D, "KING'S HOUSE"), { anim: 'zoom', x: 830, y: 130, w: 900, at: at(2, 'King'), out: o3 }); S.add(mkr('Kuala Lumpur', 72, NAVY, 'center'), { anim: 'fade', x: 830, y: 785, w: 900, at: at(2, 'Kuala'), out: o3 });
    S.add(who(people([raja(D), raja(D, { shirt: GOLD })], 215), 'RAJA-RAJA MELAYU', '', 480, 46), { anim: 'slideL', x: 60, y: 150, w: 580, at: at(3, 'Raja-raja') }); S.add(who(british(D), 'SIR DONALD MACGILLIVRAY', 'bagi pihak Queen Elizabeth II', 250, 38), { anim: 'slideR', x: 1240, y: 150, w: 620, at: at(3, 'Sir Donald') }); S.add(doc(D, 'PERJANJIAN|PERSEKUTUAN', { fs: 44, seal: '5/8' }), { anim: 'pop', x: 770, y: 130, w: 370, at: 3 }); S.add(card(mkr('Menjadi <span class="red">asas</span> Perlembagaan 1957', 64, NAVY, 'center'), { color: 'gold', h: 140 }), { anim: 'slideU', x: 330, y: 735, w: 1260, at: at(3, 'asas') }); S.illus({ x: 80, y: 130, at: 3 });
  },
  // 19 – points 1 and 2
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '1. <span class="red">Raja Berperlembagaan</span> dan Demokrasi Berparlimen', { fs: 58, out: o1 });
    S.add(who(raja(D), 'YANG DI-PERTUAN AGONG', '', 380, 48), { anim: 'slideL', x: 70, y: 220, w: 720, at: at(0, 'Yang di-Pertuan'), out: o1 }); S.add(D.crown(), { anim: 'pop', x: 900, y: 260, w: 420, at: at(0, 'raja dipilih'), out: o1 }); S.add(num('5', 250, RED, 'center'), { anim: 'stamp', x: 850, y: 560, w: 220, at: at(0, 'lima tahun'), sfx: 'stamp', out: o1 }); S.add(mkr('tahun', 100), { anim: 'wipe', x: 1070, y: 660, w: 340, at: at(0, 'lima tahun'), out: o1 }); S.add(perkara('32', '<b>Yang di-Pertuan Agong</b>', 'gold'), { anim: 'slideR', x: 1430, y: 290, w: 420, at: at(0, 'Perkara 32'), out: o1 });
    head(S, '2. <span class="red">Kewarganegaraan</span>', { at: 1, d: 0 }); S.add(idCard(D), { anim: 'pop', x: 480, y: 280, w: 660, at: 1, out: at(1, 'Perkara 14', -0.02) }); S.add(cradle(D), { anim: 'pop', x: 1290, y: 95, w: 170, at: at(1, 'lahir'), out: o2 }); S.add(mkr('lahir pada / selepas<br><span class="red">Hari Merdeka</span>', 38), { anim: 'wipe', x: 1475, y: 112, w: 390, at: at(1, 'Hari Merdeka'), out: o2 });
    [['14', at(1, 'Perkara 14'), doc(D, 'UNDANG-|UNDANG', { fs: 56 }), 130, 'Kuat kuasa <b>undang-undang</b>', at(2, 'undang')], ['15', at(1, '15 dan'), idCard(D), 240, 'Memohon <b>didaftarkan</b>', at(2, 'didaftarkan')], ['19', at(1, '19'), `<div style="display:flex;align-items:center;gap:20px"><div style="width:200px">${idCard(D, 'ASAL')}</div><div style="width:200px">${idCard(D, 'BAHARU')}</div></div>`, 420, '<b>Naturalisasi</b>: tukar kewarganegaraan', at(2, 'naturalisasi')]].forEach(([n, c, ic, w, t, c2], i) => {
      S.add(`<div class="card notape ${i === 1 ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:20px;text-align:center">${mkr('PERKARA', 48, NAVY, 'center')}${num(n, 190, RED, 'center')}</div>`, { anim: 'pop', x: 70 + i * 600, y: 225, w: 575, at: c }); S.add(`<div style="height:180px;display:flex;align-items:center;justify-content:center"><div style="width:${w}px">${ic}</div></div>`, { anim: 'pop', x: 90 + i * 600, y: 510, w: 535, at: c2, sfx: false }); S.add(body(t, 50, 'center'), { anim: 'fade', x: 95 + i * 600, y: 712, w: 525, at: c2, d: 0.1 });
    });
  },
  // 20 – points 3 to 5, and the value
  (S, { D }, at) => {
    const o = O(2);
    head(S, 'Inti pati <span class="red">3, 4 dan 5</span>', { out: o });
    [['153', people(kids(D), 110), 480, '<b>Kedudukan istimewa</b> orang Melayu dan kepentingan sah kaum lain', at(0, 'kedudukan'), at(0, 'Perkara 153')], ['3', mosque(D), 290, '<b>Islam</b> agama Persekutuan; agama lain boleh diamalkan dengan aman', at(0, 'Islam'), at(0, 'Perkara 3.')], ['152', D.book('BM', RED), 180, '<b>Bahasa Melayu</b> bahasa kebangsaan; bahasa lain boleh dipelajari', at(1, 'bahasa Melayu'), at(1, 'Perkara 152')]].forEach(([n, ic, w, t, c, c2], i) => {
      S.add(`<div class="card notape ${i === 1 ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:24px;display:flex;flex-direction:column;align-items:center;gap:20px"><div style="height:230px;display:flex;align-items:center"><div style="width:${w}px">${ic}</div></div>${body(t, 45, 'center')}</div>`, { anim: 'pop', x: 70 + i * 600, y: 215, w: 575, at: c, out: o }); S.add(slab(`PERKARA ${n}`, 66), { anim: 'stamp', x: 105 + i * 600, y: 700, w: 505, at: c2, sfx: 'stamp', out: o });
    });
    row(S, kids(D), { x: 80, step: 215, y: 200, w: 235, at: 2 }); S.add(plas(D), { anim: 'zoom', x: 1000, y: 110, w: 380, at: 2 }); S.add(D.heart(), { anim: 'pop', x: 1500, y: 180, w: 280, at: at(2, 'tolak ansur') }); S.add(mkr('Permuafakatan + tolak ansur', 54, NAVY, 'center'), { anim: 'wipe', x: 60, y: 560, w: 900, at: at(2, 'permuafakatan') }); S.add(slab('JUNJUNG KELUHURAN PERLEMBAGAAN', 84), { anim: 'stamp', x: 160, y: 690, w: 1600, at: at(2, 'junjung'), sfx: 'stamp' });
  },
  // 21
  (S, { D }) => quizPair(S, D, 4, 7, [['Perkara berapakah yang menyatakan bahasa Melayu bahasa kebangsaan?', 'Perkara 152', ['Perkara 3', 'Perkara 152', 'Perkara 153']], ['Berapa tahun tempoh seorang Yang di-Pertuan Agong dipilih?', 'Lima tahun', ['Tiga tahun', 'Lima tahun', 'Tujuh tahun']]]),

  // 22 – the answer
  (S, { D }, at) => {
    const o = O(1);
    S.add(mkr('Bagaimana ia boleh <span style="color:#F3EBDD">diterima</span>?', 90, GOLD, 'center'), { ...NOW, x: 60, y: 90, w: 1800, out: o });
    [[people(five(D), 100), '1. Dirangka', '5 orang asing', 'merangka'], [people(kids(D), 118), '2. DIDENGAR', 'suara rakyat', 'suara'], [`<div style="width:210px;margin:auto">${plas(D, { seal: 'PINDA' })}</div>`, '3. DIPINDA', 'draf perlembagaan', 'dipinda']].forEach(([ic, a, b, w], i) => { stage(S, 60 + i * 610, 230, 580, 610, { at: at(0, w), out: o }); S.add(`<div style="height:290px;display:flex;align-items:center;justify-content:center"><div>${ic}</div></div>`, { anim: 'pop', x: 75 + i * 610, y: 250, w: 550, at: at(0, w), out: o }); S.add(`${mkr(a, 70, RED, 'center')}${mkr(b, 50, NAVY, 'center')}`, { anim: 'fade', x: 80 + i * 610, y: 610, w: 540, at: at(0, w), d: 0.15, sfx: false, out: o }); });
    stage(S, 80, 130, 900, 720, { at: 1 }); row(S, kids(D), { x: 100, step: 205, y: 330, w: 240, at: 1 }); S.add(D.heart(), { anim: 'pop', x: 430, y: 150, w: 190, at: at(1, 'bertolak') }); S.add(mkr('Setiap pihak<br><span style="color:#F5C928">bertolak ansur</span>', 100, CREAM), { anim: 'wipe', x: 1050, y: 200, w: 820, at: at(1, 'bertolak') }); S.add(slab('PERMUAFAKATAN', 110), { anim: 'stamp', x: 1040, y: 530, w: 820, at: at(1, 'permuafakatan'), rot: -2, sfx: 'stamp' });
  },
  // 23 – picture recap
  (S, { D }, at) => {
    ['Usaha rundingan kemerdekaan', 'Suruhanjaya Reid', 'Langkah penggubalan', 'Perjanjian Persekutuan'].forEach((t, k) => K.recap(S, k, `9.${k + 1}`, t, k === 3));
    const st = (k, items) => strip(S, items, { fs: 50, num: false, from: k, out: k < 3 ? O(k + 1) : undefined });
    st(0, [[D.ship(), 400, 'Singapura<br><b>1 Januari 1956</b>', at(0, 'Singapura')], [hall(D, 'LANCASTER HOUSE'), 430, 'Rundingan <b>Lancaster House</b>', at(0, 'Lancaster'), 'gold'], [doc(D, 'PERJANJIAN|KEMERDEKAAN', { fs: 42, seal: '8 FEB' }), 250, '<b>8 Februari 1956</b>', at(0, 'Perjanjian')]]);
    st(1, [[people(five(D), 98), 500, '<b>5 anggota</b>', at(1, 'lima anggota')], [doc(D, 'TERMA|RUJUKAN', { fs: 60, seal: '7' }), 250, '<b>7 terma rujukan</b>', at(1, 'Tujuh'), 'gold'], [`<div style="font-family:Marker;font-size:220px;line-height:1;color:${RED};text-align:center">118</div>`, 480, '<b>118 perjumpaan</b>', at(1, '118')]]);
    st(2, [[letter(D), 360, '<b>131 memorandum</b>', at(2, '131')], [cradle(D), 330, 'Draf ada <b>jus soli</b>', at(2, 'jus soli')], [plane(D), 420, '<b>9 Mei 1957</b><br>ke London lagi', at(2, 'London')], [plas(D), 230, 'Berkuat kuasa<br><b>31 Ogos 1957</b>', at(2, 'berkuat'), 'gold']]);
    st(3, [[calendar(D, '5', 'OGOS 1957'), 330, "di <b>King's House</b>", at(3, '5 Ogos')], [`<div style="font-family:Marker;font-size:330px;line-height:1;color:${RED};text-align:center">5</div>`, 300, '<b>inti pati</b>', at(3, 'Lima inti'), 'gold'], [people([raja(D), ...kids(D).slice(1, 3)], 150), 480, 'Raja, warganegara, kedudukan istimewa, Islam, bahasa', at(3, 'raja')]]);
  },
  // 24 – the four articles
  (S, { D }, at) => {
    head(S, 'Perkara <span class="red">wajib ingat</span>');
    [['3', mosque(D), 300, 'Agama <b>Islam</b>', 'Perkara 3'], ['152', D.book('BM', RED), 210, '<b>Bahasa</b> kebangsaan', 'Perkara 152'], ['153', people([onn(D), D.wanita()], 165), 360, '<b>Kedudukan istimewa</b> Melayu', 'Perkara 153'], ['32', D.crown(), 300, '<b>Yang di-Pertuan Agong</b>', 'Perkara 32']].forEach(([n, ic, w, t, c], i) => S.add(`<div class="card notape ${i % 2 ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between">${num(n, 170, RED, 'center')}<div style="width:${w}px">${ic}</div><div style="height:120px;display:flex;align-items:center">${body(t, 48, 'center')}</div></div>`, { anim: 'pop', x: 60 + i * 455, y: 215, w: 435, at: i ? at(0, c) : 0 }));
  },
  // 25 – final quiz
  (S, { D }, at) => { quizPair(S, D, 5, 9, [['Bilakah Perjanjian Persekutuan Tanah Melayu ditandatangani?', '5 Ogos 1957', ['8 Februari 1956', '5 Ogos 1957', '31 Ogos 1957']], ['Perkara berapakah yang menjaga kedudukan istimewa orang Melayu?', 'Perkara 153', ['Perkara 3', 'Perkara 152', 'Perkara 153']]]); K.score(S, D, at); },
  // 26 – teaser
  (S, { D }, at) => {
    stage(S, 80, 130, 780, 720, { ...NOW }); S.add(plas(D), { ...NOW, x: 240, y: 180, w: 460, out: { at: at(0, 'malam'), d: 0 } }); S.add(D.check(), { anim: 'stamp', x: 560, y: 150, w: 220, at: at(0, 'siap'), z: 5, sfx: 'ding', out: { at: at(0, 'malam'), d: 0 } }); S.add(tunku(D, { pose: 'cheer' }), { anim: 'slideU', x: 250, y: 210, w: 440, at: at(0, 'detik') }); S.illus({ x: 110, y: 150, at: at(0, 'detik') });
    S.add(K.moon(), { anim: 'pop', x: 1600, y: 90, w: 190, at: at(0, 'malam') }); S.add(mkr('Malam yang ditunggu:', 52, CREAM), { anim: 'wipe', x: 920, y: 170, w: 680, at: at(0, 'malam') }); S.add(slab('MERDEKA!', 200), { anim: 'stamp', x: 920, y: 370, w: 930, at: at(0, 'kemerdekaan'), rot: -2, sfx: 'boom' }); S.add(mkr('Bab 10: Pemasyhuran Kemerdekaan', 54, GOLD, 'center'), { anim: 'pop', x: 890, y: 720, w: 1000, at: at(0, 'Bab 10') });
  },
];
export const OPT = { 0: { bg: 'navy', chrome: false, transition: 'none' }, 1: { bg: 'dots', transition: 'wipe' }, 3: { bg: 'dots' }, 5: { bg: 'dots' }, 9: { bg: 'dots' }, 11: { bg: 'dots' }, 14: { bg: 'dots' }, 16: { bg: 'dots' }, 19: { bg: 'dots' }, 22: { bg: 'navy', chrome: false, transition: 'zoom' }, 24: { bg: 'dots' }, 26: { bg: 'navy', chrome: false, transition: 'zoom' } };
