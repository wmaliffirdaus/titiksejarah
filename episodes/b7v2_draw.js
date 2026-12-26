// Bab 7 full chapter, version 2: native 16:9 drawings, one function per scene of b7v2_script.js (same order).
import * as K from './v2kit.js';
import { quizPair, strip, calendar, longTable, hall, idCard, lock, door, doc, chair, letter } from './widelib.js';
import { officer, crate } from './b4lib.js';
import { school, sailboat, ballot } from './b7lib.js';
const { NAVY, GOLD, RED, PAPER, CREAM, GREY, WOOD, NOW, BORNEO, MALAYA, head, mkr, pill, body, card, bubble, num, slab, row, who, line, vsplit, one, stage, O, people } = K;
const onn = (D, o = {}) => D.person({ hat: 'songkok', shirt: PAPER, samping: RED, ...o });
const tunku = (D, o = {}) => D.person({ hat: 'songkok', shirt: PAPER, samping: GOLD, ...o });
const tcl = (D, o = {}) => D.person({ hat: 'hair', shirt: PAPER, pants: NAVY, ...o });
const thur = (D, o = {}) => D.person({ hat: 'hair', shirt: CREAM, pants: '#3F5DA8', ...o });
const razak = (D, o = {}) => D.person({ hat: 'songkok', shirt: '#3F5DA8', pants: NAVY, ...o });
const india = (D, o = {}) => D.person({ hat: 'serban', shirt: GOLD, pants: NAVY, ...o });
const cina = (D, o = {}) => D.person({ hat: 'hair', shirt: RED, pants: NAVY, ...o });
const ulama = (D, o = {}) => D.person({ hat: 'serban', shirt: PAPER, pants: NAVY, beard: true, ...o });
const kids = (D) => [D.rakyat(), cina(D), india(D), D.wanita()];
const edu = (S, n, t, cue, out) => { S.add(`<div style="display:flex;align-items:center;gap:22px;white-space:nowrap"><span style="font-family:Marker;font-size:112px;line-height:1;color:${RED}">${n}</span>${mkr(t, 60)}</div>`, { anim: 'wipe', x: 110, y: 92, w: 1300, at: cue, d: -0.25, sfx: false, out }); K.steps(S, 5, n, cue || 'start', { d: 0, out }); };
// party flag card: abbreviation on a flag, date underneath
const party = (D, n, date, c = RED) => `<div class="card notape" style="height:300px;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:215px">${K.flag(D, c, n)}</div>${mkr(date, 42, NAVY, 'center')}</div>`;

