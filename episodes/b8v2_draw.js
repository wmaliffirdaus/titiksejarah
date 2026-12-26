// Bab 8 full chapter, version 2: native 16:9 drawings, one function per scene of b8v2_script.js (same order).
import * as K from './v2kit.js';
import { quizPair, strip, calendar, longTable, hall, idCard, lock, doc, chair, newspaper } from './widelib.js';
import { ballot, sailboat } from './b7lib.js';
import { plane } from './b9lib.js';
import { onn, tunku, razak, tcl, suit, india, cina, british, raja, kids } from './v2cast.js';
const { NAVY, GOLD, RED, PAPER, CREAM, GREY, WOOD, NOW, BORNEO, MALAYA, head, mkr, pill, body, card, bubble, num, slab, row, who, line, vsplit, one, stage, O, people } = K;
const bangle = () => `<svg viewBox="0 0 260 200"><ellipse cx="130" cy="104" rx="112" ry="78" fill="none" stroke="${NAVY}" stroke-width="42"/><ellipse cx="130" cy="104" rx="112" ry="78" fill="none" stroke="${GOLD}" stroke-width="30"/><ellipse cx="130" cy="104" rx="112" ry="78" fill="none" stroke="${CREAM}" stroke-width="6" stroke-dasharray="14 26"/></svg>`;
// seats as dots: groups [count, colour]; cols per row
const seats = (groups, cols, size, gap = 10) => `<div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:${gap}px;justify-content:center">${groups.flatMap(([n, c]) => Array.from({ length: n }, () => `<div style="width:${size}px;height:${size}px;box-sizing:border-box;border-radius:50%;background:${c};border:4px solid ${NAVY}"></div>`)).join('')}</div>`;
const legend = (c, t, fs = 42) => `<div style="display:flex;align-items:center;gap:18px"><div style="width:44px;height:44px;flex:none;box-sizing:border-box;border-radius:50%;background:${c};border:4px solid ${NAVY}"></div>${body(t, fs)}</div>`;
const bar = (label, pct, color, txt) => `<div style="display:flex;align-items:center;gap:20px;white-space:nowrap"><div style="width:250px">${mkr(label, 42)}</div><div style="width:${Math.max(14, pct * 11)}px;height:74px;box-sizing:border-box;background:${color};border:6px solid ${NAVY};border-radius:10px"></div>${mkr(txt, 52, RED)}</div>`;
const queue = (S, D, o) => row(S, [D.rakyat(), D.wanita(), cina(D), india(D), D.petani({ prop: null }), tcl(D)], o);

export const DRAW = [
  // 0 – hook: the gold bracelet
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3), o4 = O(4);
    stage(S, 80, 110, 760, 750, { ...NOW, out: o2 }); S.add(D.wanita({ pose: 'present' }), { ...NOW, x: 160, y: 150, w: 520, out: o2 }); S.add(bangle(), { ...NOW, x: 570, y: 430, w: 260, out: o2 }); S.illus({ ...NOW, x: 110, y: 130, out: o2 });
    S.add(mkr('Gelang emas', 150, GOLD), { ...NOW, x: 910, y: 110, w: 960, out: o1 }); S.add(mkr('untuk ke…', 92, CREAM), { ...NOW, x: 910, y: 290, w: 900, out: o1 });
    S.add(slab('LONDON', 190), { anim: 'stamp', x: 910, y: 420, w: 900, at: at(0, 'London'), rot: -2, sfx: 'stamp', out: o1 }); S.add(plane(D), { anim: 'slideL', x: 1150, y: 670, w: 420, at: at(0, 'rombongan'), out: o1 });
    S.add(mkr('Kenapa?', 180, GOLD), { anim: 'pop', x: 910, y: 120, w: 900, at: 1, out: o2 }); S.add(slab('PILIHAN RAYA', 140), { anim: 'stamp', x: 900, y: 370, w: 950, at: at(1, 'pilihan raya'), rot: -2, sfx: 'stamp', out: o2 }); S.add(ballot(D), { anim: 'pop', x: 1210, y: 590, w: 290, at: at(1, 'pilihan raya'), d: 0.2, out: o2 });
    S.add(mkr('Bagaimana', 100, CREAM, 'center'), { anim: 'wipe', x: 100, y: 110, w: 1720, at: 2, out: o3 }); S.add(num('1 UNDI', 260, GOLD, 'center'), { anim: 'stamp', x: 300, y: 230, w: 1320, at: at(2, 'satu undi'), sfx: 'stamp', out: o3 });
    S.add(mkr('mengubah cara negara <span style="color:#F5C928">diperintah?</span>', 92, CREAM, 'center'), { anim: 'wipe', x: 60, y: 530, w: 1800, at: at(2, 'mengubah'), out: o3 }); S.add(ballot(D), { anim: 'pop', x: 820, y: 650, w: 250, at: at(2, 'diperintah'), out: o3 });
    S.add(D.burst(), { anim: 'fade', x: 360, y: -100, w: 1200, at: 3, sfx: false, cls: 'burst', out: o4 }); S.add(mkr('TITIK <span style="color:#F5C928">SEJARAH</span>', 200, CREAM, 'center'), { anim: 'pop', x: 100, y: 290, w: 1720, at: 3, out: at(3, 'Pilihan', -0.03) }); S.add(slab('PILIHAN RAYA', 210), { anim: 'stamp', x: 230, y: 270, w: 1460, at: at(3, 'Pilihan'), rot: -2, sfx: 'stamp', out: o4 }); S.add(mkr('Bab 8 · Sejarah Tingkatan 4', 70, GOLD, 'center'), { anim: 'fade', x: 100, y: 680, w: 1720, at: at(3, 'Bab 8'), out: o4 });
    K.tenIntro(S, 4, at);
  },
  // 1 – polling day, then the road 1951-1956
  (S, { D }, at) => {
    const o = O(1);
    S.add(calendar(D, '27', 'JULAI 1955'), { ...NOW, x: 90, y: 130, w: 480, out: o }); S.add(mkr('Kali <span class="red">pertama</span> mengundi<br>di peringkat Persekutuan', 74), { anim: 'wipe', x: 650, y: 140, w: 1200, at: at(0, 'buat kali'), out: o });
    queue(S, D, { x: 640, step: 160, y: 440, w: 230, at: at(0, 'Rakyat'), out: o }); S.add(ballot(D), { anim: 'pop', x: 1630, y: 520, w: 230, at: at(0, 'mengundi'), out: o }); S.add(`<div style="height:12px;background:${NAVY};border-radius:6px"></div>`, { ...NOW, x: 620, y: 735, w: 1250, out: o });
    head(S, 'Pilihan raya <span class="red">1951–1956</span>', { at: 1, d: 0 });
    // the road starts with line 1
    K.trail(S, D, [
      [210, 560, '1951', 'Majlis Perbandaran <b>George Town</b>', at(1, '1951'), ballot(D), 210, 240],
      [590, 630, '1952', 'Majlis Perbandaran <b>Kuala Lumpur</b>', at(1, '1952'), people([D.rakyat(), cina(D)], 125), 250, 210],
      [960, 530, '1954', 'Pilihan raya <b>negeri</b>', at(1, '1954'), K.flag(D, RED, 'NEGERI'), 230, 255],
      [1330, 610, '1955', 'Majlis Perundangan <b>Persekutuan</b>', at(2, '1955'), hall(D, 'MPP'), 290, 265],
      [1700, 530, '1956', 'Majlis Perbandaran <b>Kuching</b>', at(2, '1956'), D.star(), 200, 240],
    ], { tw: 350, fs: 42, pfs: 54, from: 1 });
  },
  // 2 – 8.1 not in Kuala Lumpur; the legal basis
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3), m = S.map({ bounds: MALAYA, w: 700 }, { x: 80, y: 100, w: 690, at: 'start', d: -0.1, dur: 1.2, out: o2 });
    S.pin(m, 101.7, 3.14, '', { at: at(0, 'Kuala Lumpur'), size: 1.5, color: GOLD, out: o2 }); S.add(D.cross(), { anim: 'stamp', x: m(101.7, 3.14)[0] - 75, y: m(101.7, 3.14)[1] - 120, w: 150, at: at(0, 'Kuala Lumpur'), d: 0.4, z: 5, out: o2 });
    S.add(mkr('Pilihan raya <span class="red">pertama</span>', 90), { anim: 'wipe', x: 860, y: 130, w: 1000, at: 0, out: o2 }); S.add(slab('BUKAN di KL!', 130), { anim: 'stamp', x: 870, y: 290, w: 960, at: at(0, 'bukan'), rot: -2, sfx: 'stamp', out: o2 });
    S.add(mkr('Jadi di mana?', 110), { anim: 'pop', x: 870, y: 540, w: 800, at: 1, out: o2 }); S.add(D.question(RED), { anim: 'pop', x: 1630, y: 520, w: 190, at: 1, d: 0.2, sfx: false, out: o2 }); S.add(bubble('Jom teka!', 64), { anim: 'pop', x: 880, y: 710, w: 440, at: at(1, 'Jom'), out: o2 });
    S.add(mkr('Asas <span class="red">berkerajaan sendiri</span>', 90, NAVY, 'center'), { anim: 'wipe', x: 100, y: 104, w: 1720, at: 2, out: o3 }); S.add(ballot(D), { anim: 'pop', x: 180, y: 270, w: 520, at: at(2, 'asas'), out: o3 }); S.arrow(740, 520, 940, 520, { at: at(2, 'selaras'), color: RED, out: o3 });
    S.add(doc(D, 'PERJANJIAN|PERSEKUTUAN', { seal: '1948', fs: 44 }), { anim: 'slideR', x: 980, y: 230, w: 470, at: at(2, 'Perjanjian'), out: o3 }); S.add(num('1948', 150), { anim: 'pop', x: 1480, y: 430, w: 380, at: at(2, '1948'), out: o3 });
    S.add(num('1950', 200), { anim: 'pop', x: 110, y: 110, w: 640, at: 3 }); S.add(doc(D, 'ORDINAN|PILIHAN RAYA', { seal: '1950', fs: 42 }), { anim: 'slideL', x: 130, y: 330, w: 420, at: at(3, 'Ordinan') }); S.arrow(590, 600, 800, 600, { at: at(3, 'memberi'), color: RED });
    S.add(hall(D, 'MAJLIS TEMPATAN'), { anim: 'pop', x: 830, y: 290, w: 640, at: at(3, 'majlis') }); S.add(D.key ? D.key() : lock(D), { anim: 'pop', x: 1530, y: 330, w: 210, at: at(3, 'kuasa') }); S.add(card(mkr('Ada <span class="red">kuasa</span> mengadakan pilihan raya', 56, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 640, y: 780, w: 1220, at: at(3, 'mengadakan') });
  },
  // 3 – George Town 1951
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), m = S.map({ bounds: MALAYA, w: 700 }, { x: 80, y: 100, w: 690, at: 'start', d: -0.1, dur: 1.2, out: o1 });
    S.pin(m, 100.34, 5.42, 'George Town', { at: at(0, 'George'), size: 1.8, fs: 54, sfx: 'ding', out: o1 });
    S.add(num('1951', 250), { anim: 'pop', x: 860, y: 100, w: 900, at: at(0, '1951'), out: o1 }); S.add(mkr('Pilihan Raya Majlis Perbandaran', 56), { anim: 'wipe', x: 865, y: 370, w: 1000, at: at(0, 'Majlis'), out: o1 });
    S.add(card(`${mkr('Pilih <span class="red">9 ahli</span>', 80, NAVY, 'center')}<div style="height:16px"></div>${people(Array.from({ length: 9 }, (_, i) => [D.rakyat(), cina(D), india(D)][i % 3]), 100)}<div style="height:8px"></div>${body('Pesuruhjaya Perbandaran', 46, 'center')}`), { anim: 'slideU', x: 860, y: 470, w: 990, at: at(0, '9 ahli'), out: o1 });
    vsplit(S, { at: 1, y: 110, h: 750, out: o2 }); S.add(mkr('SEBELUM ITU', 74, NAVY, 'center'), { anim: 'fade', x: 60, y: 110, w: 860, at: 1, out: o2 }); S.add(who(british(D, { pose: 'point' }), 'GABENOR', '', 330, 50), { anim: 'slideL', x: 80, y: 210, w: 430, at: at(1, 'Gabenor'), out: o2 }); S.add(slab('DILANTIK', 78, GOLD), { anim: 'stamp', x: 500, y: 420, w: 420, at: at(1, 'dilantik'), sfx: 'stamp', out: o2 }); S.illus({ x: 90, y: 820, at: at(1, 'Gabenor'), out: o2 });
    S.add(mkr('1951', 74, RED, 'center'), { anim: 'fade', x: 1000, y: 110, w: 860, at: at(1, 'Kini'), out: o2 }); S.add(num('14 514', 200, RED, 'center'), { anim: 'pop', x: 1000, y: 210, w: 860, at: at(1, '14 514'), sfx: 'ding', out: o2 }); S.add(mkr('pengundi mendaftar', 66, NAVY, 'center'), { anim: 'wipe', x: 1000, y: 430, w: 860, at: at(1, 'mendaftar'), out: o2 }); row(S, kids(D), { x: 1020, step: 205, y: 530, w: 235, at: at(1, 'mendaftar'), out: o2 });
    head(S, 'Keputusan <span class="red">George Town</span>', { at: 2, d: 0 });
    [['Parti Radikal', 5, 'gold'], ['Parti Buruh', 2, ''], ['UMNO', 1, ''], ['Bebas', 1, '']].forEach(([n, k, c], i) => S.add(`<div class="card notape ${c}" style="height:142px;padding:10px 30px;display:flex;align-items:center;gap:30px"><div style="width:560px">${mkr(n, i ? 60 : 76)}</div><div style="display:flex;gap:18px;flex:1">${`<div style="width:78px">${chair(D, i ? NAVY : RED)}</div>`.repeat(k)}</div>${mkr(k, 96, RED)}</div>`, { anim: 'slideR', x: 100, y: 215 + i * 162, w: 1720, at: i ? 2.6 : at(2, 'Parti'), d: i * 0.18 }));
  },
  // 4 – Kuala Lumpur 1952, the states 1954
  (S, { D }, at) => {
    const o = O(1);
    head(S, 'Kuala Lumpur, <span class="red">Februari 1952</span>', { out: o }); S.add(calendar(D, 'FEB', '1952'), { anim: 'pop', x: 400, y: 260, w: 440, at: 0, out: at(0, 'UMNO', -0.02) }); S.add(ballot(D), { anim: 'pop', x: 1030, y: 270, w: 460, at: at(0, 'Pilihan'), out: at(0, 'UMNO', -0.02) });
    S.add(who(D.rakyat(), 'UMNO KUALA LUMPUR', '', 280, 44), { anim: 'slideL', x: 80, y: 220, w: 560, at: at(0, 'UMNO'), out: o }); S.add(who(cina(D), 'MCA SELANGOR', '', 280, 44), { anim: 'slideR', x: 1280, y: 220, w: 560, at: at(0, 'MCA'), out: o }); S.add(num('+', 200, RED, 'center'), { anim: 'pop', x: 830, y: 210, w: 260, at: at(0, 'bekerjasama'), out: o });
    S.add(slab('KERJASAMA', 84, GOLD), { anim: 'stamp', x: 660, y: 440, w: 600, at: at(0, 'bekerjasama'), rot: -1, sfx: 'stamp', out: o });
    S.add(card(`<div style="display:flex;align-items:center;justify-content:space-between">${mkr('9 daripada 12', 80, RED)}<div style="display:flex;gap:10px">${Array.from({ length: 12 }, (_, i) => `<div style="width:66px">${chair(D, i < 9 ? RED : GREY)}</div>`).join('')}</div></div>`, { h: 170 }), { anim: 'slideU', x: 90, y: 700, w: 1740, at: at(0, '9 daripada'), sfx: 'ding', out: o });
    head(S, 'Pilihan raya <span class="red">negeri 1954</span>', { at: 1, d: 0 }); S.add(ballot(D), { anim: 'pop', x: 180, y: 250, w: 520, at: 1, out: at(1, '226', -0.03) });
    S.add(num('226', 330), { anim: 'stamp', x: 110, y: 220, w: 760, at: at(1, '226'), sfx: 'stamp' }); S.add(mkr('daripada <span class="red">268</span> kerusi', 80), { anim: 'wipe', x: 120, y: 590, w: 800, at: at(1, 'daripada') });
    S.add(card(seats([[226, RED], [42, PAPER]], 20, 34, 7)), { anim: 'zoom', x: 960, y: 215, w: 890, at: at(1, 'Perikatan') });
    S.add(card(mkr('Rakyat menerima <span class="red">kerjasama kaum</span>', 60, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 110, y: 720, w: 800, at: at(1, 'Rakyat') });
  },
  // 5 – Sarawak and Sabah
  (S, { D }, at) => {
    const m = S.map({ bounds: BORNEO, w: 1000 }, { x: 60, y: 210, w: 930, at: 'start', d: -0.1, dur: 1.2 });
    head(S, 'Bagaimana dengan <span class="red">Sarawak dan Sabah</span>?');
    S.pin(m, 110.35, 1.55, 'Kuching', { at: at(0, 'Kuching'), size: 1.6, fs: 52 }); S.pin(m, 116.4, 5.6, 'Sabah', { at: at(0, 'Sabah'), size: 1.6, fs: 52, color: GOLD });
    const c = (y, yr, t, b, cue, color) => S.add(card(`<div style="display:flex;align-items:center;gap:30px"><div style="width:300px;flex:none">${mkr(yr, 104, RED)}</div><div>${mkr(t, 56)}${body(b, 44)}</div></div>`, { h: 200, color }), { anim: 'slideR', x: 1030, y, w: 830, at: cue });
    c(210, '1956', 'Kuching', 'dibahagi kepada <b>9 kawasan</b>', at(0, '1956')); c(434, '1962', '16 Disember', '<b>118 kawasan</b> di Sabah', at(0, '16 Disember'));
    S.add(card(`<div style="display:flex;align-items:center;gap:26px"><div style="width:130px;flex:none">${ballot(D)}</div>${mkr('Pengalaman <span class="red">demokrasi</span>', 58)}</div>`, { h: 190, color: 'gold' }), { anim: 'stamp', x: 1030, y: 660, w: 830, at: at(1, 'pengalaman'), sfx: 'stamp' });
  },
  // 6
  (S, { D }) => quizPair(S, D, 1, 1, [['Di manakah pilihan raya pertama negara kita?', 'George Town', ['Kuala Lumpur', 'George Town', 'Kuching']], ['Siapakah yang bekerjasama dalam pilihan raya Kuala Lumpur 1952?', 'UMNO dan MCA', ['UMNO dan MCA', 'IMP dan PAS', 'MIC dan IMP']]]),

  // 7 – 8.2 three fifths; form A or B
  (S, { D }, at) => {
    const o = O(1);
    S.add(who(tunku(D, { pose: 'present' }), 'TUNKU ABDUL RAHMAN', '', 370, 48), { anim: 'slideL', x: 80, y: 180, w: 620, at: 0, d: -0.2, out: o }); S.illus({ x: 100, y: 160, at: 0, out: o });
    S.add(num('3/5', 300), { anim: 'stamp', x: 780, y: 120, w: 560, at: at(0, 'tiga perlima'), sfx: 'stamp', out: o }); S.add(mkr('ahli MPP mesti<br><span class="red">dipilih rakyat</span>', 58), { anim: 'wipe', x: 1330, y: 200, w: 550, at: at(0, 'dipilih'), out: o });
    row(S, [D.rakyat(), cina(D), india(D), british(D), british(D)], { x: 790, step: 210, y: 520, w: 240, at: at(0, 'anggota'), out: o }); [0, 1, 2].forEach((i) => S.add(D.check(), { anim: 'stamp', x: 850 + i * 210, y: 440, w: 100, at: at(0, 'dipilih'), d: i * 0.12, sfx: i ? false : 'ding', out: o }));
    head(S, 'Dua cadangan: <span class="red">A atau B</span>?', { at: 1, d: 0 }); S.add(ballot(D), { anim: 'pop', x: 680, y: 260, w: 560, at: 1, out: at(1, 'Bentuk A', -0.02) });
    const f = (i, n, k, t, cue, c) => S.add(`<div class="card notape ${c}" style="height:520px;box-sizing:border-box;padding:20px 30px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">${mkr(n, 80, NAVY, 'center')}<div style="font-family:Marker;font-size:220px;line-height:1;color:${RED}">${k}</div>${mkr('ahli dipilih rakyat', 56, NAVY, 'center')}${body(t, 44, 'center')}</div>`, { anim: i ? 'slideR' : 'slideL', x: 90 + i * 890, y: 215, w: 850, at: cue });
    f(0, 'Bentuk A', 60, 'pilihan raya selewat-lewatnya <b>November 1954</b>', at(1, 'Bentuk A'), 'gold'); f(1, 'Bentuk B', 44, 'tiada tarikh ditetapkan', at(1, 'Bentuk B'), '');
    S.add(D.check(), { anim: 'stamp', x: 720, y: 220, w: 200, at: at(1, 'Tunku memilih'), sfx: 'ding' }); S.add(card(mkr('Tunku dan Perikatan memilih <span class="red">Bentuk A</span>', 60, NAVY, 'center')), { anim: 'slideU', x: 260, y: 755, w: 1400, at: at(1, 'Tunku memilih') });
  },
  // 8 – to London
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    S.add(calendar(D, '21', 'APRIL 1954'), { anim: 'pop', x: 90, y: 110, w: 330, at: 0, out: o1 }); S.add(plane(D), { anim: 'slideL', x: 520, y: 120, w: 520, at: at(0, 'Tunku'), out: o1 }); S.add(num('LONDON', 150), { anim: 'pop', x: 1140, y: 130, w: 700, at: at(0, 'London'), out: o1 });
    [[tunku(D), 'Tunku'], [tcl(D), 'Tan Cheng Lock'], [suit(D), 'T.H. Tan'], [razak(D), "Dato' Abdul Razak"]].forEach(([p, n], i) => S.add(who(p, n, '', 190, 34), { anim: 'slideU', x: 60 + i * 260, y: 480, w: 250, at: at(0, 'London'), d: 0.1 + i * 0.12, sfx: false, out: o1 }));
    S.add(D.wanita({ pose: 'present' }), { anim: 'slideR', x: 1130, y: 330, w: 370, at: at(0, 'Siti'), out: o1 }); S.add(bangle(), { anim: 'pop', x: 1420, y: 470, w: 220, at: at(0, 'gelang'), sfx: 'ding', out: o1 }); S.add(card(`${mkr('Siti Rahmah Kassim', 35, RED, 'center')}${body('derma gelang emas', 44, 'center')}`), { anim: 'pop', x: 1360, y: 700, w: 500, at: at(0, 'Siti'), out: o1 }); S.illus({ x: 1130, y: 830, at: at(0, 'Siti'), out: o1 });
    head(S, 'Rundingan di <span class="red">London</span>', { at: 1, d: 0, out: o2 }); S.add(who(british(D), 'OLIVER LYTTELTON', 'Setiausaha Tanah Jajahan', 290, 40), { anim: 'slideR', x: 1300, y: 200, w: 540, at: at(1, 'Oliver'), out: o2 }); S.add(who(tunku(D), 'TUNKU ABDUL RAHMAN', '', 290, 36), { anim: 'slideL', x: 80, y: 200, w: 540, at: 1, out: o2 });
    S.add(num('3/5', 230, RED, 'center'), { anim: 'pop', x: 690, y: 250, w: 540, at: 1, d: 0.3, out: o2 }); S.add(D.cross(), { anim: 'stamp', x: 800, y: 230, w: 300, at: at(1, 'gagal'), sfx: 'stamp', out: o2 }); S.add(slab('BELUM BERJAYA', 70), { anim: 'stamp', x: 660, y: 580, w: 600, at: at(1, 'gagal'), d: 0.15, sfx: false, out: o2 });
    S.add(mkr('Akhirnya, dipersetujui…', 84), { anim: 'wipe', x: 110, y: 120, w: 1300, at: 2 }); S.add(num('52', 480), { anim: 'stamp', x: 110, y: 250, w: 640, at: at(2, '52'), sfx: 'stamp' }); S.add(mkr('ahli dipilih<br>melalui <span class="red">pilihan raya</span>', 96), { anim: 'wipe', x: 800, y: 300, w: 1060, at: at(2, 'dipilih') }); S.add(ballot(D), { anim: 'pop', x: 830, y: 560, w: 320, at: at(2, 'pilihan raya') }); S.add(slab('1955', 170, GOLD), { anim: 'stamp', x: 1240, y: 590, w: 580, at: at(2, '1955'), sfx: 'stamp' });
  },
  // 9 – eight steps
  (S, { D }, at) => {
    head(S, '8 langkah <span class="red">Pilihan Raya 1955</span>');
    strip(S, [[D.map({ bounds: MALAYA, w: 300, land: S.land }).svg, 130, '<b>52 kawasan</b><br>26 April 1954', at(0, '52 kawasan')], [doc(D, 'RANG|UNDANG-|UNDANG', { fs: 48, rows: 2 }), 130, '<b>Undang-undang</b><br>Ogos 1954', at(0, 'dan pendaftaran', -0.06)], [idCard(D, 'PENGUNDI'), 220, '<b>Daftar pengundi</b><br>18 Oktober 1954', at(0, 'pendaftaran')], [people([tunku(D), cina(D)], 105), 215, '<b>Penamaan calon</b><br>15 Jun 1955', at(1, 'Penamaan')],
      [K.speaker(D), 180, '<b>Kempen</b><br>45 hari', at(1, 'kempen')], [ballot(D), 175, '<b>MENGUNDI</b><br>27 Julai 1955', at(1, 'hari mengundi'), 'gold'], [K.lorry(D), 230, '<b>Kira undi</b> di pusat pengiraan', at(2, 'peti undi')], [newspaper(D, 'KEPUTUSAN'), 140, '<b>Keputusan</b> diumumkan', at(2, 'keputusan')]], { cols: 4, fs: 40, y: 200, h: 670, gap: 20, nfs: 56 });
  },
  // 10 – who may vote; the result
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    vsplit(S, { y: 110, h: 750, out: o1 }); S.add(mkr('Syarat <span class="red">PENGUNDI</span>', 76), { anim: 'wipe', x: 90, y: 104, w: 850, at: 0, d: -0.2, out: o1 }); S.add(mkr('Syarat <span class="red">CALON</span>', 76), { anim: 'wipe', x: 1000, y: 104, w: 850, at: at(0, 'Calon'), out: o1 });
    const L = (x, items) => items.forEach(([ic, w, t, cue, c, d = 0], i) => S.add(line(ic, w, t, 50, { h: 190, color: c }), { anim: 'slideR', x, y: 220 + i * 212, w: 850, at: cue, d, out: o1 }));
    L(80, [[idCard(D), 190, '<b>Warganegara</b> Persekutuan', at(0, 'warganegara')], [`<div style="font-family:Marker;font-size:110px;line-height:1;color:${RED};text-align:center">21</div>`, 190, '<b>21 tahun</b> ke atas', at(0, 'berumur'), 'gold'], [calendar(D, '6', 'BULAN'), 150, 'Tinggal <b>6 bulan</b> terdahulu', at(0, 'berumur'), '', 0.9]]);
    L(990, [[D.person({ hat: 'songkok', shirt: PAPER, samping: GOLD }), 110, 'Warganegara, <b>21 tahun</b> ke atas', at(0, 'Calon')], [calendar(D, '12', 'BULAN'), 150, 'Tinggal <b>12 bulan</b>', at(0, 'mesti')], [bubble('A B C', 50), 210, 'Tahu <b>bahasa Inggeris</b> dan <b>bahasa Melayu</b>', at(0, 'bahasa Inggeris'), 'gold']]);
    S.add(mkr('Keputusannya?', 100), { anim: 'pop', x: 110, y: 104, w: 1000, at: 1, out: o2 }); S.add(num('51', 420), { anim: 'stamp', x: 110, y: 230, w: 560, at: at(1, '51'), sfx: 'stamp', out: o2 }); S.add(mkr('daripada <span class="red">52</span> kerusi', 58), { anim: 'wipe', x: 120, y: 680, w: 660, at: at(1, 'daripada'), out: o2 }); S.add(mkr('PERIKATAN', 76, RED), { anim: 'fade', x: 120, y: 770, w: 700, at: at(1, 'Perikatan'), out: o2 });
    S.add(card(`${seats([[51, RED], [1, GOLD]], 13, 66, 8)}<div style="height:26px"></div><div style="display:flex;justify-content:center;gap:60px">${legend(RED, '<b>Perikatan</b>: 51', 50)}${legend(GOLD, '<b>PAS</b>: 1', 50)}</div>`, { h: 520 }), { anim: 'zoom', x: 800, y: 230, w: 1050, at: at(1, 'menang'), out: o2 }); S.add(sailboat(D), { anim: 'pop', x: 1440, y: 92, w: 170, at: at(1, 'Perikatan'), sfx: false, out: o2 });
    head(S, 'Siapa <span class="red">pengundinya</span>?', { at: 2, d: 0 }); S.add(num('1.28 juta', 150), { anim: 'pop', x: 110, y: 200, w: 900, at: at(2, '1.28') }); S.add(mkr('pengundi', 80), { anim: 'fade', x: 900, y: 250, w: 600, at: at(2, 'pengundi'), sfx: false });
    [['Melayu', 84.2, RED, '84.2%'], ['Cina', 11.2, GOLD, '11.2%'], ['India', 3.9, '#3F5DA8', '3.9%'], ['Lain-lain', 0.7, GREY, '0.7%']].forEach(([a, b, c, t], i) => S.add(bar(a, b, c, t), { anim: 'slideL', x: 110, y: 390 + i * 96, w: 1500, at: at(2, 'pengundi'), d: 0.2 + i * 0.2, sfx: i % 2 ? false : 'swish' }));
    S.add(card(`${mkr('79.6%', 100, RED, 'center')}${mkr('undi untuk Perikatan', 44, NAVY, 'center')}`, { color: 'gold' }), { anim: 'stamp', x: 1240, y: 560, w: 600, at: at(2, '79.6'), sfx: 'stamp' });
  },
  // 11
  (S, { D }) => quizPair(S, D, 2, 3, [['Bilakah hari mengundi PRU pertama?', '27 Julai 1955', ['15 Jun 1955', '27 Julai 1955', '31 Ogos 1955']], ['Berapa kerusi dimenangi Perikatan pada 1955?', '51 kerusi', ['52 kerusi', '44 kerusi', '51 kerusi']]]),

  // 12 – 8.3 appointed or elected; the first Chief Minister
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3);
    vsplit(S, { y: 110, h: 750, out: o2 }); S.add(mkr('DAHULU', 90, NAVY, 'center'), { anim: 'fade', x: 60, y: 110, w: 860, at: 0, d: -0.2, out: o2 }); S.add(british(D, { pose: 'point' }), { anim: 'slideL', x: 130, y: 240, w: 400, at: 0, out: o2 }); S.add(slab('DILANTIK', 90, GOLD), { anim: 'stamp', x: 460, y: 560, w: 450, at: at(0, 'dilantik'), rot: -2, sfx: 'stamp', out: o2 });
    S.add(mkr('KINI', 90, RED, 'center'), { anim: 'fade', x: 1000, y: 110, w: 860, at: at(0, 'Kini'), out: o2 }); S.add(num('52', 260, RED, 'center'), { anim: 'pop', x: 1000, y: 210, w: 430, at: at(0, '52'), out: o2 }); S.add(ballot(D), { anim: 'pop', x: 1480, y: 230, w: 300, at: at(0, 'dipilih'), out: o2 }); row(S, kids(D), { x: 1020, step: 205, y: 540, w: 230, at: at(0, 'dipilih rakyat'), out: o2 }); S.illus({ x: 130, y: 820, at: 0, out: o2 });
    S.add(slab('MPP 1955', 76), { anim: 'stamp', x: 740, y: 100, w: 440, at: at(1, 'Majlis'), rot: -2, sfx: 'stamp', z: 6, out: o2 });
    S.add(sailboat(D), { anim: 'zoom', x: 130, y: 200, w: 620, at: 2, out: at(2, 'Tunku', -0.02) });
    S.add(who(tunku(D, { pose: 'cheer' }), 'TUNKU ABDUL RAHMAN', '', 400, 52), { anim: 'slideU', x: 90, y: 160, w: 680, at: at(2, 'Tunku'), out: o3 }); S.add(mkr('Perikatan membentuk<br><span class="red">Kerajaan Persekutuan</span>', 74), { anim: 'wipe', x: 850, y: 150, w: 1000, at: at(2, 'Perikatan'), out: o3 }); S.add(slab('KETUA MENTERI', 120), { anim: 'stamp', x: 850, y: 380, w: 980, at: at(2, 'Ketua Menteri'), rot: -2, sfx: 'stamp', out: o3 }); S.add(mkr('yang pertama!', 84, NAVY, 'center'), { anim: 'pop', x: 850, y: 630, w: 980, at: at(2, 'pertama'), out: o3 }); S.illus({ x: 110, y: 140, at: at(2, 'Tunku'), out: o3 });
    S.add(hall(D, 'MPP'), { anim: 'zoom', x: 110, y: 170, w: 800, at: 3 }); S.add(mkr('Peranan MPP:', 72), { anim: 'fade', x: 990, y: 150, w: 850, at: at(3, 'berperanan') }); S.add(doc(D, 'UNDANG-|UNDANG', { fs: 56 }), { anim: 'slideR', x: 1000, y: 250, w: 380, at: at(3, 'menggubal') }); S.add(mkr('menggubal<br><span class="red">undang-undang</span><br>Persekutuan', 50), { anim: 'wipe', x: 1400, y: 360, w: 460, at: at(3, 'menggubal') });
    S.add(mkr('Majlis Perundangan Persekutuan', 41, NAVY, 'center'), { anim: 'fade', x: 60, y: 790, w: 900, at: 3, d: 0.3, sfx: false });
  },
  // 13 – compare the two councils, seat by seat
  (S, { D }, at) => {
    vsplit(S, { y: 110, h: 760 });
    const side = (x, yr, n, g, leg, cue, c) => { S.add(`<div style="display:flex;align-items:baseline;justify-content:space-between">${mkr(`MPP ${yr}`, 80, c)}${mkr(`${n} ahli`, 64)}</div>`, { anim: 'wipe', x, y: 104, w: 840, at: cue }); S.add(card(seats(g, 15, 40, 9)), { anim: 'zoom', x, y: 210, w: 840, at: cue, d: 0.2 }); return leg; };
    side(70, '1948', 77, [[52, PAPER], [11, GREY], [9, '#3F5DA8'], [3, NAVY], [2, WOOD]], 0, 0, NAVY); side(1000, '1955', 100, [[52, GOLD], [35, PAPER], [11, '#3F5DA8'], [2, WOOD]], 0, at(1, 'MPP'), RED);
    S.add(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 20px">${legend(PAPER, 'Tidak rasmi: 52', 36)}${legend(GREY, 'Rasmi: 11', 36)}${legend('#3F5DA8', 'Residen: 9', 36)}${legend(NAVY, 'Ex officio: 3', 36)}${legend(WOOD, 'Pulau Pinang, Melaka: 2', 34)}</div>`, { anim: 'fade', x: 80, y: 570, w: 820, at: at(0, '77'), sfx: false }); S.add(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 20px">${legend(GOLD, '<b>Dipilih rakyat: 52</b>', 36)}${legend(PAPER, 'Dilantik: 35', 36)}${legend('#3F5DA8', 'Menteri Besar: 11', 36)}${legend(WOOD, 'Pulau Pinang, Melaka: 2', 34)}</div>`, { anim: 'fade', x: 1010, y: 630, w: 850, at: at(1, '100'), sfx: false });
    S.add(slab('0 DIPILIH', 84), { anim: 'stamp', x: 200, y: 755, w: 560, at: at(0, 'tiada'), sfx: 'stamp' }); S.add(slab('52 DIPILIH!', 84, GOLD), { anim: 'stamp', x: 1130, y: 750, w: 580, at: at(1, 'dipilih'), sfx: 'stamp' });
  },
  // 14 – effects, the opening
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    head(S, 'Kesan <span class="red">MPP 1955</span>', { out: o2 });
    strip(S, [[tunku(D), 200, '<b>Ketua Menteri</b> ambil alih tugas pentadbiran', at(0, 'Ketua Menteri')], [`<div style="display:flex;align-items:center"><div style="width:42%">${british(D)}</div><div style="width:16%;font-family:Marker;font-size:70px;color:${RED};text-align:center">→</div><div style="width:42%">${D.rakyat()}</div></div>`, 460, 'Kuasa British <b>dipindahkan</b> beransur-ansur', at(0, 'kuasa pegawai'), 'gold'], [`<div style="position:relative">${chair(D)}<div style="position:absolute;left:10%;top:20%;width:80%">${D.cross()}</div></div>`, 230, '<b>Sistem Ahli</b> dimansuhkan', at(0, 'Sistem Ahli')]], { fs: 50, h: 480, y: 205, out: o2 });
    S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:26px"><div style="width:86px;flex:none">${british(D)}</div>${mkr('Tetapi <span class="red">Pesuruhjaya Tinggi</span> masih menentukan hala tuju', 48)}</div>`, { h: 150 }), { anim: 'slideU', x: 90, y: 712, w: 1740, at: 1, out: o2 });
    S.add(hall(D, 'MPP'), { anim: 'zoom', x: 930, y: 190, w: 800, at: 2, out: at(2, 'Ahli wanita', -0.02) }); S.add(calendar(D, '31', 'OGOS 1955'), { anim: 'pop', x: 210, y: 130, w: 420, at: at(2, 'dirasmikan'), out: o3 }); S.add(mkr('MPP baharu <span class="red">dirasmikan</span>', 48, NAVY, 'center'), { anim: 'wipe', x: 40, y: 610, w: 760, at: at(2, 'dirasmikan'), out: o3 }); S.add(who(D.person({ hat: 'hair', shirt: RED, dress: true }), 'HALIMATON ABD MAJID', '', 330, 50), { anim: 'slideR', x: 980, y: 150, w: 740, at: at(2, 'Halimaton', -0.02), out: o3 }); S.add(slab('AHLI WANITA PERTAMA', 74), { anim: 'stamp', x: 900, y: 730, w: 900, at: at(2, 'Ahli wanita', 0.12), sfx: 'stamp', out: o3 }); S.illus({ x: 1000, y: 140, at: at(2, 'Halimaton'), out: o3 });
    S.add(who(tunku(D, { pose: 'up', mood: 'talk' }), 'TUNKU ABDUL RAHMAN', '', 390, 38), { anim: 'slideL', x: 80, y: 180, w: 580, at: 3 }); S.add(`<div class="bubble" style="font-size:76px;line-height:1.2;padding:40px 46px">“hari yang <b class="red">amat penting</b> dalam sejarah Majlis ini”</div>`, { anim: 'pop', x: 720, y: 190, w: 1120, at: at(3, 'hari yang') }); S.add(body('Dewan Tunku Abdul Rahman, Jalan Ampang, Kuala Lumpur', 48), { anim: 'fade', x: 740, y: 620, w: 1100, at: 3, d: 0.5, sfx: false }); S.illus({ x: 90, y: 160, at: 3 });
  },
  // 15
  (S, { D }) => quizPair(S, D, 3, 5, [['Siapakah Ketua Menteri pertama?', 'Tunku Abdul Rahman', ["Dato' Onn Jaafar", 'Tunku Abdul Rahman', 'Tan Cheng Lock']], ['Berapa ahli MPP 1955 dipilih melalui pilihan raya?', '52 ahli', ['35 ahli', '52 ahli', '100 ahli']]]),

  // 16 – 8.4 the cabinet is announced
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    S.add(num('10', 420), { ...NOW, x: 100, y: 100, w: 560, out: o2 }); S.add(mkr('MENTERI', 130), { ...NOW, x: 110, y: 520, w: 640, out: o2 }); S.add(mkr('pelbagai kaum', 70, RED), { anim: 'wipe', x: 115, y: 680, w: 640, at: at(0, 'pelbagai'), out: o2 });
    [tunku(D), razak(D), D.rakyat(), suit(D), tcl(D), razak(D, { samping: GOLD }), india(D), cina(D), suit(D, { shirt: PAPER }), onn(D)].forEach((p, i) => S.add(p, { anim: 'slideU', x: 790 + (i % 5) * 210, y: 120 + Math.floor(i / 5) * 350, w: 240, at: 0, d: 0.1 + i * 0.08, sfx: i % 3 ? false : 'pop', out: o2 }));
    S.add(slab('SEBELUM MERDEKA!', 90), { anim: 'stamp', x: 890, y: 400, w: 860, at: at(0, 'sebelum'), rot: -2, sfx: 'stamp', z: 6, out: o1 }); S.add(D.question(RED), { anim: 'pop', x: 630, y: 230, w: 130, at: 1, z: 6, out: o2 });
    S.add(who(british(D, { prop: 'scroll', pose: 'hold' }), 'SIR DONALD MACGILLIVRAY', 'Pesuruhjaya Tinggi British', 360, 46), { anim: 'slideL', x: 70, y: 170, w: 720, at: 2, out: o3 }); S.add(calendar(D, '4', 'OGOS 1955'), { anim: 'pop', x: 880, y: 150, w: 400, at: at(2, '4 Ogos'), out: o3 }); S.add(hall(D, "KING'S HOUSE"), { anim: 'pop', x: 1340, y: 160, w: 500, at: at(2, '4 Ogos'), d: 0.4, out: o3 }); S.illus({ x: 90, y: 150, at: 2, out: o3 });
    S.add(card(`<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;flex:none">${raja(D)}</div>${mkr('Selepas perkenan <span class="red">Raja-raja Melayu</span>', 44)}</div>`, { color: 'gold' }), { anim: 'slideU', x: 880, y: 640, w: 960, at: at(2, 'perkenan'), out: o3 });
    head(S, 'Susunan <span class="red">kabinet pertama</span>', { at: 3, d: 0 });
    S.add(card(`${mkr('10 menteri', 84, RED, 'center')}<div style="height:16px"></div>${people([tunku(D), razak(D), tcl(D), india(D), cina(D)], 190)}<div style="height:10px"></div>${body('pemimpin tempatan', 50, 'center')}`, { h: 560 }), { anim: 'slideL', x: 70, y: 220, w: 1050, at: at(3, '10 orang') }); S.add(card(`${mkr('3 pegawai British', 60, RED, 'center')}<div style="height:16px"></div>${people([british(D), british(D), british(D)], 160)}<div style="height:10px"></div>${body('Kewangan · Hal Ehwal Ekonomi · Pertahanan', 42, 'center')}`, { h: 560, color: 'gold' }), { anim: 'slideR', x: 1160, y: 220, w: 690, at: at(3, 'tiga pegawai') });
  },
  // 17 – the ten ministers
  (S, { D }, at) => {
    head(S, '10 menteri <span class="red">pertama</span>');
    [['Tunku Abdul Rahman', 'Ketua Menteri', tunku(D), at(0, 'Tunku')], ["Dato' Abdul Razak", 'Pelajaran', razak(D), at(0, 'Dato')], ['H.S. Lee', 'Pengangkutan', tcl(D), at(1, 'H.S.')], ['V.T. Sambanthan', 'Buruh', india(D, { hat: 'hair' }), at(1, 'V.T.')], ['Leong Yew Koh', 'Kesihatan', suit(D), at(2, 'Leong')],
      ['Dr. Ismail', 'Tanah dan Galian', razak(D, { hat: 'hair' }), at(2, 'Sambanthan')], ["Dato' Sulaiman", 'Kerajaan Tempatan', razak(D, { samping: GOLD }), at(2, 'Sambanthan')], ['Sardon Jubir', 'Kerja Raya', D.rakyat(), at(2, 'Sambanthan')], ['Ong Yoke Lin', 'Pos dan Telekom', cina(D), at(2, 'Sambanthan')], ['Abdul Aziz Ishak', 'Pertanian', onn(D), at(2, 'Sambanthan')]].forEach(([n, j, p, cue], i) => S.add(`<div class="card notape ${i < 5 ? 'gold' : ''}" style="height:318px;box-sizing:border-box;padding:10px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:138px">${p}</div>${mkr(n, n.length > 15 ? 30 : 34, NAVY, 'center')}${body(`<b class="red">${j}</b>`, 36, 'center')}</div>`, { anim: 'pop', x: 60 + (i % 5) * 364, y: 205 + Math.floor(i / 5) * 336, w: 344, at: cue, d: i > 5 ? (i - 5) * 0.25 : 0 }));
    S.illus({ x: 1690, y: 130, at: 0 });
  },
  // 18 – what the cabinet did
  (S, { D }, at) => {
    head(S, '5 peranan <span class="red">kabinet pertama</span>');
    strip(S, [[hall(D, 'WESTMINSTER'), 290, 'Sambung sistem <b>Model Westminster</b>', at(0, 'menyambung')], [people([british(D, { mood: 'sad' })], 150), 150, '<b>Kurangkan</b> kuasa pentadbiran British', at(0, 'mengurangkan')], [`<div style="position:relative">${doc(D, 'KUASA|VETO', { fs: 50, seal: '✕' })}</div>`, 190, 'Minta <b>kuasa veto</b> Pesuruhjaya Tinggi dibatalkan', at(1, 'kuasa veto'), 'gold'], [D.shield(), 210, 'Bincang <b>keselamatan</b> dan <b>pertahanan</b>', at(1, 'keselamatan')], [D.coins(), 250, 'Bincang <b>kewangan</b> dan perkhidmatan awam', at(1, 'pertahanan')]], { fs: 44, h: 510 });
    S.add(card(body('<b class="red">Model Westminster</b> = demokrasi mengikut Britain &nbsp;·&nbsp; <b class="red">Veto</b> = kuasa pembatal', 42, 'center')), { anim: 'fade', x: 90, y: 770, w: 1740, at: at(1, 'dibatalkan') });
  },
  // 19
  (S, { D }) => quizPair(S, D, 4, 7, [['Siapakah yang mengumumkan kabinet pertama?', 'Sir Donald MacGillivray', ['Sir Gerald Templer', 'Sir Donald MacGillivray', 'Oliver Lyttelton']], ['Siapakah Menteri Pelajaran dalam kabinet pertama?', "Dato' Abdul Razak", ['H.S. Lee', "Dato' Abdul Razak", 'V.T. Sambanthan']]]),

  // 20 – the answer
  (S, { D }, at) => {
    const o = O(1);
    S.add(mkr('Apa yang diubah oleh <span style="color:#F3EBDD">undi rakyat</span>?', 90, GOLD, 'center'), { ...NOW, x: 60, y: 90, w: 1800, out: o });
    stage(S, 70, 240, 640, 480, { at: at(0, 'Dahulu'), out: o }); S.add(british(D, { pose: 'point' }), { anim: 'slideL', x: 230, y: 260, w: 320, at: at(0, 'Dahulu'), out: o }); S.add(slab('DILANTIK', 80, GOLD), { anim: 'stamp', x: 130, y: 740, w: 520, at: at(0, 'dilantik'), sfx: 'stamp', out: o });
    S.arrow(730, 480, 880, 480, { at: at(0, 'Kini'), color: GOLD, out: o }); stage(S, 900, 240, 950, 480, { at: at(0, 'Kini'), out: o }); row(S, kids(D), { x: 920, step: 165, y: 380, w: 215, at: at(0, 'rakyat memilih'), out: o }); S.add(ballot(D), { anim: 'pop', x: 1590, y: 420, w: 240, at: at(0, 'memilih'), out: o }); S.add(slab('DIPILIH RAKYAT', 80), { anim: 'stamp', x: 950, y: 740, w: 850, at: at(0, 'wakil'), sfx: 'stamp', out: o });
    S.add(mkr('Kuasa British mula berkurang', 60, NAVY, 'center'), { anim: 'wipe', x: 920, y: 270, w: 910, at: at(0, 'kuasa British'), out: o });
    S.add(ballot(D), { anim: 'zoom', x: 180, y: 200, w: 560, at: 1 }); S.add(D.heart(), { anim: 'pop', x: 370, y: 90, w: 180, at: at(1, 'bijak') }); S.add(mkr('Gunakan hak mengundi<br>dengan <span style="color:#F5C928">bijak</span>', 88, CREAM), { anim: 'wipe', x: 840, y: 160, w: 1020, at: 1 }); S.add(slab('ASAS DEMOKRASI KITA', 100), { anim: 'stamp', x: 830, y: 480, w: 1000, at: at(1, 'asas'), rot: -2, sfx: 'stamp' });
  },
  // 21 – picture recap
  (S, { D }, at) => {
    ['Perkembangan pilihan raya', 'Pilihan Raya Umum pertama', 'Majlis Perundangan Persekutuan', 'Kabinet pertama'].forEach((t, k) => K.recap(S, k, `8.${k + 1}`, t, k === 3));
    const st = (k, items) => strip(S, items, { fs: 52, num: false, from: k, out: k < 3 ? O(k + 1) : undefined });
    st(0, [[ballot(D), 300, '<b>George Town</b><br>1951', at(0, 'George Town')], [people([D.rakyat(), cina(D)], 210), 430, '<b>Kuala Lumpur 1952</b><br>kerjasama UMNO-MCA', at(0, 'Kuala Lumpur'), 'gold'], [K.flag(D, RED, 'NEGERI'), 300, '<b>Pilihan raya negeri</b><br>1954', at(0, 'Pilihan raya negeri')]]);
    st(1, [[plane(D), 380, 'Rombongan ke <b>London</b>', at(1, 'rombongan')], [calendar(D, '27', 'JULAI 1955'), 300, '<b>52 ahli</b> dipilih rakyat', at(1, '52 ahli'), 'gold'], [sailboat(D), 360, '<b>Perikatan</b>: 51 daripada 52', at(1, 'Perikatan')]]);
    st(2, [[tunku(D), 240, 'Tunku: <b>Ketua Menteri</b>', at(2, 'Tunku')], [hall(D, 'MPP'), 430, '<b>100 ahli</b>, 52 dipilih rakyat', at(2, 'MPP'), 'gold'], [`<div style="position:relative">${chair(D)}<div style="position:absolute;left:10%;top:20%;width:80%">${D.cross()}</div></div>`, 230, '<b>Sistem Ahli</b> dimansuhkan', at(2, 'Sistem Ahli')]]);
    st(3, [[people([razak(D), tunku(D), india(D)], 160), 490, '<b>10 menteri</b>', at(3, '10 menteri')], [calendar(D, '4', 'OGOS 1955'), 300, 'Diumumkan <b>MacGillivray</b>', at(3, 'diumumkan'), 'gold'], [hall(D, 'WESTMINSTER'), 430, '<b>Model Westminster</b>', at(3, 'Model')]]);
  },
  // 22 – people to remember
  (S, { D }, at) => {
    head(S, 'Tokoh <span class="red">wajib ingat</span>');
    [['Tunku Abdul Rahman', 'Ketua rombongan ke London', tunku(D), 'Tunku'], ['Siti Rahmah Kassim', 'Derma gelang emas', D.wanita(), 'Siti'], ['Sir Donald MacGillivray', 'Umumkan kabinet pertama', british(D), 'MacGillivray'], ['Halimaton Abd Majid', 'Ahli wanita pertama MPP', D.person({ hat: 'hair', shirt: RED, dress: true }), 'Halimaton']].forEach(([n, t, p, w], i) => S.add(`<div class="card notape ${i % 2 ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:18px 14px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:270px">${p}</div>${mkr(n, 48, NAVY, 'center')}<div style="height:130px;display:flex;align-items:center">${body(`<b class="${i % 2 ? '' : 'red'}">${t}</b>`, 46, 'center')}</div></div>`, { anim: 'pop', x: 60 + i * 455, y: 215, w: 435, at: at(0, w) })); S.illus({ x: 1700, y: 125, at: 0 });
  },
  // 23 – final quiz
  (S, { D }, at) => { quizPair(S, D, 5, 9, [['Berapa umur minimum pengundi pada 1955?', '21 tahun', ['18 tahun', '21 tahun', '25 tahun']], ['Siapakah Setiausaha Tanah Jajahan yang berunding dengan Tunku?', 'Oliver Lyttelton', ['Oliver Lyttelton', 'Malcolm MacDonald', 'T.E. Smith']]]); K.score(S, D, at); },
  // 24 – teaser
  (S, { D }, at) => {
    stage(S, 80, 130, 780, 720, { ...NOW }); S.add(hall(D, 'KERAJAAN'), { ...NOW, x: 150, y: 200, w: 640, out: { at: at(0, 'perlembagaan'), d: 0 } }); S.add(doc(D, 'PERLEMBAGAAN', { fs: 40, seal: '1957' }), { anim: 'zoom', x: 220, y: 160, w: 500, at: at(0, 'perlembagaan') }); S.add(D.question(RED), { anim: 'pop', x: 380, y: 400, w: 170, at: at(0, 'Siapa'), z: 5 });
    S.add(mkr('Negara merdeka memerlukan…', 60, CREAM, 'center'), { anim: 'fade', x: 910, y: 160, w: 960, at: at(0, 'negara merdeka') }); S.add(slab('PERLEMBAGAAN', 130), { anim: 'stamp', x: 920, y: 300, w: 930, at: at(0, 'perlembagaan'), rot: -2, sfx: 'stamp' }); S.add(mkr('Siapa yang akan menulisnya?', 62, CREAM, 'center'), { anim: 'wipe', x: 910, y: 560, w: 960, at: at(0, 'Siapa') }); S.add(mkr('Bab 9: Perlembagaan Persekutuan<br>Tanah Melayu 1957', 58, GOLD, 'center'), { anim: 'pop', x: 890, y: 700, w: 1000, at: at(0, 'Bab 9') });
  },
];
export const OPT = { 0: { bg: 'navy', chrome: false, transition: 'none' }, 1: { bg: 'dots', transition: 'wipe' }, 3: { bg: 'dots' }, 5: { bg: 'dots' }, 8: { bg: 'dots' }, 10: { bg: 'dots' },  14: { bg: 'dots' }, 17: { bg: 'dots' }, 20: { bg: 'navy', chrome: false, transition: 'zoom' }, 22: { bg: 'dots' }, 24: { bg: 'navy', chrome: false, transition: 'zoom' } };