export const DRAW = [
  // 0 – hook: the locked door to independence
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3), o4 = O(4);
    S.add(door(D, 'MERDEKA'), { ...NOW, x: 1210, y: 90, w: 530, out: o2 }); S.add(lock(D), { ...NOW, x: 1375, y: 420, w: 200, out: o1 });
    S.add(mkr('British letak', 92, CREAM), { ...NOW, x: 110, y: 130, w: 1000, out: o1 }); S.add(num('1 SYARAT', 230, GOLD), { ...NOW, x: 110, y: 250, w: 1040, out: o1 });
    S.add(mkr('sebelum memberi <span style="color:#F5C928">kemerdekaan</span>', 72, CREAM), { anim: 'wipe', x: 110, y: 510, w: 1080, at: at(0, 'sebelum'), out: o1 }); S.add(mkr('Apa dia?', 130, RED), { anim: 'pop', x: 110, y: 700, w: 900, at: at(0, 'Apa dia'), out: o1, style: 'text-shadow:0 0 0 #F3EBDD' });
    S.add(mkr('Jawapannya:', 92, CREAM), { anim: 'fade', x: 110, y: 140, w: 1000, at: 1, out: o2 }); S.add(slab('PERPADUAN KAUM', 130), { anim: 'stamp', x: 90, y: 260, w: 1060, at: at(1, 'perpaduan'), rot: -2, sfx: 'stamp', out: o2 });
    stage(S, 150, 520, 940, 340, { at: at(1, 'perpaduan'), d: 0.2, out: o2 }); row(S, kids(D), { x: 175, step: 220, y: 540, w: 235, at: at(1, 'perpaduan'), d: 0.25, out: o2 }); S.add(D.check(), { anim: 'stamp', x: 1360, y: 400, w: 240, at: at(1, 'perpaduan'), d: 0.3, out: o2 });
    S.add(mkr('Rakyat yang berlainan…', 100, CREAM, 'center'), { anim: 'wipe', x: 60, y: 110, w: 1800, at: 2, out: o3 });
    [['BAHASA', bubble('أ · 文 · அ · A', 62), 440, 'bahasa'], ['SEKOLAH', school(D), 400, 'sekolah'], ['IMPIAN', D.bulb(), 210, 'impian']].forEach(([t, s, w, c], i) => S.add(`<div class="card notape ${i === 1 ? 'gold' : ''}" style="height:560px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:${w}px">${s}</div>${mkr(t, 88, i === 1 ? NAVY : RED, 'center')}</div>`, { anim: 'pop', x: 80 + i * 595, y: 270, w: 570, at: at(2, c), out: o3 }));
    S.add(D.burst(), { anim: 'fade', x: 360, y: -100, w: 1200, at: 3, sfx: false, cls: 'burst', out: o4 }); S.add(mkr('TITIK <span style="color:#F5C928">SEJARAH</span>', 200, CREAM, 'center'), { anim: 'pop', x: 100, y: 290, w: 1720, at: 3, out: at(3, 'Usaha', -0.03) });
    S.add(slab('USAHA KE ARAH<br>KEMERDEKAAN', 170), { anim: 'stamp', x: 290, y: 200, w: 1340, at: at(3, 'Usaha'), rot: -2, sfx: 'stamp', out: o4 }); S.add(mkr('Bab 7 · Sejarah Tingkatan 4', 70, GOLD, 'center'), { anim: 'fade', x: 100, y: 710, w: 1720, at: at(3, 'Bab 7'), out: o4 });
    K.tenIntro(S, 4, at);
  },
  // 1 – road 1949-1956
  (S, { D }, at) => {
    head(S, 'Jalan ke <span class="red">kemerdekaan</span>');
    K.trail(S, D, [
      [260, 570, '1949', 'Jawatankuasa Hubungan Antara Kaum', at(0, '1949'), people([D.rakyat(), tcl(D), india(D)], 125), 380, 210],
      [720, 588, '1951', '<b>Sistem Ahli</b><br>Laporan Barnes<br>Laporan Fenn-Wu', at(0, '1951'), chair(D), 190, 310],
      [1190, 530, '1954', '<b>Persidangan</b> dan <b>Konvensyen</b> Kebangsaan', at(1, '1954'), hall(D, 'KONVENSYEN'), 330, 285],
      [1640, 600, '1956', 'Penyata Jawatankuasa Pelajaran', at(1, '1956'), D.book('PENYATA|1956', RED, { size: 24 }), 220, 320],
    ], { tw: 400, fs: 44, pfs: 58 });
  },
  // 2 – 7.1 three doors
  (S, { D }, at) => {
    S.add(mkr('Semua mahu <span class="red">MERDEKA</span>…', 100, NAVY, 'center'), { ...NOW, x: 100, y: 96, w: 1720 });
    [['Melayu Raya?', RED, 'Melayu Raya'], ['Negara Islam?', NAVY, 'Negara Islam'], ['Tanah Melayu untuk Malayan?', RED, 'Tanah Melayu']].forEach(([t, c, w], i) => { S.add(door(D, `JALAN ${i + 1}`, c), { anim: 'slideU', x: 190 + i * 590, y: 225, w: 330, at: 0, d: 0.3 + i * 0.25, sfx: i ? false : 'pop' }); S.add(card(`<div style="height:120px;display:flex;align-items:center;justify-content:center">${mkr(t, i === 2 ? 48 : 64, NAVY, 'center')}</div>`, { color: 'gold', pad: '10px 16px' }), { anim: 'pop', x: 110 + i * 590, y: 715, w: 500, at: at(1, w) }); });
    S.add(slab('CARA BERBEZA', 90), { anim: 'stamp', x: 580, y: 400, w: 760, at: at(0, 'berbeza'), rot: -3, sfx: 'stamp', out: O(1) });
  },
  // 3 – Melayu Raya: KMM and PKMM
  (S, { D }, at) => {
    const m = S.map({ bounds: [[95, -9.2], [120, 7.6]], w: 1000 }, { x: 60, y: 200, w: 950, at: 'start', d: -0.1, dur: 1.2 });
    head(S, 'Idea 1: <span class="red">Melayu Raya</span>');
    S.add(slab('MELAYU RAYA', 90, GOLD), { anim: 'stamp', x: 230, y: 560, w: 620, at: at(0, 'Melayu Raya'), rot: -2, sfx: 'stamp' });
    S.add(card(mkr('penyatuan bangsa dan dunia Melayu', 40, NAVY, 'center'), { pad: '10px 16px' }), { anim: 'wipe', x: 90, y: 740, w: 890, at: at(0, 'penyatuan') });
    const box = (y, yr, ab, full, p, nm, c1, c2, c3) => { S.add(card(`<div style="display:flex;align-items:center;gap:26px"><div style="width:180px;flex:none">${p}</div><div style="flex:1"><div style="display:flex;align-items:center;gap:22px">${mkr(ab, 84, RED)}<span class="pill" style="font-size:44px">${yr}</span></div>${body(full, 40)}${mkr(nm, nm.length > 21 ? 35 : 46)}</div></div>`, { h: 268 }), { anim: 'slideR', x: 1040, y, w: 820, at: c1 }); };
    box(200, '1938', 'KMM', 'Kesatuan Melayu Muda', D.person({ hat: 'songkok', shirt: '#3F5DA8', pants: NAVY }), 'Ibrahim Haji Yaakob', at(0, 'Kesatuan')); box(492, '1945', 'PKMM', 'Parti Kebangsaan Melayu Malaya', D.person({ hat: 'songkok', shirt: PAPER, pants: NAVY }), 'Dr. Burhanuddin al-Helmi', at(1, 'PKMM'));
    S.add(bubble('“Merdeka”', 48), { anim: 'pop', x: 1500, y: 780, w: 300, at: at(1, 'Merdeka'), z: 5 });
    S.illus({ x: 1060, y: 800, at: 1 });
  },
  // 4 – two slogans: API and UMNO
  (S, { D }, at) => {
    vsplit(S, { y: 110, h: 750 });
    S.add(num('API', 130), { anim: 'pop', x: 90, y: 104, w: 400, at: at(0, 'Angkatan') }); S.add(pill('1946', 50), { anim: 'pop', x: 380, y: 140, w: 220, at: 0 }); S.add(body('Angkatan Pemuda Insaf', 46), { anim: 'fade', x: 95, y: 240, w: 600, at: at(0, 'Angkatan'), sfx: false });
    S.add(who(D.person({ hat: 'hair', shirt: RED, pants: NAVY, pose: 'up' }), 'AHMAD BOESTAMAM', '', 290, 38), { anim: 'slideL', x: 60, y: 330, w: 420, at: at(0, 'Ahmad') }); S.add(bubble('“Merdeka dengan Darah”', 58), { anim: 'pop', x: 480, y: 330, w: 440, at: at(0, 'Merdeka dengan') });
    S.stamp('DIHARAMKAN', { x: 480, y: 620, w: 410, at: at(0, 'diharamkan'), fs: 52 });
    S.add(num('UMNO', 130), { anim: 'pop', x: 1010, y: 104, w: 520, at: at(1, 'UMNO') }); S.add(who(onn(D), "DATO' ONN JAAFAR", '', 290, 38), { anim: 'slideR', x: 1000, y: 330, w: 420, at: at(1, 'Dato') });
    S.add(bubble('“Hidup Melayu”', 58), { anim: 'pop', x: 1430, y: 270, w: 420, at: at(1, 'Hidup') }); S.arrow(1640, 410, 1640, 500, { at: at(1, '1951'), color: RED }); S.add(pill('1951', 46), { anim: 'pop', x: 1690, y: 425, w: 170, at: at(1, '1951') });
    S.add(`<div class="bubble" style="font-size:72px;text-align:center;background:${GOLD}">“Merdeka”</div>`, { anim: 'pop', x: 1430, y: 530, w: 420, at: at(1, 'kepada') }); S.add(card(mkr('melalui <span class="red">perundingan</span>', 46, NAVY, 'center')), { anim: 'slideU', x: 1450, y: 700, w: 400, at: at(1, 'perundingan') });
    S.illus({ x: 95, y: 310, at: at(0, 'Ahmad') });
  },
  // 5 – Sarawak and Sabah, then MIC and MCA
  (S, { D }, at) => {
    const o = O(2), m = S.map({ bounds: BORNEO, w: 1000 }, { x: 60, y: 210, w: 930, at: 'start', d: -0.1, dur: 1.2, out: o });
    head(S, 'Suara dari <span class="red">Sarawak dan Sabah</span>', { out: o });
    S.pin(m, 110.35, 1.55, '', { at: at(0, 'Persatuan'), size: 1.5, out: o }); S.pin(m, 115.24, 5.28, '', { at: at(0, 'PKML'), size: 1.5, color: GOLD, out: o }); S.pin(m, 111.83, 2.3, '', { at: at(1, 'Sibu'), size: 1.5, out: o });
    const c = (y, t, b, cue, color) => S.add(card(`${mkr(t, 56, RED)}${body(b, 46)}`, { h: 206, color }), { anim: 'slideR', x: 1030, y, w: 820, at: cue, out: o });
    c(210, 'PKMS · Sarawak', 'Datu Patinggi Abang Haji Abdillah: <b>tolak penyerahan</b> Sarawak', at(0, 'Persatuan')); c(434, 'PKML · Labuan', 'Tuntut Sabah <b>dimerdekakan</b> daripada British', at(0, 'PKML')); c(658, 'PPM · Sibu', 'Pergerakan Pemuda Melayu: rela <b>berkorban</b> untuk Sarawak', at(1, 'Pergerakan'), 'gold');
    S.add(mkr('Kaum lain turut <span class="red">bersuara</span>', 78, NAVY, 'center'), { anim: 'wipe', x: 100, y: 104, w: 1720, at: 2 });
    [['MIC', 'JOHN THIVY', india(D), 'MIC'], ['MCA', 'TAN CHENG LOCK', tcl(D), 'MCA']].forEach(([p, n, s, w], i) => { S.add(who(s, n, '', 300, 46), { anim: i ? 'slideR' : 'slideL', x: 130 + i * 1230, y: 210, w: 440, at: at(2, w) }); S.add(K.flag(D, i ? RED : GOLD, p), { anim: 'pop', x: 570 + i * 460, y: 250, w: 320, at: at(2, w), d: 0.15 }); });
    S.add(card(mkr('Merdeka melalui <span class="red">kerjasama semua kaum</span>', 58, NAVY, 'center'), { color: 'gold' }), { anim: 'stamp', x: 160, y: 740, w: 1600, at: at(2, 'kerjasama'), sfx: 'stamp' }); S.illus({ x: 900, y: 640, at: at(2, 'MIC') });
  },
  // 6 – Islamic state, IMP, one goal
  (S, { D }, at) => {
    const o = O(2);
    vsplit(S, { y: 110, h: 750, out: o });
    S.add(mkr('Idea 2: <span class="red">Negara Islam</span>', 66), { anim: 'wipe', x: 90, y: 104, w: 850, at: 0, d: -0.2, out: o }); S.add(ulama(D), { anim: 'slideU', x: 90, y: 230, w: 350, at: at(0, 'Hizbul'), out: o });
    [['Hizbul Muslimin', '1947', 'Hizbul'], ['PAS', '1951', 'PAS']].forEach(([t, y, w], i) => S.add(card(`${mkr(t, 56, NAVY, 'center')}<div style="height:10px"></div>${pill(y, 48)}`, { h: 210, color: i ? 'gold' : '' }), { anim: 'pop', x: 450, y: 220 + i * 235, w: 480, at: at(0, w), out: o }));
    S.add(card(mkr('Merdeka sebagai <span class="red">negara Islam</span>', 50, NAVY, 'center')), { anim: 'slideU', x: 90, y: 740, w: 840, at: at(0, 'negara Islam'), out: o });
    S.add(mkr('Idea 3: <span class="red">IMP · 1951</span>', 66), { anim: 'wipe', x: 1000, y: 104, w: 850, at: 1, out: o }); S.add(who(onn(D, { pose: 'present' }), "DATO' ONN JAAFAR", '', 320, 40), { anim: 'slideR', x: 990, y: 210, w: 440, at: at(1, 'Dato'), out: o });
    S.add(bubble('“Tanah Melayu untuk Malayan”', 54), { anim: 'pop', x: 1440, y: 260, w: 410, at: at(1, 'Tanah'), out: o }); S.add(card(mkr('Semua kaum bekerjasama', 50, NAVY, 'center')), { anim: 'slideU', x: 1000, y: 740, w: 850, at: at(1, 'Tanah'), d: 0.8, out: o }); S.illus({ x: 1000, y: 200, at: at(1, 'Dato'), out: o });
    S.add(mkr('Idea berbeza…', 90), { anim: 'wipe', x: 110, y: 110, w: 900, at: 2 });
    ['Melayu Raya', 'Merdeka dengan Darah', 'Perundingan', 'Negara Islam', 'Tanah Melayu untuk Malayan'].forEach((t, i) => { S.add(card(one(t, 50, NAVY, 'center', 60), { color: i % 2 ? 'gold' : '' }), { anim: 'slideL', x: 90, y: 250 + i * 122, w: 690, at: 2, d: 0.15 + i * 0.16, sfx: i % 2 ? false : 'swish' }); S.arrow(800, 300 + i * 122, 1010, 420 + i * 60, { at: at(2, 'matlamatnya'), d: i * 0.05, color: RED }); });
    S.add(D.shield ? D.shield() : lock(D), { anim: 'zoom', x: 1200, y: 170, w: 400, at: at(2, 'matlamatnya') }); S.add(slab('KEDAULATAN NEGARA', 88), { anim: 'stamp', x: 1030, y: 660, w: 820, at: at(2, 'mempertahankan'), rot: -2, sfx: 'stamp' });
  },
  // 7
  (S, { D }) => quizPair(S, D, 1, 1, [['Siapakah pemimpin Kesatuan Melayu Muda?', 'Ibrahim Haji Yaakob', ['Ahmad Boestamam', 'Ibrahim Haji Yaakob', "Dato' Onn Jaafar"]], ['Apakah slogan Angkatan Pemuda Insaf?', 'Merdeka dengan Darah', ['Hidup Melayu', 'Merdeka dengan Darah', 'Tanah Melayu untuk Malayan']]]),

  // 8 – 7.2 one table
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3), o4 = O(4);
    S.add(slab('DUDUK SEMEJA', 90, GOLD), { anim: 'stamp', x: 560, y: 110, w: 800, at: at(0, 'duduk'), rot: -1, sfx: 'stamp', out: O(1) }); S.add(slab('PERPADUAN', 110), { anim: 'stamp', x: 560, y: 105, w: 800, at: at(1, 'perpaduan'), rot: -1, sfx: 'stamp', out: o2 });
    [[D.rakyat(), 'Melayu', 'Melayu'], [cina(D), 'Cina', 'Cina'], [india(D), 'India', 'India'], [D.person({ hat: 'hair', shirt: PAPER, pants: NAVY }), 'Kaum lain', 'kaum lain']].forEach(([p, t, w], i) => { S.add(p, { anim: 'slideU', x: 160 + i * 430, y: 285, w: 300, at: at(0, w), sfx: i % 2 ? false : 'pop', out: o2 }); S.add(mkr(t, 62, GOLD, 'center'), { anim: 'fade', x: 110 + i * 430, y: 765, w: 400, at: at(0, w), sfx: false, z: 6, out: o2 }); });
    S.add(longTable(D), { ...NOW, x: 50, y: 575, w: 1820, z: 5, out: o2 });
    S.add(mkr('Selepas perang: <span class="red">ketegangan kaum</span>', 72), { anim: 'wipe', x: 110, y: 104, w: 1700, at: 2, out: o3 }); S.add(officer(D, { pose: 'point' }), { anim: 'slideL', x: 90, y: 260, w: 400, at: at(2, 'British'), out: o3 }); S.illus({ x: 200, y: 820, at: at(2, 'British'), out: o3 });
    S.add(card(`${mkr('Syarat British', 60, RED, 'center')}<div style="display:flex;justify-content:center;gap:40px;margin:12px 0">${people([D.rakyat(), cina(D), india(D)], 240, 40)}</div>${mkr('3 kaum utama bekerjasama', 66, NAVY, 'center')}`, { h: 600 }), { anim: 'pop', x: 560, y: 230, w: 1000, at: at(2, 'tiga kaum'), out: o3 }); S.add(D.key ? D.key() : lock(D), { anim: 'pop', x: 1600, y: 400, w: 230, at: at(2, 'bekerjasama'), out: o3 });
    S.add(num('CLC', 260), { anim: 'stamp', x: 110, y: 110, w: 640, at: at(3, 'CLC'), sfx: 'stamp', out: o4 }); S.add(calendar(D, 'JAN', '1949'), { anim: 'pop', x: 1480, y: 120, w: 340, at: 3, out: o4 }); S.add(body('Jawatankuasa Hubungan Antara Kaum<br><i>Communities Liaison Committee</i>', 56), { anim: 'fade', x: 700, y: 170, w: 780, at: at(3, 'CLC'), d: 0.3, sfx: false, out: o4 });
    S.add(card(`${mkr('Moto', 54, RED, 'center')}${mkr('“Kesamaan dan Keadilan untuk Penduduk Tanah Melayu”', 86, NAVY, 'center')}`, { color: 'gold', pad: '34px 60px' }), { anim: 'pop', x: 160, y: 500, w: 1600, at: at(3, 'Motonya'), out: o4 });
    head(S, '3 objektif <span class="red">CLC</span>', { at: 4, d: 0 });
    strip(S, [[D.magnifier(), 230, 'Mengkaji <b>hubungan kaum</b> secara mendalam', 4], [hall(D, 'CLC'), 360, 'Membetulkan <b>politik, ekonomi dan sosial</b> supaya adil', at(4, 'politik')], [D.heart(), 250, 'Suasana <b>harmoni dan muhibah</b>', at(4, 'harmoni'), 'gold']], { fs: 56, from: 4 });
  },
  // 9 – the members
  (S, { D }, at) => {
    head(S, 'Siapa di meja <span class="red">CLC</span>?');
    S.add(who(officer(D), 'MALCOLM MACDONALD', 'Penasihat', 250, 40), { anim: 'slideL', x: 70, y: 200, w: 500, at: at(0, 'Malcolm') }); S.add(body('Gabenor Jeneral British di Asia Tenggara', 38, 'center'), { anim: 'fade', x: 90, y: 660, w: 460, at: at(0, 'Gabenor'), sfx: false });
    S.add(who(thur(D), 'E.E.C. THURAISINGHAM', '<b>Pengerusi</b>', 300, 46), { anim: 'zoom', x: 610, y: 190, w: 620, at: at(0, 'Pengerusinya') });
    S.add(line(onn(D), 130, "<b>Dato' Onn Jaafar</b><br>wakil Melayu", 48, { h: 210 }), { anim: 'slideR', x: 1260, y: 200, w: 600, at: at(1, 'Dato') }); S.add(line(tcl(D), 130, '<b>Tan Cheng Lock</b><br>wakil Cina', 48, { h: 210 }), { anim: 'slideR', x: 1260, y: 430, w: 600, at: at(1, 'Tan Cheng') });
    S.add(card(body('Juga wakil <b>India</b>, <b>Serani</b> dan <b>Eropah</b>', 44, 'center'), { color: 'gold', h: 130 }), { anim: 'pop', x: 1260, y: 660, w: 600, at: 1.985, d: 0.2 }); S.illus({ x: 860, y: 820, at: 0 });
  },
  // 10 – five issues solved
  (S, { D }, at) => {
    head(S, '5 isu, <span class="red">satu meja</span>');
    strip(S, [[ballot(D), 220, '<b>Politik</b><br>Pilihan raya <span class="hl">berperingkat</span>', 0], [D.crown ? D.crown() : D.star(), 200, '<b>Kedudukan istimewa Melayu</b><br><span class="hl">diperakui</span>', at(1, 'Kedudukan')], [crate(D, 'RIDA'), 230, '<b>Ekonomi Melayu</b><br>RIDA, <span class="hl">1950</span>', at(2, 'Ekonomi')], [idCard(D), 225, '<b>Kewarganegaraan</b><br>syarat <span class="hl">dilonggarkan</span>', at(2, 'Kewarganegaraan')], [school(D), 270, '<b>Pendidikan</b><br>sistem yang <span class="hl">seragam</span>', at(3, 'Pendidikan')]], { fs: 42, h: 500, y: 210 });
    [['MUAFAKAT', 'muafakat'], ['TOLERANSI', 'toleransi'], ['PERUNDINGAN', 'perundingan']].forEach(([t, w], i) => S.add(slab(t, 66, i === 1 ? GOLD : RED), { anim: 'stamp', x: 70 + i * 605, y: 745, w: 570, at: at(4, w), sfx: 'stamp' }));
  },
  // 11
  (S, { D }) => quizPair(S, D, 2, 3, [['Bilakah CLC ditubuhkan?', 'Januari 1949', ['Januari 1949', 'April 1951', 'Oktober 1954']], ['Siapakah pengerusi CLC?', 'E.E.C. Thuraisingham', ['Malcolm MacDonald', 'E.E.C. Thuraisingham', 'Tan Cheng Lock']]]),

  // 12 – 7.3 the minister's chair
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3);
    S.add(chair(D), { ...NOW, x: 1130, y: 160, w: 480, out: o2 }); S.add(onn(D), { anim: 'slideR', x: 1165, y: 130, w: 420, at: at(0, 'orang tempatan'), out: o2 }); S.add(mkr('Sebelum merdeka…', 80), { ...NOW, x: 110, y: 130, w: 900, out: o2 });
    S.add(slab('“MENTERI”', 150), { anim: 'stamp', x: 110, y: 270, w: 880, at: at(0, 'menteri'), rot: -2, sfx: 'stamp', out: o2 }); S.add(card(mkr('Sistem <span class="red">Ahli</span>', 130, NAVY, 'center'), { color: 'gold' }), { anim: 'pop', x: 110, y: 560, w: 880, at: at(1, 'Sistem'), sfx: 'ding', out: o2 }); S.illus({ x: 1300, y: 845, at: at(0, 'orang tempatan'), out: o2 });
    head(S, 'Dasar <span class="red">dekolonisasi</span> British', { at: 2, d: 0, out: o3 }); S.add(who(onn(D, { pose: 'present' }), "DATO' ONN JAAFAR", '', 360, 48), { anim: 'slideL', x: 110, y: 230, w: 520, at: 2, out: o3 });
    S.add(card(mkr('Mahu lebih ramai<br><span class="red">wakil tempatan</span>', 72, NAVY, 'center')), { anim: 'pop', x: 720, y: 220, w: 1100, at: at(2, 'meminta'), out: o3 }); S.add(hall(D, 'KERAJAAN'), { anim: 'pop', x: 720, y: 480, w: 520, at: at(2, 'pentadbiran'), out: o3 }); row(S, [D.rakyat(), cina(D), india(D)], { x: 1260, step: 190, y: 530, w: 230, at: at(2, 'wakil tempatan'), out: o3 });
    head(S, '<span class="red">Sistem Ahli</span> bermula', { at: 3, d: 0 }); S.add(who(officer(D, { prop: 'scroll', pose: 'hold' }), 'SIR HENRY GURNEY', 'Pesuruhjaya Tinggi', 330, 46), { anim: 'slideL', x: 90, y: 220, w: 500, at: at(3, 'Sir') }); S.add(num('1951', 230), { anim: 'pop', x: 700, y: 200, w: 700, at: 3 });
    S.add(calendar(D, 'APR', '1951'), { anim: 'pop', x: 700, y: 490, w: 340, at: at(3, 'April') }); S.arrow(1070, 680, 1380, 680, { at: at(3, 'hingga'), color: RED }); S.add(calendar(D, 'JUN', '1955'), { anim: 'pop', x: 1420, y: 490, w: 340, at: at(3, 'Jun') });
  },
  // 13 – how it worked, who held what
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3), o4 = O(4);
    head(S, '5 ciri <span class="red">Sistem Ahli</span>', { out: o2 });
    strip(S, [[onn(D), 200, 'Bertaraf <b>“Menteri”</b>, jaga <span class="hl">portfolio</span>', 0], [`<div style="display:flex"><div style="width:50%">${officer(D)}</div><div style="width:50%">${D.sultan()}</div></div>`, 400, 'Dilantik <b>Pesuruhjaya Tinggi</b>, dipersetujui <b>Majlis Raja-Raja</b>', at(1, 'Pesuruhjaya')], [doc(D, 'UNDANG-|UNDANG', { fs: 56 }), 230, 'Cadang <b>undang-undang</b> untuk dibentangkan dalam <b>MPP</b>', at(1, 'undang-undang')]], { fs: 52, out: o2 });
    head(S, 'Ahli dan <span class="red">portfolio</span>', { at: 2, d: 0, out: o3 });
    [[onn(D), "Dato' Onn Jaafar", 'Hal Ehwal Dalam Negeri'], [thur(D), 'E.E.C. Thuraisingham', 'Pelajaran'], [tcl(D), 'Lee Tiang Keng', 'Kesihatan'], [D.person({ hat: 'songkok', shirt: '#3F5DA8', samping: GOLD }), 'Tunku Yaacob', 'Pertanian dan Perhutanan'], [D.person({ hat: 'tengkolok', hatColor: NAVY, shirt: NAVY, samping: GOLD }), "Dato' Mahmud Mat", 'Tanah, Lombong dan Perhubungan']].forEach(([p, n, t], i) => S.add(`<div class="card notape ${i ? '' : 'gold'}" style="height:630px;box-sizing:border-box;padding:18px 12px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:250px">${p}</div>${mkr(n, 42, NAVY, 'center')}<div style="height:150px;display:flex;align-items:center">${body(`<b class="red">${t}</b>`, 42, 'center')}</div></div>`, { anim: 'pop', x: 60 + i * 364, y: 220, w: 344, at: i ? at(2, 'Hal Ehwal') : at(2, 'Dato'), d: i ? 0.1 + i * 0.22 : 0, out: o3 })); S.illus({ x: 1660, y: 120, at: 2, out: o3 });
    head(S, 'Masih di bawah <span class="red">kuasa British</span>', { at: 3, d: 0, out: o4 }); S.add(who(officer(D), 'PESURUHJAYA TINGGI', '', 250, 40), { anim: 'slideL', x: 70, y: 210, w: 480, at: 3, out: o4 }); S.add(card(mkr('seperti<br><span class="red">kabinet bayangan</span>', 54, NAVY, 'center'), { color: 'gold' }), { anim: 'pop', x: 70, y: 665, w: 500, at: at(3, 'kabinet'), out: o4 });
    S.add(mkr('3 portfolio kekal di tangan British', 56, NAVY), { anim: 'wipe', x: 620, y: 215, w: 1240, at: at(3, 'tiga portfolio'), out: o4 }); [[D.coins(), 'Hal Ehwal Ekonomi'], [K.lorry(D), 'Perindustrian dan Perhubungan Sosial'], [school(D, 'BANGUNAN'), 'Perumahan dan Kerja Raya']].forEach(([s, t], i) => S.add(line(s, 170, `<b>${t}</b>`, 56, { h: 170 }), { anim: 'slideR', x: 620, y: 310 + i * 188, w: 1240, at: at(3, 'tiga portfolio'), d: 0.2 + i * 0.35, out: o4 }));
    head(S, 'Rombakan <span class="red">1954</span>', { at: 4, d: 0 }); S.add(num('1954', 420, RED, 'center'), { anim: 'stamp', x: 360, y: 290, w: 1200, at: 4, sfx: 'stamp', out: at(4, 'Portfolio', -0.02) }); [["Dato' Nik Ahmad Kamil", 'Kerajaan Tempatan, Perumahan dan Perancang Bandar', D.person({ hat: 'songkok', shirt: '#3F5DA8', pants: NAVY }), 'Portfolio'], ['H.S. Lee', 'Pengangkutan', tcl(D), 'H.S. Lee'], ['Dr. Ismail Abdul Rahman', 'Hasil Bumi', D.person({ hat: 'hair', shirt: CREAM, pants: NAVY }), 'Dr. Ismail']].forEach(([n, t, p, w], i) => S.add(`<div class="card notape ${i ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:270px">${p}</div>${mkr(n, 50, NAVY, 'center')}<div style="height:130px;display:flex;align-items:center">${body(`<b class="red">${t}</b>`, 46, 'center')}</div></div>`, { anim: 'pop', x: 70 + i * 600, y: 215, w: 575, at: at(4, w) }));
  },
  // 14 – why it mattered: the steps to self-government
  (S, { D }, at) => {
    head(S, 'Kenapa <span class="red">penting</span>?');
    const st = (x, y, n, t, cue, c) => S.add(`<div style="height:${870 - y}px;box-sizing:border-box;background:${c};border:7px solid ${NAVY};border-radius:14px 14px 0 0;padding:18px 20px">${mkr(n, 74, c === RED ? GOLD : RED, 'center')}${mkr(t, 46, c === RED ? CREAM : NAVY, 'center')}</div>`, { anim: 'slideU', x, y, w: 440, at: cue, sfx: 'pop' });
    st(70, 590, '1', 'Melatih orang tempatan mentadbir', 0, PAPER); st(510, 520, '2', 'Memupuk perpaduan kaum', at(0, 'memupuk'), GOLD); st(950, 420, '3', 'Berkerajaan sendiri', at(1, 'berkerajaan'), RED);
    S.add(onn(D), { anim: 'slideU', x: 170, y: 275, w: 240, at: 0, d: 0.2 }); S.add(people([D.rakyat(), cina(D), india(D)], 140), { anim: 'slideU', x: 520, y: 330, w: 420, at: at(0, 'pelbagai') }); S.add(K.flag(D, GOLD, 'SENDIRI'), { anim: 'pop', x: 1050, y: 190, w: 240, at: at(1, 'berkerajaan') });
    S.add(card(`${mkr('Persediaan sebelum', 50, NAVY, 'center')}${mkr('MERDEKA', 76, RED, 'center')}`), { anim: 'pop', x: 1440, y: 420, w: 420, at: at(1, 'berkerajaan'), d: 0.5 }); S.add(D.star(), { anim: 'pop', x: 1550, y: 190, w: 210, at: at(1, 'berkerajaan'), d: 0.6, sfx: 'ding' });
  },
  // 15
  (S, { D }) => quizPair(S, D, 3, 5, [['Siapakah yang mengumumkan Sistem Ahli pada 1951?', 'Sir Henry Gurney', ['Sir Gerald Templer', 'Sir Henry Gurney', 'Malcolm MacDonald']], ["Apakah portfolio Dato' Onn Jaafar dalam Sistem Ahli?", 'Hal Ehwal Dalam Negeri', ['Pelajaran', 'Kesihatan', 'Hal Ehwal Dalam Negeri']]]),

  // 16 – 7.4 four different schools
  (S, { D }, at) => {
    const o2 = O(2);
    [['MELAYU', RED, 'Sekolah Melayu', D.rakyat()], ['CINA', GOLD, 'sekolah Cina', cina(D)], ['TAMIL', RED, 'sekolah Tamil', india(D)], ['INGGERIS', GOLD, 'sekolah Inggeris', D.person({ hat: 'hair', shirt: PAPER, pants: NAVY })]].forEach(([t, c, w, p], i) => { S.add(school(D, t, c), { anim: 'pop', x: 70 + i * 455, y: 210, w: 415, at: at(0, w), out: o2 }); S.add(p, { anim: 'slideU', x: 160 + i * 455, y: 520, w: 240, at: at(0, w), d: 0.15, sfx: false, out: o2 }); if (i) S.add(`<div style="height:640px;border-left:7px dashed ${NAVY}"></div>`, { anim: 'fade', x: 40 + i * 455, y: 200, w: 10, at: at(0, 'berbeza'), sfx: false, out: o2 }); });
    S.add(mkr('Semuanya <span class="red">berbeza!</span>', 80, NAVY, 'center'), { anim: 'pop', x: 100, y: 100, w: 1720, at: at(0, 'semuanya'), out: O(1) }); S.add(mkr('Bagaimana lahirkan <span class="red">satu bangsa?</span>', 80, NAVY, 'center'), { anim: 'wipe', x: 100, y: 100, w: 1720, at: 1, out: o2 });
    S.add(card(`${mkr('Sekolah VERNAKULAR', 76, RED)}${body('menggunakan <b>bahasa ibunda</b> sebagai bahasa pengantar', 56)}`, { h: 260 }), { anim: 'slideL', x: 90, y: 120, w: 1300, at: at(2, 'vernakular') }); S.add(D.book('BUKU|TEKS', RED, { size: 26 }), { anim: 'pop', x: 1480, y: 100, w: 250, at: at(2, 'bahasa ibunda') });
    [[['EKONOMI', D.coins()]], [['SOSIAL', people([D.rakyat(), cina(D)], 120)]]].forEach(([[t, s]], i) => { S.add(card(`<div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div style="width:240px">${s}</div>${mkr(t, 70, NAVY, 'center')}</div>`, { h: 380, color: i ? 'gold' : '' }), { anim: i ? 'slideR' : 'slideL', x: 90 + i * 1160, y: 460, w: 580, at: at(2, i ? 'sosial' : 'ekonomi') }); });
    S.add(slab('JURANG', 110), { anim: 'stamp', x: 710, y: 480, w: 500, at: at(2, 'jurang'), rot: -3, sfx: 'stamp' }); S.arrow(960, 700, 710, 780, { at: at(2, 'antara kaum'), color: RED }); S.arrow(960, 700, 1220, 780, { at: at(2, 'antara kaum'), color: RED });
  },
  // 17 – steps 1 and 2
  (S, { D }, at) => {
    const o = O(1);
    edu(S, 1, 'Laporan <span class="red">Barnes</span> 1951', 0, o); S.add(doc(D, 'LAPORAN|BARNES', { seal: '1951', fs: 46 }), { anim: 'slideL', x: 90, y: 230, w: 460, at: at(0, 'Laporan'), out: o }); S.add(pill('oleh L.J. Barnes', 44), { anim: 'pop', x: 90, y: 815, w: 460, at: at(0, 'oleh'), out: o });
    const lv = (y, t, s, cue, c, out) => S.add(line(school(D, t), 300, s, 60, { h: 290, color: c }), { anim: 'slideR', x: 620, y, w: 1230, at: cue, out });
    lv(230, 'RENDAH', '<b>Sekolah rendah</b><br>bahasa <span class="hl">Melayu</span> atau <span class="hl">Inggeris</span>', at(0, 'Sekolah rendah'), '', o); lv(550, 'MENENGAH', '<b>Sekolah menengah</b><br>bahasa <span class="hl">Inggeris</span>', at(0, 'sekolah menengah'), '', o);
    edu(S, 2, 'Laporan <span class="red">Fenn-Wu</span> 1951', 1); S.add(row1(D), { anim: 'slideL', x: 80, y: 225, w: 520, at: at(1, 'Masyarakat') }); S.stamp('BANTAH', { x: 150, y: 500, w: 380, at: at(1, 'membantah'), fs: 76 });
    S.add(doc(D, 'LAPORAN|FENN-WU', { seal: '1951', fs: 46 }), { anim: 'pop', x: 620, y: 230, w: 440, at: at(1, 'Laporan') }); S.add(card(`${mkr('Sekolah Cina', 56, RED)}${body('<b>diteruskan</b> di bawah sistem kebangsaan', 52)}`, { h: 280 }), { anim: 'slideR', x: 1100, y: 230, w: 750, at: at(1, 'sekolah Cina') }); S.add(card(`${mkr('Tetapi…', 56, RED)}${body('mesti <b>berorientasikan Tanah Melayu</b>', 52)}`, { h: 280, color: 'gold' }), { anim: 'slideR', x: 1100, y: 540, w: 750, at: at(1, 'tetapi') });
    S.add(body('Dr. William P. Fenn dan Dr. Wu Teh Yao', 40, 'center'), { anim: 'fade', x: 80, y: 800, w: 980, at: at(1, 'Laporan'), d: 0.5, sfx: false });
  },
  // 18 – steps 3 and 4
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    edu(S, 3, '<span class="red">Ordinan Pelajaran</span> 1952', 0, o2);
    S.add(school(D, 'MELAYU'), { anim: 'pop', x: 110, y: 220, w: 520, at: at(0, 'Melayu'), out: o1 }); S.add(school(D, 'INGGERIS', GOLD), { anim: 'pop', x: 700, y: 220, w: 520, at: at(0, 'Inggeris'), out: o1 }); S.add(mkr('2 jenis sekolah rendah', 66, NAVY, 'center'), { anim: 'wipe', x: 110, y: 630, w: 1110, at: at(0, 'dua jenis'), out: o1 });
    S.add(card(`${mkr('Bahasa ketiga', 60, RED, 'center')}<div style="height:16px"></div>${mkr('Cina', 72, NAVY, 'center')}${mkr('Tamil', 72, NAVY, 'center')}<div style="height:16px"></div>${body('jika ada 15 orang murid', 44, 'center')}`, { h: 500, color: 'gold' }), { anim: 'slideR', x: 1290, y: 220, w: 560, at: at(0, 'Bahasa Cina'), out: o1 });
    S.add(doc(D, 'ORDINAN|PELAJARAN', { seal: '1952', fs: 44 }), { anim: 'pop', x: 110, y: 220, w: 480, at: 1, out: o2 }); S.add(card(mkr('Undang-undang <span class="red">pertama</span><br>ke arah satu sistem persekolahan', 60)), { anim: 'slideR', x: 680, y: 230, w: 1170, at: at(1, 'undang-undang'), out: o2 }); row(S, [D.rakyat({ mood: 'sad' }), cina(D, { mood: 'sad' }), india(D, { mood: 'sad' })], { x: 680, step: 230, y: 460, w: 270, at: at(1, 'semua kaum', -0.1), out: o2 }); S.stamp('DITENTANG', { x: 1420, y: 580, w: 440, at: at(1, 'ditentang'), fs: 66, out: o2 });
    edu(S, 4, 'Laporan <span class="red">Woodhead</span> 1955', 2);
    const m = S.map({ bounds: BORNEO, w: 900 }, { x: 60, y: 215, w: 860, at: 2, dur: 1.2 }); S.pin(m, 113.0, 2.6, 'Sarawak', { at: at(2, 'Sarawak'), fs: 50, size: 1.3 }); S.pin(m, 116.6, 5.4, 'Sabah', { at: at(2, 'Sabah'), fs: 50, size: 1.3 });
    S.add(card(`${mkr('E.W. Woodhead', 56, RED)}${body('Pendidikan rendah dan menengah <b>diperkasakan</b>', 50)}`, { h: 230 }), { anim: 'slideR', x: 960, y: 215, w: 900, at: at(2, 'mencadangkan') }); S.add(card(body('Bahasa pengantar: <b class="red">bahasa Inggeris</b>', 56), { h: 130 }), { anim: 'slideR', x: 960, y: 465, w: 900, at: at(2, 'bahasa Inggeris') });
    S.add(card(`${mkr('Sabah: Ordinan Pelajaran Koloni <span class="red">1956</span>', 40)}${body('kurikulum dan peperiksaan <b>seragam</b>', 50)}`, { h: 230, color: 'gold' }), { anim: 'slideU', x: 960, y: 615, w: 900, at: at(3, 'Ordinan') });
  },
  // 19 – step 5: Penyata Razak
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    edu(S, 5, 'Penyata <span class="red">Razak</span> 1956', 0);
    S.add(who(razak(D, { pose: 'present' }), "DATO' ABDUL RAZAK HUSSEIN", 'Menteri Pelajaran', 360, 48), { anim: 'slideL', x: 130, y: 210, w: 800, at: at(0, 'dipengerusikan'), out: o1 }); S.add(doc(D, 'PENYATA|JAWATANKUASA|PELAJARAN', { seal: '1956', fs: 40 }), { ...NOW, x: 1130, y: 220, w: 490, out: o1 }); S.illus({ x: 150, y: 220, at: at(0, 'dipengerusikan'), out: o1 });
    strip(S, [[`<div style="position:relative">${school(D, 'SATU SISTEM')}</div>`, 440, '<b>Satu sistem</b> persekolahan untuk semua', at(1, 'satu sistem')], [bubble('Bahasa<br>kebangsaan', 60), 420, 'Bahasa <b>pengantar utama</b>', at(1, 'bahasa kebangsaan'), 'gold'], [D.book('KURIKULUM', NAVY, { size: 22 }), 260, '<b>Kurikulum seragam</b>, bercorak kebangsaan', at(1, 'kurikulum')]], { fs: 52, from: 1, out: o2 });
    S.add(card(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div style="width:340px">${school(D, 'UMUM')}</div>${mkr('Sekolah Umum', 62, RED, 'center')}${mkr('Melayu', 60, NAVY, 'center')}</div>`, { h: 450 }), { anim: 'slideL', x: 80, y: 220, w: 840, at: at(2, 'Sekolah Umum'), out: o3 }); S.add(card(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div style="width:340px">${school(D, 'JENIS UMUM', GOLD)}</div>${mkr('Sekolah Jenis Umum', 62, RED, 'center')}${mkr('Inggeris · Cina · Tamil', 60, NAVY, 'center')}</div>`, { h: 450 }), { anim: 'slideR', x: 1000, y: 220, w: 840, at: at(2, 'Sekolah Jenis'), out: o3 });
    S.add(card(mkr('Wajib di semua sekolah: <span class="red">bahasa Melayu dan bahasa Inggeris</span>', 56, NAVY, 'center'), { color: 'gold', h: 140 }), { anim: 'stamp', x: 80, y: 715, w: 1760, at: at(2, 'wajib', -0.08), sfx: 'stamp', out: o3 });
    S.add(doc(D, 'PENYATA|RAZAK', { seal: '1956', fs: 50 }), { anim: 'slideL', x: 140, y: 230, w: 420, at: 3 }); S.arrow(590, 500, 800, 500, { at: at(3, 'menjadi'), color: RED }); S.add(doc(D, 'ORDINAN|PELAJARAN', { seal: '1957', fs: 46, fill: '#F5C928' }), { anim: 'pop', x: 830, y: 230, w: 420, at: at(3, 'Ordinan') });
    S.add(card(`${mkr('ASAS', 110, RED, 'center')}${mkr('sistem pendidikan kebangsaan', 56, NAVY, 'center')}`, { h: 380 }), { anim: 'slideR', x: 1310, y: 300, w: 540, at: at(3, 'asas') });
  },
  // 20
  (S, { D }) => quizPair(S, D, 4, 7, [['Siapakah pengerusi Jawatankuasa Pelajaran 1956?', "Dato' Abdul Razak Hussein", ['L.J. Barnes', "Dato' Abdul Razak Hussein", 'E.W. Woodhead']], ['Laporan manakah untuk Sarawak dan Sabah?', 'Laporan Woodhead', ['Laporan Barnes', 'Laporan Fenn-Wu', 'Laporan Woodhead']]]),

  // 21 – 7.5 ten parties
  (S, { D }, at) => {
    head(S, 'Selepas perang: <span class="red">banyak parti lahir</span>', { fs: 58 });
    row(S, [onn(D), cina(D), india(D), D.rakyat()], { x: 210, step: 400, y: 330, w: 340, at: 0, out: at(0, 'PKMM', -0.02) }); [0, 1, 2, 3].forEach((i) => S.add(K.flag(D, i % 2 ? GOLD : RED, 'PARTI'), { anim: 'pop', x: 440 + i * 400, y: 300, w: 190, at: at(0, 'banyak'), d: i * 0.35, sfx: 'pop', z: 3, out: at(0, 'PKMM', -0.02) }));
    [['PKMM', 'Okt 1945', RED, at(0, 'PKMM')], ['UMNO', 'Mei 1946', GOLD, at(0, 'UMNO')], ['MIC', 'Ogos 1946', RED, at(0, 'MIC')], ['MCA', 'Feb 1949', GOLD, at(0, 'MCA')], ['BARIP', 'Dis 1946', RED, at(1, 'BARIP')], ['BPS', 'Jun 1947', GOLD, at(1, 'Barisan Pemuda Sarawak')], ['IMP', 'Sept 1951', RED, at(2, 'IMP')], ['PAS', 'Nov 1951', GOLD, at(3, 'PAS')], ['PPP', 'Jan 1953', RED, at(3, 'PPP')], ['P. NEGARA', 'Feb 1954', GOLD, at(3, 'Parti Negara')]].forEach(([n, d, c, cue], i) => S.add(party(D, n, d, c), { anim: 'pop', x: 60 + (i % 5) * 364, y: 200 + Math.floor(i / 5) * 320, w: 344, at: cue }));
    S.add(slab('PELBAGAI KAUM', 40), { anim: 'stamp', x: 420, y: 806, w: 350, at: at(2, 'pelbagai'), sfx: false, z: 6, out: O(3) });
    S.add(pill('kebanyakannya berasaskan kaum', 34), { anim: 'pop', x: 1240, y: 112, w: 620, at: 2, z: 6 });
  },
  // 22 – three steps of cooperation
  (S, { D }, at) => {
    head(S, 'Jalan <span class="red">kerjasama politik</span>');
    const c = (i, date, t, ic, iw, b, cue) => S.add(`<div class="card notape ${i === 1 ? 'gold' : ''}" style="height:530px;box-sizing:border-box;padding:18px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between">${pill(date, 46)}<div style="width:${iw}px">${ic}</div>${mkr(t, 52, RED, 'center')}${body(b, 40, 'center')}</div>`, { anim: 'pop', x: 60 + i * 606, y: 205, w: 588, at: cue });
    c(0, 'Disember 1947', 'PUTERA-AMCJA', people([D.person({ hat: 'songkok', shirt: PAPER, pants: NAVY }), tcl(D)], 150), 310, 'Dr. Burhanuddin al-Helmi dan Tan Cheng Lock: <b>Perlembagaan Rakyat</b>', 0);
    c(1, 'Februari 1954', 'Persidangan Kebangsaan', D.person({ hat: 'songkok', shirt: '#3F5DA8', samping: RED, pose: 'present' }), 140, "<b>Dato' Panglima Bukit Gantang</b>, Menteri Besar Perak", at(1, 'Persidangan'));
    c(2, 'Ogos 1954', 'Konvensyen Kebangsaan', people([tunku(D), tcl(D)], 150), 310, 'Dianjurkan <b>UMNO</b> dan <b>MCA</b>', at(2, 'UMNO'));
    S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:30px"><div style="width:86px">${ballot(D)}</div>${mkr('Desakan: <span class="red">pilihan raya Persekutuan!</span>', 56)}</div>`, { h: 122, pad: '8px 26px' }), { anim: 'stamp', x: 260, y: 755, w: 1400, at: at(2, 'mendesak'), sfx: 'stamp' });
  },
  // 23 – one sailing boat
  (S, { D }, at) => {
    const o2 = O(2);
    const sea = (o) => S.add(`<svg viewBox="0 0 1920 120"><path d="M0 60 Q80 10 160 60 T320 60 T480 60 T640 60 T800 60 T960 60 T1120 60 T1280 60 T1440 60 T1600 60 T1760 60 T1920 60 L1920 116 L0 116 Z" fill="#6E8BC8" stroke="${NAVY}" stroke-width="7"/></svg>`, { ...NOW, x: 0, y: 740, w: 1920, z: 4, ...o });
    sea(); [[0, 660], [1400, 520]].forEach(([x, w]) => S.add(`<div style="height:34px;box-sizing:border-box;background:${WOOD};border:6px solid ${NAVY}"></div>`, { ...NOW, x, y: 712, w }));
    S.add(sailboat(D), { ...NOW, x: 610, y: 185, w: 700, z: 2, wob: undefined });
    [['UMNO', D.rakyat(), 'UMNO', 90, RED], ['MCA', cina(D), 'MCA', 420, GOLD]].forEach(([t, p, w, x, c], i) => { S.add(p, { anim: 'slideL', x: x - 10, y: 438, w: 210, at: at(0, w), out: o2 }); S.add(pill(t, 54), { anim: 'pop', x: x - 40, y: 350, w: 270, at: at(0, w), sfx: false, out: o2 }); });
    S.add(india(D), { anim: 'slideR', x: 1540, y: 438, w: 210, at: at(0, 'MIC'), out: o2 }); S.add(pill('MIC', 54), { anim: 'pop', x: 1510, y: 350, w: 270, at: at(0, 'MIC'), sfx: false, out: o2 });
    S.add(mkr('Bagaimana <span class="red">Parti Perikatan</span> terbentuk?', 80, NAVY, 'center'), { anim: 'wipe', x: 100, y: 100, w: 1720, at: 1, out: o2 });
    S.add(slab('PARTI PERIKATAN', 100), { anim: 'stamp', x: 70, y: 110, w: 800, at: at(2, 'Parti Perikatan'), rot: -1, sfx: 'stamp', z: 6 }); S.add(calendar(D, 'OKT', '1954'), { anim: 'pop', x: 1560, y: 100, w: 280, at: 2 });
    [['UMNO', D.rakyat(), 'UMNO'], ['MCA', cina(D), 'MCA'], ['MIC', india(D), 'MIC']].forEach(([t, p, w], i) => { S.add(p, { anim: 'slideU', x: 60 + i * 195, y: 466, w: 190, at: at(2, w), sfx: i % 2 ? false : 'pop' }); S.add(pill(t, 40), { anim: 'pop', x: 65 + i * 195, y: 392, w: 180, at: at(2, w), sfx: false }); });
    S.add(card(`${mkr('Logo: kapal layar', 54, RED, 'center')}${body('sedia menempuh <b>cabaran dan rintangan</b>', 46, 'center')}`, { color: 'gold' }), { anim: 'pop', x: 1340, y: 430, w: 520, at: at(3, 'kapal layar'), z: 6 });
  },
  // 24
  (S, TS, at) => { quizPair(S, TS.D, 5, 9, [['Bilakah Parti Perikatan dibentuk?', 'Oktober 1954', ['Februari 1954', 'Ogos 1954', 'Oktober 1954']], ['Apakah logo Parti Perikatan?', 'Kapal layar', ['Kapal layar', 'Keris', 'Bintang']]]); K.score(S, TS.D, at); },

  // 25 – the answer: the door opens
  (S, { D }, at) => {
    const o1 = O(1);
    S.add(mkr('Bagaimana rakyat disatukan?', 90, GOLD, 'center'), { ...NOW, x: 100, y: 90, w: 1720, out: o1 });
    [['TOLERANSI', 'toleransi'], ['RUNDINGAN', 'rundingan'], ['KERJASAMA', 'kerjasama']].forEach(([t, w], i) => S.add(slab(t, 74, i === 1 ? GOLD : RED), { anim: 'stamp', x: 70 + i * 605, y: 230, w: 570, at: at(0, w), sfx: 'stamp', out: o1 }));
    [['Meja CLC', people([D.rakyat(), cina(D), india(D)], 110), 330, 'meja CLC'], ['Sistem Ahli', chair(D), 160, 'Sistem Ahli'], ['Sekolah', school(D), 290, 'sekolah'], ['Parti Perikatan', sailboat(D), 260, 'Parti Perikatan']].forEach(([t, s, w, c], i) => S.add(`<div class="card notape" style="height:420px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:${w}px">${s}</div>${mkr(t, 50, NAVY, 'center')}</div>`, { anim: 'pop', x: 60 + i * 455, y: 440, w: 435, at: at(0, c), out: o1 }));
    S.add(door(D, 'MERDEKA', RED, true), { anim: 'zoom', x: 1240, y: 100, w: 520, at: 1 }); S.add(D.star(), { anim: 'pop', x: 1390, y: 400, w: 220, at: 1, d: 0.6, sfx: 'ding' }); S.add(mkr('Perpaduan =', 100, CREAM), { anim: 'fade', x: 110, y: 130, w: 1000, at: 1 }); S.add(slab('ASAS NEGARA KITA', 110), { anim: 'stamp', x: 100, y: 270, w: 1040, at: at(1, 'asas'), rot: -2, sfx: 'stamp' });
    stage(S, 150, 520, 940, 340, { at: 1, d: 0.5 }); row(S, kids(D), { x: 175, step: 220, y: 540, w: 235, at: 1, d: 0.6 });
  },
  // 26 – picture recap
  (S, { D }, at) => {
    const T = ['Idea negara merdeka', 'Jawatankuasa Hubungan Antara Kaum', 'Sistem Ahli', 'Sistem Pendidikan Kebangsaan', 'Parti politik']; T.forEach((t, k) => K.recap(S, k, `7.${k + 1}`, t, k === 4));
    const st = (k, items, o = {}) => strip(S, items, { fs: 52, num: false, from: k, out: k < 4 ? O(k + 1) : undefined, ...o });
    st(0, [[D.globe(), 280, '<b>Melayu Raya</b><br>KMM dan PKMM', at(0, 'Melayu Raya')], [ulama(D), 230, '<b>Negara Islam</b><br>Hizbul Muslimin dan PAS', at(0, 'negara Islam'), 'gold'], [onn(D), 230, '<b>Tanah Melayu untuk Malayan</b><br>IMP', at(0, 'Tanah Melayu')]]);
    st(1, [[calendar(D, 'JAN', '1949'), 300, '<b>CLC</b> ditubuhkan', at(1, 'CLC')], [thur(D), 230, '<b>E.E.C. Thuraisingham</b><br>pengerusi', at(1, 'E.E.C'), 'gold'], [crate(D, 'RIDA'), 330, '<b>RIDA</b>, 1950', at(1, 'RIDA')]]);
    st(2, [[calendar(D, 'APR', '1951'), 300, 'hingga <b>Jun 1955</b>', at(2, 'April')], [chair(D), 260, 'Bertaraf <b>“Menteri”</b>', at(2, 'bertaraf'), 'gold'], [people([D.rakyat(), cina(D), india(D)], 160), 480, '<b>Melatih</b> orang tempatan', at(2, 'melatih')]]);
    st(3, [[doc(D, 'BARNES', { seal: '1951' }), 200, '<b>Barnes</b><br>1951', at(3, 'Barnes')], [doc(D, 'FENN-WU', { seal: '1951' }), 200, '<b>Fenn-Wu</b><br>1951', at(3, 'Fenn-Wu')], [doc(D, 'ORDINAN', { seal: '1952' }), 200, '<b>Ordinan Pelajaran</b><br>1952', at(3, 'Ordinan')], [doc(D, 'WOODHEAD', { seal: '1955' }), 200, '<b>Woodhead</b><br>1955', at(3, 'Woodhead')], [doc(D, 'RAZAK', { seal: '1956' }), 200, '<b>Penyata Razak</b><br>1956', at(3, 'Penyata Razak'), 'gold']], { fs: 44 });
    st(4, [[K.flag(D, RED, 'PARTI'), 300, '<b>Banyak parti</b> ditubuhkan', at(4, 'banyak')], [hall(D, 'KONVENSYEN'), 440, '<b>Persidangan</b> dan <b>Konvensyen</b> Kebangsaan, 1954', at(4, 'Persidangan')], [sailboat(D), 380, '<b>Parti Perikatan</b><br>Oktober 1954', at(4, 'Parti Perikatan'), 'gold']]);
  },
  // 27 – people to remember
  (S, { D }, at) => {
    head(S, 'Tokoh <span class="red">wajib ingat</span>');
    [["Dato' Onn Jaafar", 'Pengasas UMNO dan IMP', onn(D), 'Tokoh'], ['E.E.C. Thuraisingham', 'Pengerusi CLC', thur(D), 'Thuraisingham'], ['Tan Cheng Lock', 'Pemimpin MCA', tcl(D), 'Tan Cheng'], ["Dato' Abdul Razak", 'Pengerusi Jawatankuasa Pelajaran 1956', razak(D), "Dato' Abdul"]].forEach(([n, t, p, w], i) => S.add(`<div class="card notape ${i % 2 ? 'gold' : ''}" style="height:640px;box-sizing:border-box;padding:18px 14px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="width:270px">${p}</div>${mkr(n, 50, NAVY, 'center')}<div style="height:130px;display:flex;align-items:center">${body(`<b class="red">${t}</b>`, 46, 'center')}</div></div>`, { anim: 'pop', x: 60 + i * 455, y: 215, w: 435, at: at(0, w) })); S.illus({ x: 1700, y: 125, at: 0 });
  },
  // 28 – teaser
  (S, { D }, at) => {
    stage(S, 80, 130, 840, 720, { ...NOW }); S.add(ballot(D), { anim: 'zoom', x: 330, y: 170, w: 350, at: at(0, 'mengundi') }); row(S, kids(D), { x: 110, step: 190, y: 530, w: 215, at: 0, d: 0.1 });
    S.add(mkr('Rakyat sudah bersatu.', 74, CREAM, 'center'), { ...NOW, x: 960, y: 140, w: 900 }); S.add(slab('KALI PERTAMA<br>MENGUNDI!', 110), { anim: 'stamp', x: 990, y: 290, w: 850, at: at(0, 'mengundi'), rot: -2, sfx: 'stamp' });
    S.add(mkr('Bab 8: Pilihan Raya', 80, GOLD, 'center'), { anim: 'pop', x: 960, y: 690, w: 900, at: at(0, 'Bab 8') });
  },
];
// group of protesters used in the Fenn-Wu scene
function row1(D) { return people([cina(D, { mood: 'sad', pose: 'up' }), cina(D, { mood: 'sad' }), D.person({ hat: 'hair', shirt: PAPER, pants: NAVY, mood: 'sad' })], 200, -30); }
export const OPT = { 0: { bg: 'navy', chrome: false, transition: 'none' }, 1: { bg: 'dots', transition: 'wipe' }, 4: { bg: 'dots' }, 6: { bg: 'dots' }, 9: { bg: 'dots' }, 13: { bg: 'dots' }, 17: { bg: 'lined' }, 19: { bg: 'dots' }, 22: { bg: 'dots' }, 25: { bg: 'navy', chrome: false, transition: 'zoom' }, 27: { bg: 'dots' }, 28: { bg: 'navy', chrome: false, transition: 'zoom' } };
