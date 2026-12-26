// Bab 6 full chapter, version 2: native 16:9 drawings, one function per scene of b6v2_script.js (same order).
import * as K from './v2kit.js';
import { quizPair, strip, calendar, road, longTable, hall, newspaper, idCard, shop, lock, envoy, door, doc, sign, chair, letter } from './widelib.js';
import { officer, crate, banner, medcross } from './b4lib.js';
import { soldier, police, gerila, redStar, icCard, kampungBaru, hut, balai, train, rubberTree, dredge, radio, leaflet, wire, clock } from './b6lib.js';
import { school, sailboat } from './b7lib.js';
const { NAVY, GOLD, RED, PAPER, CREAM, GREY, WOOD, NOW, MALAYA, ALL, head, mkr, pill, body, card, bubble, num, slab, row, who, line, stack, steps, vsplit } = K;
const O = (k) => ({ at: k, d: -0.15 });
const boss = (D, o = {}) => D.person({ hat: 'chinese', hatColor: GREY, shirt: RED, pants: NAVY, ...o });
const tunku = (D, o = {}) => D.person({ hat: 'songkok', shirt: PAPER, samping: GOLD, ...o });
const tcl = (D, o = {}) => D.person({ hat: 'hair', shirt: PAPER, pants: NAVY, ...o });
const asli = (D, o = {}) => D.person({ hat: 'hair', shirt: '#5E7D3A', pants: NAVY, prop: 'spear', ...o });
const STEP9 = ['Undang-Undang Darurat', 'Pasukan keselamatan', 'Kad pengenalan', 'Rancangan Briggs', 'Tawaran pengampunan', 'Bulan Rakyat Melawan Penjahat', 'Perintah berkurung', 'Perang saraf', 'Rundingan Baling'];
const step = (S, n, cue = 0, out) => { S.add(`<div style="display:flex;align-items:center;gap:22px;white-space:nowrap"><span style="font-family:Marker;font-size:112px;line-height:1;color:${RED}">${n}</span>${mkr(STEP9[n - 1], n === 6 ? 50 : 60)}</div>`, { anim: 'wipe', x: 110, y: 92, w: 1080, at: cue, d: -0.25, sfx: false, out }); steps(S, 9, n, cue || 'start', { d: 0, out }); };
const road12 = (D, d) => road(D, d);
const mal = (S, o = {}) => S.map({ bounds: MALAYA, w: 700 }, { x: 80, y: 100, w: 690, at: 'start', d: -0.1, dur: 1.2, ...o });

export const DRAW = [
  // 0 – hook: 12 calendars, the money, guns are not enough
  (S, { D }, at) => {
    const out = O(1);
    S.add(`<div style="font-family:Marker;font-size:330px;line-height:1;color:${GOLD};white-space:nowrap">12 <span style="font-size:190px;color:${CREAM}">TAHUN</span></div>`, { ...NOW, x: 110, y: 100, w: 1100, out });
    S.add(soldier(D), { ...NOW, x: 1290, y: 120, w: 400, out }); S.add(K.fire(), { ...NOW, x: 1650, y: 400, w: 190, out });
    S.add(mkr('1948 – 1960', 84, CREAM), { ...NOW, x: 120, y: 440, w: 800, out });
    S.add(K.moneybag(D), { anim: 'pop', x: 110, y: 590, w: 260, at: at(0, '300 ribu'), out });
    S.add(slab('$300 ribu sehari', 100), { anim: 'stamp', x: 400, y: 640, w: 900, at: at(0, '300 ribu', 0.02), rot: -2, sfx: 'stamp', out });
    S.add(D.cross(), { anim: 'stamp', x: 1330, y: 230, w: 400, at: at(0, 'tidak cukup'), out });
    S.illus({ x: 1440, y: 830, ...NOW, out });
    S.add(mkr('Apakah yang akhirnya', 110, CREAM, 'center'), { anim: 'pop', x: 100, y: 190, w: 1720, at: 1, out: O(2) });
    S.add(slab('mengalahkan komunis?', 128), { anim: 'stamp', x: 210, y: 370, w: 1500, at: at(1, 'mengalahkan'), rot: -2, sfx: 'stamp', out: O(2) });
    K.stage(S, 490, 595, 940, 285, { at: 1, d: 0.4, out: O(2) }); [soldier(D), D.rakyat(), D.wanita(), D.petani(), officer(D)].forEach((p, i) => S.add(p, { anim: 'slideU', x: 520 + i * 180, y: 610, w: 190, at: 1, d: 0.5 + i * 0.1, sfx: false, out: O(2) }));
    S.add(D.question(GOLD), { anim: 'pop', x: 230, y: 610, w: 170, at: 1, d: 0.9, out: O(2) }); S.add(D.question(GOLD), { anim: 'pop', x: 1530, y: 610, w: 170, at: 1, d: 1, sfx: false, out: O(2) });
    S.add(D.burst(), { anim: 'fade', x: 360, y: -100, w: 1200, at: 2, sfx: false, cls: 'burst', out: O(3) });
    S.add(slab('DARURAT', 230), { anim: 'stamp', x: 340, y: 250, w: 1240, at: at(2, 'Darurat'), rot: -2, sfx: 'stamp', out: O(3) });
    S.add(mkr('Bab 6: Ancaman Komunis dan Perisytiharan Darurat', 58, GOLD, 'center'), { anim: 'fade', x: 100, y: 660, w: 1720, at: at(2, 'Bab 6'), out: O(3) });
    S.add(mkr('Kira markah anda!', 110, GOLD, 'center'), { anim: 'pop', x: 100, y: 130, w: 1720, at: 3 });
    for (let i = 0; i < 10; i++) S.add(`<div style="width:134px;height:134px;box-sizing:border-box;border-radius:50%;background:${CREAM};border:8px solid ${GOLD};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:66px;color:${NAVY}">${i + 1}</div>`, { anim: 'pop', x: 120 + i * 171, y: 360, w: 134, at: at(3, 'sepuluh'), d: i * 0.07, sfx: i % 3 ? false : 'pop' });
    S.add(mkr('10 soalan kuiz sepanjang video ini', 76, CREAM, 'center'), { anim: 'wipe', x: 100, y: 600, w: 1720, at: at(3, 'kuiz') });
  },
  // 1 – road 1948-1960
  (S, { D }, at) => {
    head(S, 'Jalan <span class="red">Darurat 1948–1960</span>');
    S.svg(road(D, 'M-40 620 C 40 620 110 560 190 560'), { ...NOW, x: 0, y: 0, w: 1920, sfx: false });
    const P = [[190, 560], [480, 660], [770, 540], [1040, 660], [1300, 530], [1560, 650], [1770, 470]];
    const T = [['1948', 'Darurat · PKM diharamkan · kad pengenalan', at(0, '1948')], ['1949', 'MCA ditubuhkan', at(0, '1949')], ['1950', 'Rancangan Briggs', at(1, '1950')], ['1951', 'Gurney dibunuh', at(1, '1951')], ['1952', 'Perang saraf', at(2, '1952')], ['1955', 'Rundingan Baling', at(2, '1955')], ['1960', 'Darurat<br>tamat!', at(2, '1960')]];
    const IC = [soldier(D), hall(D, 'MCA'), kampungBaru(D), D.cross(), D.heart(), longTable(D), D.star()], IW = [170, 230, 280, 130, 150, 190, 200];
    P.forEach(([x, y], i) => {
      const [yr, t, c] = T[i], up = y < 620;
      if (i) { const [a, b] = P[i - 1]; S.svg(road(D, `M${a} ${b} C ${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`), { x: 0, y: 0, w: 1920, at: c, d: -0.35, dur: 0.6, sfx: 'pencil', z: 1 }); }
      S.add(`<div style="width:58px;height:58px;border-radius:50%;background:${i === 6 ? GOLD : RED};border:7px solid ${NAVY}"></div>`, { anim: 'pop', x: x - 36, y: y - 36, w: 72, at: c, z: 4 });
      S.add(pill(yr, 46), { anim: 'pop', x: x - 110, y: y + (up ? 44 : 44), w: 220, at: c, d: 0.05, sfx: false, z: 4 });
      S.add(body(t, 38, 'center'), { anim: 'fade', x: i === 6 ? 1710 : x - 140, y: y + 138, w: i === 6 ? 150 : 280, at: c, d: 0.2, sfx: false, z: 4 });
      S.add(IC[i], { anim: 'pop', x: Math.min(x - IW[i] / 2, 1850 - IW[i]), y: y - (i === 0 ? 290 : i === 1 ? 215 : i === 5 ? 100 : i === 6 ? 240 : 185), w: IW[i], at: c, d: 0.15, sfx: false, z: 4 });
    });
  },
  // 2 – 6.1 what is communism
  (S, { D }, at) => {
    const o1 = O(1);
    S.add(who(D.person({ hat: 'hair', shirt: NAVY, mood: 'normal' }), 'KARL MARX', '', 300, 46), { anim: 'slideU', x: 100, y: 180, w: 420, at: at(0, 'Karl'), out: o1 });
    S.add(who(D.person({ hat: 'hair', shirt: '#3F5DA8' }), 'FRIEDRICH ENGELS', '', 300, 46), { anim: 'slideU', x: 540, y: 180, w: 420, at: at(0, 'Friedrich'), out: o1 });
    S.add(D.book('COMMUNIST|MANIFESTO', RED, { size: 17 }), { anim: 'pop', x: 1010, y: 210, w: 380, at: at(0, 'Communist'), sfx: 'pop', out: o1 }); S.add(D.book('DAS|KAPITAL', NAVY, { size: 24 }), { anim: 'pop', x: 1430, y: 210, w: 380, at: at(0, 'Das Kapital'), sfx: 'pop', out: o1 });
    S.add(mkr('Pengasas <span class="red">komunisme</span>', 70, NAVY, 'center'), { anim: 'wipe', x: 980, y: 740, w: 860, at: at(0, 'penulis'), out: o1 }); S.illus({ x: 120, y: 160, at: 0, out: o1 });
    S.add(mkr('Komunisme = <span class="red">fahaman politik</span>', 78), { anim: 'wipe', x: 110, y: 110, w: 1700, at: 1 });
    S.add(hall(D, 'NEGARA'), { anim: 'pop', x: 660, y: 240, w: 560, at: at(1, 'ekonomi') });
    [[crate(D, 'BARANG'), 110, 300, 230], [shop(D, 'KEDAI'), 400, 260, 190], [K.lorry(D), 1290, 320, 280], [dredge(D), 1590, 330, 250]].forEach(([s, x, y, w], i) => S.add(s, { anim: 'pop', x, y, w, at: at(1, 'ekonomi'), d: 0.2 + i * 0.2 }));
    S.add(card(mkr('Ekonomi dan barang pengguna <span class="red">milik negara</span>', 62, NAVY, 'center'), { color: 'gold' }), { anim: 'stamp', x: 230, y: 670, w: 1460, at: at(1, 'milik negara'), out: { at: at(1, 'Pengaruhnya'), d: 0 } });
    S.add(card(mkr('Dari <span class="red">CHINA</span>', 78, NAVY, 'center')), { anim: 'slideL', x: 150, y: 680, w: 760, at: at(1, 'China dan') }); S.add(card(mkr('Dari <span class="red">INDONESIA</span>', 78, NAVY, 'center')), { anim: 'slideR', x: 1010, y: 680, w: 760, at: at(1, 'Indonesia') });
  },
  // 3 – the China route
  (S, { D }, at) => {
    const o1 = O(2), m = mal(S, { out: o1 });
    S.add(mkr('Pengaruh dari <span class="red">CHINA</span>', 76), { anim: 'wipe', x: 860, y: 104, w: 1000, at: 0, d: -0.2, out: o1 });
    S.add(sailboat(D), { anim: 'slideR', x: 1540, y: 200, w: 300, at: at(0, '1920'), out: O(1) });
    S.add(card(`${mkr('Awal 1920-an', 52, RED)}${body('Cawangan <b>Parti Kuomintang (KMT)</b>', 50)}`), { anim: 'slideR', x: 860, y: 250, w: 640, at: at(0, 'Parti'), out: o1 });
    [['Muar', 102.57, 2.04], ['Melaka', 102.25, 2.25], ['Seremban', 101.94, 2.75], ['Klang', 101.42, 2.98], ['Kuala Lumpur', 101.7, 3.2], ['Sungai Petani', 100.49, 5.65]].forEach(([n, lo, la], i) => {
      S.pin(m, lo, la, '', { at: at(1, n), sfx: i % 2 ? 'pop' : false, out: o1 });
      S.add(card(mkr(n, 48, NAVY, 'center'), { color: i % 2 ? 'gold' : '' }), { anim: 'pop', x: 860 + (i % 2) * 500, y: 490 + Math.floor(i / 2) * 128, w: 470, at: at(1, n), sfx: false, out: o1 });
    });
    S.add(pill('Menjelang 1924', 42), { anim: 'pop', x: 1500, y: 330, w: 370, at: 1, out: o1 });
    S.add(school(D), { anim: 'pop', x: 130, y: 230, w: 680, at: at(2, 'Main School'), out: O(3) });
    S.add(card(`${mkr('MAIN SCHOOL', 84, RED)}<div style="height:14px"></div>${body('bergerak dalam kalangan <b>orang Hailam</b>', 60)}<div style="height:14px"></div>${body('di bawah <span class="hl">Parti Komunis China</span>', 60)}`, { pad: '34px 40px' }), { anim: 'slideR', x: 880, y: 260, w: 960, at: at(2, 'bergerak'), out: O(3) });
    const o4 = undefined, box = (t, s, c) => card(`${mkr(t, 64, c === 'red' || c === 'navy' ? GOLD : NAVY, 'center')}${s ? body(s, 40, 'center', c === 'red' || c === 'navy' ? CREAM : NAVY) : ''}`, { color: c, h: 190 });
    S.add(box('KMT', ''), { anim: 'slideL', x: 100, y: 130, w: 380, at: at(3, 'KMT') }); S.add(box('PKC', 'Parti Komunis China'), { anim: 'slideR', x: 620, y: 130, w: 380, at: at(3, 'PKC') });
    S.add(D.cross(), { anim: 'stamp', x: 485, y: 160, w: 130, at: at(3, 'berpecah') }); S.add(pill('1927', 44), { anim: 'pop', x: 440, y: 330, w: 220, at: at(3, '1927') });
    S.add(D.globe(), { anim: 'zoom', x: 1200, y: 110, w: 260, at: at(3, 'Comintern') }); S.add(mkr('COMINTERN<br><span class="red">Moscow</span>', 64), { anim: 'pop', x: 1480, y: 160, w: 400, at: at(3, 'Moscow'), sfx: false });
    S.arrow(1300, 380, 760, 520, { at: at(3, 'penubuhan'), color: RED }); S.add(box('PARTI KOMUNIS NANYANG', '1928', ''), { anim: 'pop', x: 180, y: 540, w: 860, at: at(3, 'Parti Komunis') });
    S.stamp('GAGAL', { x: 480, y: 740, w: 340, at: at(4, 'gagal'), fs: 80 });
    S.arrow(1420, 380, 1470, 520, { at: at(4, 'Comintern'), color: RED }); S.add(box('PKM', 'Parti Komunis Malaya', 'gold'), { anim: 'stamp', x: 1200, y: 540, w: 560, at: at(4, 'PKM'), sfx: 'stamp' });
  },
  // 4 – the Indonesia route
  (S, { D }, at) => {
    const m = S.map({ bounds: [[98.6, -9.2], [115.2, 7.2]], w: 780 }, { x: 70, y: 104, w: 770, at: 'start', d: -0.1, dur: 1.2 });
    const [jx, jy] = m(110.2, -7.3), [kx, ky] = m(101, 5);
    S.add(mkr('Pengaruh dari <span class="red">INDONESIA</span>', 72), { anim: 'wipe', x: 900, y: 104, w: 960, at: 0, d: -0.2 });
    S.pin(m, 110.2, -7.3, 'Jawa', { at: 0, size: 1.2, fs: 46 }); S.arrow(jx, jy - 60, kx + 40, ky + 60, { at: at(0, 'menyebarkan'), color: RED, bend: -0.25, dur: 1 });
    S.add(who(D.person({ hat: 'songkok', shirt: PAPER }), 'TAN MALAKA', '', 180, 36), { anim: 'slideU', x: 900, y: 200, w: 290, at: at(0, 'Tan Malaka') }); S.add(who(D.person({ hat: 'songkok', shirt: '#3F5DA8' }), 'ALIMIN', '', 180, 36), { anim: 'slideU', x: 1200, y: 200, w: 290, at: at(0, 'Alimin') });
    S.add(pill('1920', 56), { anim: 'pop', x: 1530, y: 230, w: 300, at: at(0, '1920') });
    ['Seberang Perai', 'Pulau Pinang', 'Perak Utara', 'Kedah'].forEach((t, i) => S.add(pill(t, 30), { anim: 'pop', x: 1500, y: 306 + i * 66, w: 350, at: at(0, t), sfx: i % 2 ? false : 'pop' }));
    S.add(line(K.flag(D, RED, 'PKI'), 150, '<b>1926:</b> PKI gagal menguasai Jawa, lalu membuka <span class="hl">cawangan di Tanah Melayu</span>', 44, { h: 150 }), { anim: 'slideR', x: 890, y: 575, w: 960, at: at(1, 'PKI') });
    S.add(card(`<div style="display:flex;align-items:center;gap:20px"><div style="width:86px;flex:none">${D.rakyat()}</div><div style="width:86px;flex:none">${D.cross()}</div>${mkr('Orang Melayu menolak:<br><span class="red">komunis guna kekerasan</span>', 48)}</div>`, { color: 'gold', h: 150 }), { anim: 'stamp', x: 890, y: 740, w: 960, at: at(2, 'orang Melayu'), sfx: 'stamp' });
    S.illus({ x: 1505, y: 180, at: at(0, 'Tan Malaka') });
  },
  // 5 – PKM is born in Kuala Pilah
  (S, { D }, at) => {
    const m = mal(S);
    S.pin(m, 102.25, 2.74, '', { at: at(0, 'Kuala Pilah'), size: 2.1, sfx: 'ding' });
    S.add(slab('PKM DITUBUHKAN', 84), { anim: 'stamp', x: 850, y: 110, w: 1000, at: at(0, 'ditubuhkan'), rot: -1, sfx: 'stamp' });
    S.add(calendar(D, '30', 'APRIL 1930'), { anim: 'pop', x: 860, y: 280, w: 290, at: at(0, '30 April') });
    S.add(card(`${mkr('KUALA PILAH', 80, RED)}${body('Negeri Sembilan', 54)}`), { anim: 'slideR', x: 1190, y: 330, w: 660, at: at(0, 'Kuala Pilah') });
    [[D.rakyat(), 84, 'Kesatuan<br>sekerja', at(1, 'kesatuan')], [doc(D, 'PERTUBUHAN', { fs: 50 }), 100, 'Pertubuhan', at(1, 'pertubuhan')], [newspaper(D, 'AKHBAR'), 100, 'Akhbar', at(1, 'akhbar')], [school(D), 150, 'Sekolah<br>Cina', at(1, 'sekolah')]].forEach(([s, w, t, c], i) => {
      S.add(`<div class="card notape" style="height:260px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:${w}px">${s}</div>${mkr(t, 38, NAVY, 'center')}</div>`, { anim: 'pop', x: 850 + i * 254, y: 610, w: 238, at: c });
    });
  },
  // 6 – Japanese years and the power vacuum
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, 'Semasa <span class="red">pendudukan Jepun</span>', { out: o1 });
    S.add(who(boss(D), 'PKM', '', 300, 60), { anim: 'slideL', x: 90, y: 200, w: 420, at: at(0, 'PKM'), out: o1 }); S.add(who(officer(D), 'BRITISH', '', 300, 60), { anim: 'slideR', x: 1410, y: 200, w: 420, at: at(0, 'British'), out: o1 });
    S.add(slab('MPAJA · 1942', 96, GOLD), { anim: 'stamp', x: 570, y: 210, w: 780, at: at(0, 'MPAJA'), rot: -1, sfx: 'stamp', out: o1 });
    S.arrow(1390, 480, 540, 480, { at: at(0, 'Mereka'), color: RED, dur: 1, out: o1 });
    [[crate(D, 'SENJATA'), 'senjata', 'Senjata'], [D.shield(), 'latihan', 'Latihan'], [K.lorry(D), 'bekalan', 'Bekalan']].forEach(([s, w, t], i) => S.add(`<div style="width:${[230, 170, 260][i]}px;margin:0 auto">${s}</div>${mkr(t, 50, NAVY, 'center')}`, { anim: 'pop', x: 560 + i * 270, y: 530, w: 270, at: at(0, w), out: o1 }));
    // vacuum: the empty chair of government
    head(S, 'Jepun menyerah… British <span class="red">lewat kembali</span>', { at: 1, d: 0, out: o2 });
    S.add(chair(D), { anim: 'zoom', x: 750, y: 240, w: 420, at: at(1, 'British'), out: o2 });
    S.add(D.ship(), { anim: 'slideR', x: 1420, y: 330, w: 420, at: at(1, 'lewat'), out: o2 }); S.add(clock(D), { anim: 'pop', x: 1290, y: 210, w: 190, at: at(1, 'lewat', 0.03), out: o2 });
    S.add(slab('KEKOSONGAN POLITIK', 84), { anim: 'stamp', x: 420, y: 710, w: 1080, at: at(1, 'Kekosongan'), rot: -1, sfx: 'stamp', z: 5, out: o2 });
    S.add(who(boss(D), 'PKM', '', 250, 50), { anim: 'slideL', x: 120, y: 280, w: 340, at: at(1, 'peluang'), out: o2 }); S.arrow(450, 460, 740, 460, { at: at(1, 'PKM'), color: RED, out: o2 });
    // Bintang Tiga
    head(S, 'Selepas Jepun kalah: <span class="red">Bintang Tiga</span>', { at: 2, d: 0 });
    [0, 1, 2].forEach((i) => S.add(redStar(), { anim: 'pop', x: 140 + i * 180, y: 220, w: 170, at: at(2, 'Bintang Tiga'), d: i * 0.1, sfx: i ? false : 'pop' }));
    S.add(row3(D), { anim: 'slideU', x: 110, y: 420, w: 620, at: at(2, 'melakukan') }); S.add(slab('KEKEJAMAN', 80), { anim: 'stamp', x: 130, y: 740, w: 580, at: at(2, 'kekejaman'), sfx: 'stamp', rot: -2 });
    S.add(calendar(D, '1', 'DIS 1945'), { anim: 'pop', x: 860, y: 230, w: 330, at: at(2, '1 Disember') }); S.add(mkr('MPAJA<br><span class="red">dibubarkan</span>', 90), { anim: 'wipe', x: 1240, y: 290, w: 620, at: at(2, 'dibubarkan') });
    S.add(card(mkr('Tetapi PKM <span class="red">dibenarkan</span><br>bergerak secara sah', 66, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 850, y: 640, w: 1000, at: at(2, 'tetapi') });
  },
  // 7 – infiltrating the unions
  (S, { D }, at) => {
    const o1 = O(2);
    head(S, 'PKM <span class="red">menyusup masuk</span>', { out: o1 });
    S.add(hall(D, 'PMFTU'), { anim: 'pop', x: 110, y: 230, w: 640, at: at(0, 'PMFTU'), out: o1 }); S.add(boss(D), { anim: 'slideL', x: 345, y: 470, w: 170, at: at(0, 'PMFTU'), d: 0.4, z: 5, out: o1 });
    S.add(pill('Dis 1947 – Mei 1948', 46), { anim: 'pop', x: 170, y: 740, w: 520, at: at(0, 'Disember'), out: o1 });
    S.add(num('335', 330, RED, 'center'), { anim: 'pop', x: 830, y: 200, w: 1000, at: at(0, '335'), sfx: 'ding', out: o1 }); S.add(mkr('kesatuan sekerja dikuasai', 64, NAVY, 'center'), { anim: 'wipe', x: 830, y: 530, w: 1000, at: at(0, 'kesatuan'), out: o1 });
    ['PKMM', 'MDU', 'PUTERA-AMCJA'].forEach((t, i) => S.add(card(`${mkr(t, i === 2 ? 34 : 60, NAVY, 'center')}`, { color: i % 2 ? '' : 'gold', h: 150 }), { anim: 'pop', x: 830 + i * 340, y: 690, w: 320, at: at(1, t), out: o1 }));
    S.add(officer(D, { pose: 'present' }), { anim: 'slideL', x: 90, y: 180, w: 460, at: 2 }); S.add(mkr('British <span class="red">bertindak!</span>', 88), { anim: 'wipe', x: 640, y: 110, w: 1200, at: 2 });
    S.add(line(doc(D, 'TRADE UNION|ORDINANCE', { fs: 42, seal: '1948' }), 200, '<b>Trade Union Ordinance 1948</b><br>menyekat pengaruh komunis dalam <span class="hl">kesatuan sekerja</span>', 54), { anim: 'slideR', x: 620, y: 260, w: 1230, at: at(2, 'Trade') });
    S.add(slab('PKM DIHARAMKAN', 128), { anim: 'stamp', x: 620, y: 620, w: 1210, at: at(2, 'PKM diharamkan'), rot: -2, sfx: 'stamp' }); S.illus({ x: 230, y: 830, at: 2 });
  },
  // 8
  (S, { D }) => quizPair(S, D, 1, 1, [['Di manakah PKM ditubuhkan pada 1930?', 'Kuala Pilah, Negeri Sembilan', ['Kuala Lumpur', 'Kuala Pilah, Negeri Sembilan', 'Sungai Siput, Perak']], ['Siapakah yang mengarahkan penubuhan Parti Komunis Nanyang?', 'Comintern', ['Comintern', 'British', 'PMFTU']]]),

  // 9 – 6.2 three targets on fire
  (S, { D }, at) => {
    [[dredge(D), 520, 'LOMBONG', at(0, 'Lombong')], [train(D), 540, 'LANDASAN', at(0, 'Landasan')], [balai(D), 500, 'BALAI POLIS', at(0, 'Balai')]].forEach(([s, w, t, c], i) => {
      const x = 60 + i * 610;
      S.add(s, { anim: 'pop', x: x + (580 - w) / 2, y: 250, w, at: c, d: -0.15 }); S.add(i === 1 ? K.boom(D) : K.fire(), { anim: 'pop', x: x + (i === 1 ? 180 : 210), y: i === 1 ? 160 : 130, w: i === 1 ? 260 : 170, at: c, d: 0.35, sfx: i === 1 ? 'boom' : 'pop', wob: { a: 3, f: 1.2 } });
      S.add(mkr(t, 60, RED, 'center'), { anim: 'fade', x, y: 610, w: 580, at: c, sfx: false });
    });
    S.add(slab('ANCAMAN KOMUNIS', 110), { anim: 'stamp', x: 320, y: 710, w: 1280, at: at(1, 'ancaman'), rot: -1, sfx: 'stamp' });
  },
  // 10 – Calcutta
  (S, { D }, at) => {
    const o1 = O(2);
    head(S, 'Dua persidangan di <span class="red">Calcutta, India · 1948</span>', { fs: 60, out: o1 });
    S.add(D.globe(), { anim: 'zoom', x: 90, y: 240, w: 440, at: at(0, 'Gerakan'), out: o1 }); S.add(mkr('Gerakan Komunis<br>Antarabangsa', 50, NAVY, 'center'), { anim: 'fade', x: 80, y: 710, w: 460, at: at(0, 'Gerakan'), d: 0.2, out: o1 });
    const conf = (m, t) => `<div class="card notape" style="height:360px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:280px">${hall(D, 'CALCUTTA')}</div>${mkr(m, 52, RED, 'center')}${mkr(t, 33, NAVY, 'center')}</div>`;
    S.add(conf('FEBRUARI', 'Kongres Belia Asia'), { anim: 'pop', x: 610, y: 210, w: 600, at: at(1, 'Kongres'), out: o1 }); S.add(conf('MAC', 'Persidangan Parti Komunis India'), { anim: 'pop', x: 1250, y: 210, w: 600, at: at(1, 'Persidangan'), out: o1 });
    S.add(line(K.speaker(D), 170, 'Pengikut komunis digesa <span class="hlr">menentang imperialis</span>', 58, { h: 220 }), { anim: 'slideU', x: 610, y: 620, w: 1240, at: at(1, 'Pengikut'), out: o1 });
    S.add(boss(D, { pose: 'present' }), { anim: 'slideL', x: 120, y: 170, w: 460, at: 2 }); S.add(mkr('Keputusan PKM', 84), { anim: 'wipe', x: 680, y: 120, w: 1100, at: at(2, 'PKM') });
    S.add(slab('PERJUANGAN<br>BERSENJATA', 124), { anim: 'stamp', x: 680, y: 250, w: 1100, at: at(2, 'perjuangan'), rot: -2, sfx: 'stamp' });
    S.add(card(`${body('Matlamat:', 46)}${mkr('Republik Komunis di Tanah Melayu', 62, RED)}`, { color: 'gold' }), { anim: 'slideU', x: 680, y: 640, w: 1160, at: at(2, 'Republik') }); S.tag('PKM', '', { x: 250, y: 790, w: 220, at: 2, d: 0.2 });
  },
  // 11 – Sungai Siput
  (S, { D }, at) => {
    const m = mal(S);
    S.pin(m, 101.07, 4.82, '', { at: at(0, 'Sungai Siput'), size: 1.9, sfx: 'stamp' }); S.add(calendar(D, '16', 'JUN 1948'), { anim: 'pop', x: 850, y: 110, w: 260, at: at(0, '16 Jun') });
    S.add(card(`${mkr('SUNGAI SIPUT', 84, RED)}${body('Perak: tiga pengurus ladang Eropah <b>dibunuh</b>', 48)}`), { anim: 'slideR', x: 1140, y: 120, w: 720, at: at(0, 'tiga') });
    const man = (n) => who(D.person({ hat: 'straw', shirt: PAPER, pants: WOOD, mood: 'sad' }), n, '', 190, 32);
    [['ARTHUR WALKER', 'Arthur'], ['JOHN ALLISON', 'John'], ['IAN CRISTIAN', 'pembantunya']].forEach(([n, w], i) => S.add(man(n), { anim: 'slideU', x: 850 + i * 345, y: 400, w: 310, at: at(1, w) }));
    S.add(card(mkr('Ladang Ephil', 36, RED, 'center'), { color: 'gold', pad: '10px' }), { anim: 'pop', x: 850, y: 740, w: 315, at: at(1, 'Ladang Ephil') }); S.add(card(mkr('Ladang Phin Soon', 46, RED, 'center'), { color: 'gold', pad: '10px' }), { anim: 'pop', x: 1195, y: 740, w: 660, at: at(1, 'Ladang Phin Soon') });
    S.illus({ x: 1700, y: 365, at: at(1, 'Arthur') });
  },
  // 12 – three days
  (S, { D }, at) => {
    const m = mal(S), ring = (lo, la, w, c, o = {}) => { const [x, y] = m(lo, la); S.add(`<div style="width:${w}px;height:${w}px;border-radius:50%;background:rgba(201,52,54,.42);border:6px solid ${RED};box-sizing:border-box"></div>`, { anim: 'zoom', x: x - w / 2, y: y - w / 2, w, at: c, ...o }); };
    ring(101.0, 4.75, 90, at(0, 'Perak')); ring(103.3, 2.0, 90, at(0, 'Johor')); ring(101.0, 4.75, 210, at(1, 'seluruh')); ring(103.4, 1.95, 220, at(1, 'Johor'));
    ring(102.1, 3.9, 610, at(2, 'seluruh'), { sfx: 'boom' });
    S.add(officer(D, { pose: 'present' }), { anim: 'slideU', x: 850, y: 100, w: 230, at: at(0, 'Sir Edward') }); S.tag('SIR EDWARD GENT', 'Pesuruhjaya Tinggi British', { x: 1090, y: 150, w: 420, at: at(0, 'Sir Edward') }); S.illus({ x: 1100, y: 320, at: at(0, 'Sir Edward') });
    S.add(slab('DARURAT!', 74), { anim: 'stamp', x: 1490, y: 170, w: 370, at: at(0, 'darurat'), rot: -3, sfx: 'stamp' });
    [['16 JUN', 'Kawasan tertentu di Perak dan Johor', at(0, 'kawasan'), ''], ['17 JUN', 'Seluruh Perak dan Johor', at(1, '17 Jun'), ''], ['18 JUN', 'SELURUH TANAH MELAYU', at(2, '18 Jun'), 'gold']].forEach(([a, b, c, k], i) => S.add(card(`<div style="display:flex;align-items:center;gap:30px;white-space:nowrap">${mkr(a, 70, RED)}<div>${i === 2 ? mkr(b, 46) : body(b, 46)}</div></div>`, { color: k, h: 142 }), { anim: 'slideR', x: 850, y: 400 + i * 160, w: 1010, at: c }));
  },
  // 13 – action 1: economy
  (S, { D }, at) => {
    const o1 = { at: at(1, 'Dari 1948'), d: -0.1 };
    head(S, '<span class="red">Tindakan 1:</span> Lumpuhkan ekonomi', { at: at(0, 'Tindakan'), d: 0 });
    S.add(card(`${mkr('MATLAMAT', 54, RED)}${body('Cetuskan <b>huru-hara</b> supaya rakyat <span class="hl">hilang keyakinan terhadap British</span>', 60)}`, { pad: '30px 40px' }), { anim: 'pop', x: 620, y: 260, w: 1200, at: 0, out: O(1) });
    row(S, [D.rakyat({ mood: 'sad' }), D.wanita({ mood: 'sad' })], { x: 90, step: 230, y: 230, w: 260, at: at(0, 'rakyat'), out: O(1) });
    S.add(officer(D, { mood: 'sad' }), { anim: 'slideU', x: 1420, y: 520, w: 210, at: at(0, 'British'), out: O(1) }); S.add(D.question(RED), { anim: 'pop', x: 1650, y: 560, w: 110, at: at(0, 'British'), d: 0.3, out: O(1) });
    S.add(dredge(D), { anim: 'pop', x: 110, y: 260, w: 760, at: at(1, 'Lombong'), out: o1 }); S.add(mkr('Lombong bijih timah', 58, NAVY, 'center'), { anim: 'fade', x: 110, y: 790, w: 760, at: at(1, 'Lombong'), sfx: false, out: o1 });
    [0, 1, 2].forEach((i) => S.add(rubberTree(D), { anim: 'pop', x: 990 + i * 285, y: 270, w: 300, at: at(1, 'ladang'), d: i * 0.12, sfx: i ? false : 'pop', out: o1 })); S.add(mkr('Ladang getah', 58, NAVY, 'center'), { anim: 'fade', x: 990, y: 790, w: 860, at: at(1, 'ladang'), sfx: false, out: o1 });
    S.add(num('80', 320, RED, 'center'), { anim: 'pop', x: 90, y: 190, w: 560, at: at(1, 'Dari 1948'), sfx: 'ding' }); S.add(mkr('lombong diserang', 58, NAVY, 'center'), { anim: 'fade', x: 90, y: 510, w: 560, at: at(1, '80 lombong'), sfx: false }); S.add(pill('1948 – 1956', 46), { anim: 'pop', x: 170, y: 590, w: 400, at: at(1, '1956') });
    ['Perak', 'Selangor', 'Negeri Sembilan'].forEach((t, i) => S.add(card(mkr(t, 44, NAVY, 'center'), { pad: '8px' }), { anim: 'pop', x: 160, y: 665 + i * 74, w: 420, at: at(1, t), sfx: false }));
    strip(S, [[rubberTree(D), 130, 'Pokok getah', at(2, 'pokok')], [hall(D, 'KILANG'), 230, 'Kilang', at(2, 'kilang')], [hut(D), 200, 'Rumah asap', at(2, 'rumah')], [shop(D, 'KEDAI'), 130, 'Kedai', at(2, 'kedai')], [school(D), 230, 'Sekolah', at(2, 'sekolah')], [D.petani({ mood: 'sad' }), 105, '<span class="hlr">Pekerja dibunuh</span>', at(2, 'membunuh')]], { cols: 3, x: 720, w: 1130, y: 200, h: 680, num: false, from: at(1, 'Dari 1948') });
  },
  // 14 – action 2: infrastructure
  (S, { D }, at) => {
    head(S, '<span class="red">Tindakan 2:</span> Rosakkan infrastruktur');
    S.add(train(D), { anim: 'slideL', x: 80, y: 210, w: 820, at: at(0, 'landasan'), d: -0.6 }); S.add(K.boom(D, 'BOM!'), { anim: 'pop', x: 660, y: 330, w: 270, at: at(0, 'mengebom'), d: 0.4, sfx: 'boom' }); S.add(mkr('Landasan kereta api', 52, RED, 'center'), { anim: 'fade', x: 80, y: 600, w: 820, at: at(0, 'landasan'), sfx: false });
    S.add(K.lorry(D), { anim: 'slideR', x: 1080, y: 230, w: 620, at: at(0, 'menembak') }); S.add(K.fire(), { anim: 'pop', x: 1240, y: 175, w: 150, at: at(0, 'membakar'), wob: { a: 3, f: 1.2 } }); S.add(mkr('Kenderaan dibakar', 52, RED, 'center'), { anim: 'fade', x: 1040, y: 600, w: 700, at: at(0, 'kenderaan'), sfx: false });
    [[K.phone(D), 100, 'Telefon', at(1, 'telefon')], [letter(D), 120, 'Telegraf', at(1, 'telegraf')], [K.pipe(D), 150, 'Paip air', at(1, 'paip')], [D.petani({ mood: 'sad' }), 70, 'Pekerja awam', at(1, 'pekerja')]].forEach(([s, w, t, c], i) => S.add(line(s, w, `<b>${t}</b>`, 48, { h: 176, color: i === 3 ? 'gold' : '' }), { anim: 'pop', x: 60 + i * 454, y: 692, w: 436, at: c }));
  },
  // 15 – action 3: the people
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '<span class="red">Tindakan 3:</span> Ancam rakyat');
    row(S, [D.rakyat({ mood: 'sad' }), D.wanita({ mood: 'sad' }), tcl(D, { mood: 'sad' })], { x: 100, step: 250, y: 220, w: 320, at: at(0, 'Penduduk'), out: o1 }); S.add(card(mkr('Enggan bekerjasama', 54, NAVY, 'center')), { anim: 'pop', x: 190, y: 730, w: 620, at: at(0, 'enggan'), out: o1 });
    ['DIUGUT', 'DICULIK', 'DIBUNUH'].forEach((t, i) => S.add(slab(t, 100), { anim: 'stamp', x: 1080, y: 230 + i * 210, w: 720, at: at(0, t), rot: i % 2 ? 1.5 : -1.5, sfx: 'stamp', out: o1 }));
    S.add(calendar(D, '5', 'JULAI 1949'), { anim: 'pop', x: 110, y: 230, w: 400, at: at(1, '5 Julai'), out: o2 }); S.add(card(`${mkr('SHEUM CIRCUS', 52, RED, 'center')}${body('Kampar, Perak', 46, 'center')}`), { anim: 'pop', x: 80, y: 680, w: 520, at: at(1, 'Sheum'), out: o2 });
    S.add(K.boom(D, 'BOM!'), { anim: 'zoom', x: 660, y: 240, w: 480, at: at(1, 'bom tangan'), sfx: 'boom', out: o2 });
    [['46', 'cedera parah', '46'], ['4', 'orang mati', '4 orang mati']].forEach(([n, t, w], i) => S.add(card(`<div style="display:flex;align-items:center;gap:30px">${num(n, 170)}${mkr(t, 60)}</div>`, { h: 240, color: i ? 'gold' : '' }), { anim: 'slideR', x: 1200, y: 270 + i * 280, w: 650, at: at(1, w), out: o2 }));
    S.add(mkr('Mangsa orang awam <span class="red">1948–1960</span>', 64), { anim: 'wipe', x: 110, y: 200, w: 1700, at: 2 });
    S.add(num('2 473', 250), { anim: 'pop', x: 110, y: 330, w: 900, at: at(2, '2473'), sfx: 'ding' }); S.add(mkr('orang awam terbunuh', 74), { anim: 'fade', x: 120, y: 610, w: 900, at: at(2, 'terbunuh') });
    [['Terbunuh', '2 473'], ['Tercedera', '1 385'], ['Hilang', '810'], ['JUMLAH', '4 668']].forEach(([a, b], i) => S.add(card(`<div style="display:flex;justify-content:space-between;align-items:center">${mkr(a, 56)}${mkr(b, 66, RED)}</div>`, { h: 126, color: i === 3 ? 'gold' : '' }), { anim: 'slideR', x: 1080, y: 310 + i * 140, w: 770, at: 2, d: 0.5 + i * 0.2, sfx: i ? false : 'swish' }));
  },
  // 16 – action 4: the security forces
  (S, { D }, at) => {
    const o1 = O(1), o3 = O(3);
    head(S, '<span class="red">Tindakan 4:</span> Ancam pasukan keselamatan', { fs: 60, out: o3 });
    S.add(balai(D), { anim: 'pop', x: 130, y: 260, w: 780, at: at(0, 'balai'), out: o1 }); S.add(K.fire(), { anim: 'pop', x: 180, y: 520, w: 170, at: at(0, 'balai'), d: 0.5, wob: { a: 3, f: 1.2 }, out: o1 });
    S.add(card(`${body('Untuk tunjukkan kerajaan', 54)}${mkr('tidak mampu melindungi rakyat', 44, RED)}`, { pad: '30px' }), { anim: 'slideR', x: 1000, y: 330, w: 850, at: at(0, 'menunjukkan'), out: o1 }); row(S, [police(D), police(D), police(D)], { x: 1070, step: 230, y: 580, w: 220, at: at(0, 'menunjukkan'), out: o1 });
    const m = S.map({ bounds: MALAYA, w: 680 }, { x: 80, y: 190, w: 610, at: 1, d: -0.1, dur: 0.8, out: o3 });
    S.pin(m, 102.9, 2.35, '', { at: at(1, 'Bukit Kepong'), size: 1.5, sfx: 'stamp', out: o3 });
    S.add(card(`${mkr('BUKIT KEPONG', 76, RED)}${body('Johor · <b>22 Februari 1950</b>', 50)}`, { color: 'gold' }), { anim: 'slideR', x: 760, y: 200, w: 1090, at: at(1, 'Bukit Kepong'), out: o3 });
    [[102.37, 3.71, 'Kuala Krau', 'Pahang', at(2, 'Pahang')], [102.36, 3.98, 'Jerantut', 'Pahang', at(2, 'Pahang', 0.04)], [101.97, 4.88, 'Gua Musang', 'Kelantan', at(2, 'Kelantan')]].forEach(([lo, la, t, n, c], i) => { S.pin(m, lo, la, '', { at: c, color: GOLD, size: 1.2, out: o3 }); S.add(card(`${mkr(t, 42, NAVY, 'center')}${body(`${n}, 1948`, 36, 'center')}`, { h: 140, pad: '8px' }), { anim: 'pop', x: 760 + i * 368, y: 390, w: 352, at: c, out: o3 }); });
    S.add(mkr('Terkorban 1948–1960', 46, RED), { anim: 'fade', x: 760, y: 550, w: 1080, at: at(2, 'Polis, '), out: o3 });
    [['Polis', '513', 'Polis, '], ['Special Constables', '593', 'Special'], ['Auxiliary Police', '242', 'Auxiliary'], ['Tentera', '519', 'tentera']].forEach(([a, b, w], i) => S.add(card(`<div style="display:flex;justify-content:space-between;align-items:center">${mkr(a, 34)}${mkr(b, 58, RED)}</div>`, { h: 118 }), { anim: 'slideU', x: 760 + (i % 2) * 552, y: 615 + Math.floor(i / 2) * 132, w: 538, at: at(2, w), out: o3 }));
    S.add(newspaper(D, 'AKHBAR'), { anim: 'pop', x: 90, y: 170, w: 520, at: 3, rot: -3 }); S.add(calendar(D, '6', 'OKT 1951'), { anim: 'pop', x: 170, y: 420, w: 330, at: at(3, '6 Oktober'), rot: -3 });
    S.add(officer(D), { anim: 'slideU', x: 700, y: 200, w: 340, at: at(3, 'Sir Henry') }); S.tag('SIR HENRY GURNEY', 'Pesuruhjaya Tinggi British', { x: 660, y: 740, w: 440, at: at(3, 'Sir Henry') }); S.illus({ x: 700, y: 170, at: at(3, 'Sir Henry') });
    S.add(slab('DIBUNUH', 130), { anim: 'stamp', x: 1140, y: 180, w: 710, at: at(3, 'dibunuh'), rot: -2, sfx: 'stamp' }); S.add(card(`${body('Serang hendap dalam perjalanan ke', 50)}${mkr('Bukit Fraser', 80, RED)}`), { anim: 'slideR', x: 1140, y: 420, w: 710, at: at(3, 'serang hendap') }); S.add(D.mountain(), { anim: 'pop', x: 1330, y: 650, w: 380, at: at(3, 'Bukit Fraser') });
  },
  // 17
  (S, { D }) => quizPair(S, D, 2, 3, [['Siapakah yang mengisytiharkan darurat pada 1948?', 'Sir Edward Gent', ['Sir Henry Gurney', 'Sir Edward Gent', 'Sir Gerald Templer']], ['Bilakah darurat dikuatkuasakan di seluruh Tanah Melayu?', '18 Jun 1948', ['16 Jun 1948', '17 Jun 1948', '18 Jun 1948']]]),

  // 18 – 6.3 the nine-step board
  (S, { D }, at) => {
    head(S, '<span class="red">9 langkah</span> mengalahkan komunis');
    STEP9.forEach((t, i) => S.add(card(`<div style="display:flex;align-items:center;gap:20px">${mkr(i + 1, 92, RED)}${mkr(t, 44)}</div>`, { h: 200, color: [2, 7].includes(i) ? 'gold' : '' }), { anim: 'pop', x: 60 + (i % 3) * 606, y: 215 + Math.floor(i / 3) * 222, w: 588, at: 0, d: 0.1 + i * 0.2, sfx: i % 2 ? false : 'pop' }));
    S.add(D.ring ? D.ring(600, 210, RED) : '', { anim: 'fade', x: 1262, y: 205, w: 600, at: at(1, 'kad pengenalan'), sfx: 'pencil' });
  },
  // 19 – step 1
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 1);
    S.add(D.book('UNDANG-UNDANG|DARURAT', RED, { size: 14 }), { anim: 'pop', x: 110, y: 240, w: 470, at: at(0, 'Undang'), out: o1 });
    S.add(line(D.scales(), 210, 'Sesiapa yang membantu komunis <span class="hlr">dihukum berat</span>', 58, { h: 250 }), { anim: 'slideR', x: 680, y: 260, w: 1170, at: at(0, 'Sesiapa'), out: o1 }); S.add(line(D.jail(), 210, 'Suspek boleh ditahan <span class="hlr">tanpa perbicaraan</span>', 58, { h: 250 }), { anim: 'slideR', x: 680, y: 550, w: 1170, at: at(0, 'suspek'), out: o1 });
    strip(S, [[`<div style="position:relative">${hut(D)}<div style="position:absolute;right:-30px;top:40px;width:180px">${D.magnifier()}</div></div>`, 380, 'Rumah <span class="hl">digeledah</span>', at(1, 'Rumah')], [kampungBaru(D), 500, 'Kampung <span class="hl">dipagar</span>', at(1, 'kampung')], [D.cross(), 260, '<b>Bawa senjata api:</b><br><span class="hlr">hukuman mati</span>', at(1, 'hukuman'), 'gold']], { fs: 58, num: false, from: 1, out: o2 });
    S.add(slab('DIHARAMKAN', 92), { anim: 'stamp', x: 110, y: 230, w: 800, at: at(2, 'diharamkan'), rot: -2, sfx: 'stamp', z: 5 });
    [['PKM', 'PKM'], ['AWAS', 'AWAS'], ['PKMM', 'PKMM'], ['Hizbul Muslimin', 'Hizbul'], ['PETA', 'Hizbul'], ['PERAM', 'Hizbul']].forEach(([t, w], i) => S.add(card(mkr(t, 52, NAVY, 'center'), { h: 140, color: i % 3 ? '' : 'gold' }), { anim: 'pop', x: 110 + (i % 2) * 410, y: 420 + Math.floor(i / 2) * 154, w: 390, at: at(2, w), d: i > 3 ? 0.4 : 0 }));
    S.add(D.rakyat({ mood: 'sad' }), { anim: 'slideU', x: 1040, y: 230, w: 300, at: at(2, 'Pemimpin') }); S.svg(`<svg viewBox="0 0 370 480">${[30, 107, 185, 262, 340].map((x) => D.R.line(x, 20, x, 460, { strokeWidth: 14 })).join('')}${D.R.line(10, 24, 360, 24, { strokeWidth: 16 })}${D.R.line(10, 456, 360, 456, { strokeWidth: 16 })}</svg>`, { x: 1005, y: 225, w: 370, at: at(2, 'ditangkap'), dur: 0.7, z: 5 });
    S.add(mkr('Pemimpin ditangkap', 56, RED), { anim: 'wipe', x: 1430, y: 240, w: 430, at: at(2, 'Pemimpin') }); S.add(body('<b>Ahmad Boestamam</b><br>Ishak Haji Muhammad<br>Abu Bakar al-Baqir<br>Khatijah Sidek', 46), { anim: 'fade', x: 1430, y: 390, w: 440, at: at(2, 'Ahmad') }); S.illus({ x: 1080, y: 740, at: at(2, 'Pemimpin') });
  },
  // 20 – step 2: police
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 2); row(S, [police(D), police(D), soldier(D), soldier(D), asli(D), D.wanita()], { x: 120, step: 285, y: 260, w: 310, at: at(0, 'pasukan'), out: o1 }); S.add(D.shield(), { anim: 'pop', x: 860, y: 680, w: 180, at: at(0, 'keselamatan'), z: 5, out: o1 });
    S.add(D.person({ hat: 'hair', shirt: NAVY }), { anim: 'slideU', x: 110, y: 230, w: 400, at: at(1, 'Cawangan'), out: o2 }); S.add(D.magnifier(), { anim: 'pop', x: 440, y: 260, w: 240, at: at(1, 'menyamar'), out: o2 }); S.tag('GUY C. MADOC', '', { x: 150, y: 770, w: 320, at: at(1, 'Guy'), out: o2 }); S.illus({ x: 480, y: 800, at: at(1, 'Guy'), out: o2 });
    S.add(card(`${mkr('CAWANGAN KHAS', 92, RED)}${body('ditubuhkan pada <b>1950</b>', 58)}`), { anim: 'slideR', x: 740, y: 240, w: 1110, at: at(1, 'Cawangan'), out: o2 }); S.add(line(gerila(D), 130, 'Anggotanya <span class="hl">menyamar</span> dan <span class="hl">menyusup ke dalam PKM</span>', 60, { h: 300, color: 'gold' }), { anim: 'slideR', x: 740, y: 530, w: 1110, at: at(1, 'Anggotanya'), out: o2 });
    strip(S, [[`<div style="display:flex"><div style="width:50%">${police(D)}</div><div style="width:50%">${rubberTree(D)}</div></div>`, 270, '<b>Special Constables</b><br>kawal ladang dan lombong', at(2, 'Special')], [`<div style="display:flex"><div style="width:50%">${soldier(D)}</div><div style="width:50%">${K.moon()}</div></div>`, 270, '<b>Polis Hutan</b><br>buru komunis di hutan', at(2, 'Polis Hutan')], [D.wanita({ prop: 'letter' }), 150, '<b>Polis Wanita</b><br>1955', at(2, 'Polis Wanita')], [`<div style="display:flex"><div style="width:50%">${police(D)}</div><div style="width:50%">${shop(D, 'BANDAR')}</div></div>`, 270, '<b>Auxiliary Police</b><br>bandar dan kampung', at(3, 'Auxiliary'), 'gold']], { fs: 40, num: false, from: 2 });
  },
  // 21 – step 2: Senoi Praaq, the army, volunteers
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 2);
    S.add(asli(D), { anim: 'slideL', x: 90, y: 220, w: 330, at: at(0, 'Senoi'), out: o1 }); S.add(card(`${mkr('SENOI PRAAQ', 64, RED)}${body('pasukan <b>Orang Asli</b><br>digelar <span class="hl">The Silent Killers</span>', 46)}`), { anim: 'pop', x: 420, y: 260, w: 560, at: at(0, 'Senoi'), out: o1 });
    S.add(mkr('ASKAR MELAYU', 70, NAVY), { anim: 'wipe', x: 1090, y: 230, w: 760, at: at(0, 'Askar'), out: o1 }); S.add(num('3', 240), { anim: 'pop', x: 1110, y: 325, w: 260, at: at(0, 'tiga'), out: o1 }); S.arrow(1290, 450, 1500, 450, { at: at(0, 'kepada'), color: NAVY, out: o1 }); S.add(num('7', 260), { anim: 'pop', x: 1560, y: 310, w: 260, at: at(0, 'tujuh'), out: o1 }); S.add(mkr('rejimen', 64), { anim: 'fade', x: 1100, y: 600, w: 600, at: at(0, 'rejimen'), sfx: false, out: o1 });
    row(S, Array.from({ length: 7 }, () => soldier(D)), { x: 480, step: 190, y: 670, w: 145, at: at(0, 'tujuh'), out: o1 });
    S.add(mkr('ASKAR <span class="red">KOMANWEL</span>', 84), { anim: 'wipe', x: 110, y: 240, w: 1100, at: 1, out: o2 });
    [['Britain', 'Britain'], ['Australia', 'Australia'], ['New Zealand', 'New Zealand'], ['dan lain-lain', 'dan lain-lain']].forEach(([t, w], i) => S.add(`<div style="width:300px;margin:0 auto">${soldier(D)}</div>${mkr(t, 54, NAVY, 'center')}`, { anim: 'slideU', x: 90 + i * 445, y: 340, w: 420, at: at(1, w), out: o2 }));
    vsplit(S, { at: 2 }); S.add(mkr('HOME <span class="red">GUARD</span>', 84, NAVY, 'center'), { anim: 'wipe', x: 60, y: 215, w: 880, at: at(2, 'Home') }); [D.rakyat(), D.petani(), tcl(D), D.nelayan()].forEach((p, i) => S.add(p, { anim: 'slideU', x: 80 + i * 210, y: 320, w: 230, at: at(2, 'Rakyat'), d: 0.2 + i * 0.12, sfx: false }));
    S.add(card(mkr('Pengawal kampung sukarela', 44, NAVY, 'center')), { anim: 'pop', x: 110, y: 740, w: 780, at: at(2, 'pengawal') });
    S.add(mkr('SARAWAK <span class="red">RANGERS</span>', 78, NAVY, 'center'), { anim: 'wipe', x: 990, y: 215, w: 870, at: at(2, 'Sarawak') }); S.add(asli(D, { shirt: RED }), { anim: 'slideR', x: 1090, y: 320, w: 270, at: at(2, 'Sarawak'), d: 0.2 }); S.add(D.magnifier(), { anim: 'pop', x: 1430, y: 350, w: 270, at: at(2, 'menjejak') }); S.add(card(mkr('Orang Iban menjejak komunis', 44, NAVY, 'center')), { anim: 'pop', x: 1020, y: 740, w: 820, at: at(2, 'orang Iban') });
  },
  // 22 – step 3: identity cards
  (S, { D }, at) => {
    step(S, 3); S.add(icCard(D), { anim: 'zoom', x: 90, y: 230, w: 900, at: at(0, 'kad'), rot: -2 }); S.add(calendar(D, '23', 'JULAI 1948'), { anim: 'pop', x: 1100, y: 225, w: 330, at: at(0, '23 Julai') });
    S.add(slab('12+', 170), { anim: 'stamp', x: 1490, y: 250, w: 360, at: at(1, '12 tahun'), rot: 2, sfx: 'stamp' }); S.add(mkr('tahun ke atas', 52, NAVY, 'center'), { anim: 'fade', x: 1470, y: 490, w: 400, at: at(1, 'ke atas'), sfx: false });
    S.add(line(D.shield(), 90, 'Pergerakan <b>dikawal</b>', 52, { h: 130 }), { anim: 'slideR', x: 1090, y: 600, w: 760, at: at(1, 'pergerakan') });
    S.add(line(`<div style="display:flex;width:190px"><div style="width:50%">${D.rakyat()}</div><div style="width:50%">${gerila(D)}</div></div>`, 190, 'Orang awam <b class="red">≠</b> komunis', 52, { h: 130, color: 'gold' }), { anim: 'slideR', x: 1090, y: 745, w: 760, at: at(1, 'dibezakan') });
  },
  // 23 – step 4: Briggs cuts the supply line
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 4);
    S.add(slab('1950', 150, GOLD), { anim: 'stamp', x: 730, y: 260, w: 460, at: at(0, '1950'), sfx: 'stamp', out: o1 });
    S.add(who(officer(D), 'SIR HENRY GURNEY', 'melancarkan', 320, 50), { anim: 'slideL', x: 110, y: 230, w: 560, at: at(0, 'Sir Henry'), out: o1 }); S.add(who(D.person({ hat: 'songkok', hatColor: '#5E7D3A', shirt: '#5E7D3A', pants: NAVY }), 'SIR HAROLD BRIGGS', 'Pengarah Operasi', 320, 50), { anim: 'slideR', x: 1250, y: 230, w: 560, at: at(0, 'Sir Harold'), out: o1 }); S.illus({ x: 870, y: 800, at: at(0, 'Sir Henry'), out: o1 });
    // the line
    S.add(who(D.person({ hat: 'straw', shirt: PAPER }), 'MIN YUEN', '', 260, 56), { anim: 'slideL', x: 70, y: 280, w: 380, at: at(1, 'Min Yuen'), out: o2 }); S.add(who(gerila(D), 'PKM', 'di dalam hutan', 260, 56), { anim: 'slideR', x: 1470, y: 280, w: 380, at: at(1, 'PKM'), out: o2 }); [0, 1].forEach((i) => S.add(rubberTree(D), { anim: 'fade', x: 1450 + i * 270, y: 180, w: 170, at: at(1, 'PKM'), sfx: false, z: 1, out: o2 }));
    S.arrow(440, 440, 1450, 440, { at: at(1, 'yang membekalkan'), color: NAVY, dur: 1, bend: 0, out: o2 });
    [[K.cassava(D), 'Makanan', 'makanan'], [crate(D, 'SENJATA'), 'Senjata', 'senjata'], [letter(D), 'Maklumat', 'maklumat'], [medcross(D), 'Ubat', 'ubat']].forEach(([s, t, w], i) => S.add(`<div class="card notape" style="height:210px;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:120px">${s}</div>${mkr(t, 33, NAVY, 'center')}</div>`, { anim: 'pop', x: 480 + i * 232, y: 480, w: 215, at: at(1, w), out: o2 }));
    S.add(slab('PUTUSKAN HUBUNGAN!', 74), { anim: 'stamp', x: 500, y: 250, w: 900, at: at(1, 'memutuskan'), rot: -2, sfx: 'stamp', out: o2 });
    // who were the Min Yuen: a night scene
    S.add(`<div style="height:680px;background:${K.LN};border:6px solid ${NAVY};box-sizing:border-box;border-radius:26px"></div>`, { anim: 'zoom', x: 60, y: 200, w: 860, at: 2, sfx: false }); S.add(K.moon(), { anim: 'pop', x: 690, y: 230, w: 170, at: at(2, 'malam') });
    [hut(D), hut(D)].forEach((h, i) => S.add(h, { anim: 'fade', x: 90 + i * 330, y: 360, w: 300, at: 2, d: 0.2, sfx: false })); [D.rakyat({ shirt: RED }), D.person({ hat: 'straw', shirt: PAPER }), D.wanita()].forEach((p, i) => S.add(p, { anim: 'slideU', x: 130 + i * 240, y: i === 1 ? 480 : 520, w: i === 1 ? 260 : 230, at: at(2, 'rakyat'), d: i * 0.1, sfx: false })); S.add(D.question(GOLD), { anim: 'pop', x: 440, y: 380, w: 80, at: at(2, 'Siapakah') });
    S.add(mkr('Siapakah <span class="red">Min Yuen?</span>', 76), { anim: 'wipe', x: 980, y: 220, w: 880, at: 2 });
    stack(S, [[D.cross(), 90, 'Tanpa senjata api', at(2, 'tanpa')], [K.cassava(D), 110, 'Cari <b>bekalan</b>', at(2, 'bekalan')], [letter(D), 110, 'Cari <b>maklumat</b>', at(2, 'maklumat')], [D.rakyat(), 62, 'Cari <b>ahli baharu</b>', at(2, 'ahli baharu'), 'gold']], { x: 980, y: 340, w: 870, h: 122, gap: 14, fs: 52 });
  },
  // 24 – Kampung Baru
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 4);
    [0, 1, 2].forEach((i) => S.add(rubberTree(D), { anim: 'fade', x: 70 + i * 160, y: 260, w: 250, at: 0, d: i * 0.1, sfx: false, out: o1 })); [0, 1].forEach((i) => S.add(hut(D), { anim: 'pop', x: 110 + i * 260, y: 500, w: 290, at: at(0, 'penduduk'), sfx: false, out: o1 })); S.add(mkr('Setinggan di pinggir hutan', 42, NAVY, 'center'), { anim: 'fade', x: 70, y: 780, w: 680, at: at(0, 'setinggan'), sfx: false, out: o1 });
    S.arrow(760, 560, 1080, 560, { at: at(0, 'dipindahkan'), color: RED, dur: 0.8, out: o1 }); S.add(K.lorry(D), { anim: 'slideL', x: 790, y: 360, w: 260, at: at(0, 'dipindahkan'), out: o1 }); S.add(kampungBaru(D), { anim: 'zoom', x: 1090, y: 330, w: 770, at: at(0, 'Kampung Baru'), sfx: 'ding', out: o1 }); S.add(mkr('KAMPUNG BARU', 78, RED, 'center'), { anim: 'fade', x: 1090, y: 750, w: 770, at: at(0, 'Kampung Baru'), sfx: false, out: o1 });
    strip(S, [[hut(D), 230, 'Rumah', at(1, 'rumah')], [D.bulb(), 150, 'Elektrik', at(1, 'elektrik')], [K.pipe(D), 230, 'Air paip', at(1, 'air')], [school(D), 230, 'Sekolah', at(1, 'sekolah')], [medcross(D), 140, 'Klinik', at(1, 'klinik')]], { fs: 54, num: false, y: 230, h: 380, from: 1, out: o2 });
    S.svg(wire(D, 1700), { x: 110, y: 640, w: 1700, at: at(1, 'dipagar'), sfx: 'pencil', out: o2 }); S.add(card(`<div style="display:flex;justify-content:center;align-items:center;gap:30px"><div style="width:74px">${police(D)}</div>${mkr('Dipagar <span class="red">kawat berduri</span> dan <span class="red">dikawal</span>', 58)}</div>`, { color: 'gold', h: 150 }), { anim: 'slideU', x: 260, y: 725, w: 1400, at: at(1, 'dikawal'), out: o2 });
    S.add(num('423 000', 230, RED, 'center'), { anim: 'pop', x: 60, y: 240, w: 1050, at: at(2, '423'), sfx: 'ding' }); S.add(mkr('lebih 423 ribu orang dipindahkan', 58, NAVY, 'center'), { anim: 'fade', x: 60, y: 490, w: 1050, at: at(2, 'orang') }); row(S, [D.rakyat(), D.wanita(), tcl(D), D.petani(), D.nelayan()], { x: 110, step: 195, y: 585, w: 190, at: at(2, 'orang') });
    S.add(card(`${num('410', 230, RED, 'center')}${mkr('Kampung Baru', 66, NAVY, 'center')}`, { color: 'gold' }), { anim: 'pop', x: 1190, y: 240, w: 660, at: at(2, '410'), sfx: 'ding' }); S.add(kampungBaru(D), { anim: 'pop', x: 1190, y: 600, w: 560, at: at(2, 'Kampung Baru'), sfx: false }); S.add(pill('hingga Mac 1952', 40), { anim: 'fade', x: 640, y: 190, w: 420, at: 2 });
  },
  // 25 – steps 5 and 6
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    step(S, 5, 0, o2);
    S.add(calendar(D, '6', 'SEPT 1949'), { anim: 'pop', x: 110, y: 230, w: 370, at: at(0, '6 September'), out: o1 }); S.add(who(officer(D, { pose: 'present' }), 'SIR HENRY GURNEY', '', 330, 46), { anim: 'slideU', x: 560, y: 230, w: 500, at: at(0, 'Sir Henry'), out: o1 }); S.add(leaflet(D, 'PAS'), { anim: 'pop', x: 1090, y: 300, w: 260, at: at(0, 'pengampunan', 0.3), rot: 5, out: o1 });
    S.add(gerila(D, { pose: 'cheer' }), { anim: 'slideR', x: 1430, y: 230, w: 380, at: at(0, 'komunis'), out: o1 }); S.add(card(mkr('Menyerah diri = <span class="red">diampunkan</span>', 60, NAVY, 'center'), { color: 'gold' }), { anim: 'pop', x: 900, y: 750, w: 950, at: at(0, 'menyerah'), out: o1 }); S.illus({ x: 480, y: 820, at: at(0, 'Sir Henry'), out: o1 });
    S.add(K.planeDrop(D), { anim: 'slideL', x: 90, y: 210, w: 900, at: at(1, 'Radio'), dur: 1, out: o2 });
    S.add(radio(D), { anim: 'pop', x: 1090, y: 230, w: 330, at: at(1, 'Radio'), out: o2 }); S.add(mkr('Radio Malaya', 44, NAVY, 'center'), { anim: 'fade', x: 1070, y: 480, w: 370, at: at(1, 'Radio'), sfx: false, out: o2 }); S.add(leaflet(D, 'POSTER'), { anim: 'pop', x: 1530, y: 210, w: 220, at: at(1, 'poster'), out: o2 }); S.add(mkr('Poster', 44, NAVY, 'center'), { anim: 'fade', x: 1470, y: 490, w: 340, at: at(1, 'poster'), sfx: false, out: o2 });
    [['40 juta', 'risalah', '40 juta'], ['12 juta', 'pas pengampunan', '12 juta']].forEach(([a, b, w], i) => S.add(card(`<div style="display:flex;align-items:center;gap:26px">${mkr(a, 104, RED)}${mkr(b, 50)}</div>`, { color: i ? 'gold' : '', h: 150 }), { anim: 'slideR', x: 960, y: 560 + i * 166, w: 890, at: at(1, w), sfx: 'ding', out: o2 }));
    step(S, 6, 2);
    S.add(calendar(D, '22', 'DIS 1949'), { anim: 'pop', x: 100, y: 230, w: 330, at: at(2, '22 Disember') });
    S.add(num('435 905', 270, RED, 'center'), { anim: 'pop', x: 480, y: 230, w: 1370, at: at(2, '435 905'), sfx: 'ding' }); S.add(mkr('sukarelawan berbilang kaum', 74, NAVY, 'center'), { anim: 'wipe', x: 480, y: 510, w: 1370, at: at(2, 'sukarelawan') }); S.add(pill('hingga Mac 1950', 42), { anim: 'fade', x: 80, y: 600, w: 370, at: at(2, 'Hingga') });
    [0, 1, 2, 3, 4, 0, 1].forEach((k, i) => S.add(envoy(D, k), { anim: 'slideU', x: 490 + i * 190, y: 620, w: 200, at: at(2, 'berbilang'), d: i * 0.1, sfx: i ? false : 'pop' }));
  },
  // 26 – step 7: curfew at Tanjung Malim, a night scene
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    S.add(`<div style="display:flex;align-items:center;gap:24px;white-space:nowrap">${mkr('7', 112, GOLD)}${mkr('Perintah berkurung', 66, CREAM)}</div>`, { anim: 'wipe', x: 110, y: 92, w: 1000, at: 0, d: -0.2, sfx: false }); steps(S, 9, 7, 'start', { d: 0 });
    S.add(K.moon(), { anim: 'pop', x: 1580, y: 190, w: 250, at: 0, d: 0.1 });
    [0, 1, 2].forEach((i) => S.add(shop(D, ['KEDAI', 'RUMAH', 'KEDAI'][i], [GOLD, RED, GOLD][i]), { anim: 'pop', x: 110 + i * 400, y: 230, w: 370, at: 0, d: 0.1 + i * 0.12, sfx: i ? false : 'pop', out: o1 }));
    S.add(slab('DILARANG KELUAR', 96), { anim: 'stamp', x: 560, y: 680, w: 1020, at: at(0, 'larangan'), rot: -2, sfx: 'stamp', z: 6, out: o1 });
    S.add(mkr('TANJUNG MALIM', 96, GOLD), { anim: 'wipe', x: 120, y: 230, w: 900, at: at(1, 'Tanjung'), out: undefined }); S.add(mkr('Mac 1952', 64, CREAM), { anim: 'fade', x: 126, y: 340, w: 500, at: at(1, 'Mac'), sfx: false });
    S.add(`<div style="background:${CREAM};border-radius:20px;padding:20px">${K.pipe(D)}</div>`, { anim: 'pop', x: 120, y: 470, w: 520, at: at(1, 'membaiki'), out: o2 }); K.stage(S, 650, 470, 420, 340, { at: at(1, 'pekerja'), out: o2 }); row(S, [D.petani({ mood: 'sad' }), D.nelayan({ mood: 'sad' })], { x: 640, step: 190, y: 470, w: 240, at: at(1, 'pekerja'), out: o2 });
    [['40', 'komunis menyerang', '40 komunis'], ['12', 'orang terkorban', '12 orang']].forEach(([a, b, w], i) => S.add(card(`<div style="display:flex;align-items:center;gap:30px">${num(a, 150)}${mkr(b, 54)}</div>`, { h: 180, color: i ? 'gold' : '' }), { anim: 'slideR', x: 1090, y: 480 + i * 200, w: 770, at: at(1, w), out: o2 }));
    K.stage(S, 100, 430, 800, 360, { at: at(2, 'Penduduk') }); row(S, [D.rakyat({ mood: 'sad' }), D.wanita({ mood: 'sad' }), tcl(D, { mood: 'sad' })], { x: 100, step: 185, y: 445, w: 240, at: at(2, 'Penduduk') }); S.add(bubble('<b>…</b>', 60), { anim: 'pop', x: 700, y: 460, w: 180, at: at(2, 'enggan') }); S.add(mkr('enggan beri maklumat', 50, CREAM), { anim: 'fade', x: 130, y: 810, w: 700, at: at(2, 'enggan'), sfx: false });
    S.add(clock(D), { anim: 'zoom', x: 960, y: 470, w: 340, at: at(2, 'perintah') }); S.add(slab('22 JAM', 150), { anim: 'stamp', x: 1290, y: 550, w: 570, at: at(2, '22 jam'), rot: -2, sfx: 'stamp' });
  },
  // 27 – step 8: the battlefield moves into the heart
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2), o3 = O(3);
    steps(S, 9, 8, 'start', { d: 0 });
    for (let i = 0; i < 7; i++) S.add(card(`<div style="display:flex;align-items:center;gap:16px"><div style="width:52px;flex:none">${D.check()}</div>${mkr(STEP9[i], 36)}</div>`, { h: 86, pad: '6px 18px' }), { anim: 'slideL', x: 80, y: 190 + i * 98, w: 700, at: 0, d: i * 0.13, sfx: i % 2 ? false : 'swish', out: o1 });
    S.add(D.heart(), { anim: 'zoom', x: 1020, y: 230, w: 640, at: at(0, 'hati rakyat'), d: -0.2, sfx: 'ding', out: o1 }); S.add(mkr('HATI<br>RAKYAT', 92, CREAM, 'center'), { anim: 'pop', x: 1020, y: 410, w: 640, at: at(0, 'hati rakyat'), z: 5, sfx: false, out: o1 });
    step(S, 8, 1);
    S.add(who(officer(D, { pose: 'present' }), 'SIR GERALD TEMPLER', 'Pesuruhjaya Tinggi · 1952', 330, 46), { anim: 'slideU', x: 90, y: 230, w: 580, at: at(1, 'Sir Gerald'), d: -0.6, out: o2 }); S.illus({ x: 120, y: 230, at: at(1, 'Sir Gerald'), out: o2 });
    S.add(D.heart(), { anim: 'pop', x: 760, y: 300, w: 260, at: at(1, 'hati'), out: o2 }); S.add(D.bulb(), { anim: 'pop', x: 1060, y: 290, w: 260, at: at(1, 'fikiran'), out: o2 }); S.add(D.rakyat({ pose: 'cheer' }), { anim: 'pop', x: 1400, y: 240, w: 340, at: at(1, 'rakyat'), out: o2 });
    S.add(card(mkr('Memenangi <span class="red">hati dan fikiran</span> rakyat', 58, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 740, y: 700, w: 1110, at: at(1, 'memenangi'), out: o2 });
    S.add(num('122', 340, RED, 'center'), { anim: 'pop', x: 80, y: 260, w: 720, at: at(2, '122'), sfx: 'ding', out: o3 }); S.add(mkr('lawatan Templer', 72, NAVY, 'center'), { anim: 'fade', x: 80, y: 600, w: 720, at: at(2, 'lawatan'), out: o3 });
    strip(S, [[school(D), 300, 'Sekolah', at(2, 'sekolah')], [hut(D), 250, 'Kampung', at(2, 'kampung')], [medcross(D), 160, 'Hospital', at(2, 'hospital')], [rubberTree(D), 150, 'Estet', at(2, 'estet')]], { cols: 2, x: 860, w: 990, y: 230, h: 640, fs: 52, num: false, from: 2, out: o3 });
    S.add(mkr('Syarat kewarganegaraan <span class="red">dilonggarkan</span>', 66), { anim: 'wipe', x: 110, y: 230, w: 1100, at: 3 }); S.add(idCard(D), { anim: 'pop', x: 1290, y: 210, w: 520, at: 3, rot: 3 });
    [['1.2 juta', 'orang Cina', '1.2 juta'], ['180 ribu', 'orang India', '180 ribu']].forEach(([a, b, w], i) => S.add(card(`${mkr(a, 130, RED, 'center')}${mkr(b, 60, NAVY, 'center')}`, { h: 260, color: i ? 'gold' : '' }), { anim: 'pop', x: 110 + i * 870, y: 600, w: 830, at: at(3, w), sfx: 'ding' }));
  },
  // 28 – step 8: rewards, forts, black and white areas
  (S, { D }, at) => {
    const o2 = O(2), o3 = O(3);
    step(S, 8);
    strip(S, [[D.scroll('UNDI'), 170, 'Pilihan Raya Majlis Perbandaran <b>Kuala Lumpur</b>', at(0, 'Pilihan')], [D.coins(), 260, '<span class="hl">Hadiah wang tunai</span> kepada pemberi maklumat', at(0, 'hadiah')], [K.fort(D), 270, 'Kubu melindungi <b>Orang Asli</b>', at(1, 'kubu')], [radio(D), 260, 'Risalah antikomunis, <b>Radio Malaya</b>', at(1, 'risalah')]], { fs: 46, num: false, from: 0, out: o2 });
    S.add(`<div style="height:640px;background:${NAVY};border-radius:26px;padding:26px;box-sizing:border-box">${mkr('KAWASAN HITAM', 78, CREAM, 'center')}</div>`, { anim: 'slideL', x: 60, y: 220, w: 885, at: at(2, 'kawasan hitam'), out: o3 }); S.add(gerila(D), { anim: 'pop', x: 370, y: 350, w: 250, at: at(2, 'komunis aktif'), out: o3 }); S.add(mkr('komunis aktif', 60, GOLD, 'center'), { anim: 'fade', x: 60, y: 770, w: 885, at: at(2, 'komunis aktif'), sfx: false, out: o3 });
    S.add(`<div style="height:640px;background:${PAPER};border:7px solid ${NAVY};border-radius:26px;padding:20px;box-sizing:border-box">${mkr('KAWASAN PUTIH', 78, NAVY, 'center')}</div>`, { anim: 'slideR', x: 975, y: 220, w: 885, at: at(2, 'kawasan putih'), out: o3 }); row(S, [D.rakyat({ pose: 'cheer' }), D.wanita({ pose: 'cheer' }), tcl(D, { pose: 'cheer' })], { x: 1050, step: 240, y: 340, w: 250, at: at(2, 'bebas'), out: o3 }); S.add(mkr('bebas komunis', 60, RED, 'center'), { anim: 'fade', x: 975, y: 690, w: 885, at: at(2, 'bebas'), sfx: false, out: o3 });
    S.add(body('<b class="red">Melaka</b>, Terengganu, Kedah, Perlis, Negeri Sembilan', 36, 'center'), { anim: 'pop', x: 1000, y: 785, w: 835, at: at(2, 'Melaka'), out: o3 });
    S.add(`<div style="background:${PAPER};border:8px solid ${NAVY};border-radius:10px;padding:26px 30px 34px">${mkr('DIKEHENDAKI', 92, RED, 'center')}<div style="width:290px;margin:10px auto">${boss(D)}</div>${mkr('CHIN PENG', 70, NAVY, 'center')}</div>`, { anim: 'zoom', x: 130, y: 205, w: 720, at: 3, rot: -2 }); S.illus({ x: 160, y: 830, at: 3, z: 6 });
    S.add(mkr('Hadiah', 90), { anim: 'fade', x: 960, y: 250, w: 800, at: at(3, 'hadiah') }); S.add(num('$250 ribu', 200), { anim: 'stamp', x: 940, y: 380, w: 920, at: at(3, '250 ribu'), sfx: 'stamp' }); S.add(K.moneybag(D), { anim: 'pop', x: 1240, y: 620, w: 230, at: at(3, '250 ribu'), d: 0.3 });
  },
  // 29 – step 9: Baling
  (S, { D }, at) => {
    const o2 = O(2);
    step(S, 9);
    S.add(calendar(D, '28', 'DIS 1955'), { anim: 'pop', x: 820, y: 210, w: 280, at: at(0, '28 Disember'), out: { at: at(1, 'Wakil PKM'), d: 0 } }); S.add(pill('Baling, Kedah', 48), { anim: 'pop', x: 760, y: 520, w: 400, at: at(0, 'Baling, Kedah'), out: o2 });
    const L = [[tunku(D), 'Tunku Abdul Rahman', 'Tunku'], [tcl(D), 'Tan Cheng Lock', 'Tan Cheng'], [D.person({ hat: 'hair', shirt: '#3F5DA8' }), 'David Marshall', 'David']], R = [[boss(D), 'Chin Peng', 'Chin Peng'], [gerila(D), 'Chen Tien', 'Chen Tien'], [D.person({ hat: 'songkok', shirt: GREY }), 'Rashid Maidin', 'Rashid']];
    S.add(mkr('KERAJAAN', 64, NAVY, 'center'), { anim: 'fade', x: 60, y: 200, w: 740, at: at(1, 'Wakil kerajaan'), out: o2 }); S.add(mkr('PKM', 64, RED, 'center'), { anim: 'fade', x: 1120, y: 200, w: 740, at: at(1, 'Wakil PKM'), out: o2 });
    [L, R].forEach((g, k) => g.forEach(([p, n, w], i) => { S.add(p, { anim: 'slideU', x: 70 + k * 1060 + i * 240, y: 275, w: 250, at: at(1, w), sfx: i ? false : 'pop', out: o2 }); S.add(mkr(n, 34, GOLD, 'center'), { anim: 'fade', x: 65 + k * 1060 + i * 245, y: 745, w: 240, at: at(1, w), sfx: false, z: 6, out: o2 }); }));
    S.add(longTable(D), { anim: 'slideU', x: 50, y: 570, w: 1820, at: 0, d: 0.3, z: 5, sfx: false, out: o2 });
    vsplit(S, { at: 2 });
    S.add(tunku(D, { pose: 'present' }), { anim: 'slideL', x: 90, y: 220, w: 330, at: at(2, 'Tunku') }); S.add(card(`${mkr('Tunku mahu:', 50, RED)}${body('PKM <b>dibubarkan</b> dan <b>menyerah diri</b>', 52)}`), { anim: 'pop', x: 420, y: 280, w: 500, at: at(2, 'dibubarkan') });
    S.add(boss(D), { anim: 'slideR', x: 1500, y: 220, w: 330, at: at(2, 'Chin Peng') }); S.add(card(`${mkr('Chin Peng mahu:', 50, RED)}${body('PKM diiktiraf sebagai <b>parti politik yang sah</b>', 52)}`), { anim: 'pop', x: 1000, y: 280, w: 500, at: at(2, 'diiktiraf') });
    S.add(slab('RUNDINGAN GAGAL', 120), { anim: 'stamp', x: 330, y: 690, w: 1260, at: at(2, 'rundingan gagal'), rot: -2, sfx: 'stamp', z: 8 }); S.illus({ x: 440, y: 230, at: at(2, 'Tunku') });
  },
  // 30
  (S, { D }) => quizPair(S, D, 3, 5, [['Siapakah yang melaksanakan perang saraf?', 'Sir Gerald Templer', ['Sir Harold Briggs', 'Sir Henry Gurney', 'Sir Gerald Templer']], ['Apakah tujuan utama Rancangan Briggs?', 'Memutuskan hubungan PKM dengan Min Yuen', ['Memutuskan hubungan PKM dengan Min Yuen', 'Menubuhkan parti politik', 'Mengadakan rundingan damai']]]),

  // 31 – 6.4 more citizens
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '<span class="red">Politik 1:</span> Jumlah warganegara meningkat', { fs: 62 });
    S.add(idCard(D), { anim: 'zoom', x: 460, y: 240, w: 1000, at: at(0, 'jumlah'), out: o1 });
    S.add(pill('1952: syarat dilonggarkan', 46), { anim: 'pop', x: 560, y: 210, w: 800, at: at(1, '1952'), out: o2 });
    [['1.2 juta', 'orang Cina', '1.2 juta', tcl(D)], ['180 ribu', 'orang India', '180 ribu', D.person({ hat: 'serban', shirt: GOLD, pants: NAVY })]].forEach(([a, b, w, p], i) => { S.add(card(`<div style="display:flex;align-items:center;gap:30px"><div style="width:240px;flex:none">${p}</div><div>${mkr(a, 108, RED)}${mkr(b, 64)}</div></div>`, { h: 540, color: i ? 'gold' : '' }), { anim: 'pop', x: 70 + i * 905, y: 310, w: 875, at: at(1, w), sfx: 'ding', out: o2 }); });
    row(S, [D.rakyat(), D.petani(), D.wanita()], { x: 110, step: 230, y: 230, w: 330, at: at(2, 'orang Melayu') }); S.add(D.heart(), { anim: 'pop', x: 930, y: 260, w: 250, at: at(2, 'demi') }); row(S, [tcl(D), D.person({ hat: 'serban', shirt: GOLD, pants: NAVY })], { x: 1240, step: 260, y: 230, w: 330, at: at(2, 'demi', 0.02) });
    S.add(card(mkr('Pengorbanan orang Melayu <span class="red">demi perpaduan</span>', 64, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 200, y: 750, w: 1520, at: at(2, 'pengorbanan') });
  },
  // 32 – MCA
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '<span class="red">Politik 2:</span> Penubuhan MCA');
    S.add(who(tcl(D, { pose: 'present' }), 'TAN CHENG LOCK', '', 370, 50), { anim: 'slideL', x: 90, y: 200, w: 520, at: at(0, 'Tan Cheng'), out: o2 }); S.illus({ x: 110, y: 210, at: at(0, 'Tan Cheng'), out: o2 });
    S.add(hall(D, 'MCA'), { anim: 'pop', x: 680, y: 230, w: 640, at: at(0, 'Malayan'), out: o1 }); S.add(body('<b>Malayan Chinese Association</b><br>Kuala Lumpur', 52, 'center'), { anim: 'fade', x: 660, y: 720, w: 690, at: at(0, 'Malayan'), sfx: false, out: o1 }); S.add(calendar(D, '27', 'FEB 1949'), { anim: 'pop', x: 1420, y: 280, w: 400, at: at(0, '27 Februari'), out: o1 });
    S.add(card(mkr('Bukan semua orang Cina<br><span class="red">menyokong komunis</span>', 82, NAVY, 'center'), { color: 'gold', pad: '46px 20px' }), { anim: 'pop', x: 690, y: 300, w: 1150, at: at(1, 'bukan semua'), out: o2 });
    S.add(kampungBaru(D), { anim: 'pop', x: 110, y: 290, w: 780, at: at(2, 'menempatkan') }); S.add(card(`${mkr('500 ribu', 110, RED, 'center')}${mkr('penduduk ke Kampung Baru', 50, NAVY, 'center')}`), { anim: 'pop', x: 90, y: 660, w: 820, at: at(2, '500 ribu'), sfx: 'ding' });
    S.add(K.moneybag(D), { anim: 'pop', x: 1240, y: 220, w: 380, at: at(2, 'mengutip') }); S.add(card(`${mkr('$2.5 juta', 110, RED, 'center')}${mkr('loteri kebajikan', 50, NAVY, 'center')}`, { color: 'gold' }), { anim: 'pop', x: 1010, y: 660, w: 820, at: at(2, '$2.5'), sfx: 'ding' });
  },
  // 33 – independence sooner
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '<span class="red">Politik 3:</span> Kemerdekaan dipercepat', { fs: 64 });
    S.add(officer(D), { anim: 'slideL', x: 140, y: 220, w: 430, at: at(0, 'British'), out: o1 }); S.add(D.bulb(), { anim: 'pop', x: 560, y: 200, w: 210, at: at(0, 'sedar'), sfx: 'ding', out: o1 }); S.add(soldier(D), { anim: 'pop', x: 850, y: 230, w: 330, at: at(0, 'ketenteraan'), d: -0.4, out: o1 }); S.add(D.cross(), { anim: 'stamp', x: 850, y: 290, w: 330, at: at(0, 'ketenteraan'), d: 0.2, z: 5, out: o1 });
    S.add(mkr('Ketenteraan<br>semata-mata<br><span class="red">tidak cukup</span>', 78), { anim: 'wipe', x: 1270, y: 350, w: 600, at: at(0, 'ketenteraan'), out: o1 });
    S.add(card(`<div style="display:flex;align-items:center;justify-content:center;gap:40px">${mkr('CLC', 100, RED)}${body('sedarkan pemimpin kaum tentang <span class="hl">kepentingan bersama</span>', 54)}</div>`), { anim: 'slideU', x: 160, y: 210, w: 1600, at: at(1, 'CLC'), out: o2 });
    [['UMNO', envoy(D, 0)], ['MCA', envoy(D, 1)], ['MIC', envoy(D, 2)]].forEach(([t, p], i) => { S.add(p, { anim: 'slideU', x: 330 + i * 460, y: 390, w: 270, at: at(1, t), out: o2 }); S.add(pill(t, 60), { anim: 'pop', x: 320 + i * 460, y: 680, w: 290, at: at(1, t), sfx: false, z: 5, out: o2 }); });
    S.add(slab('PARTI PERIKATAN', 66), { anim: 'stamp', x: 560, y: 775, w: 800, at: at(1, 'Parti Perikatan'), sfx: 'stamp', z: 6, out: o2 });
    S.add(D.burst(), { anim: 'fade', x: 1060, y: -40, w: 860, at: at(2, 'Apabila'), sfx: false, cls: 'burst' });
    S.add(D.scroll('PRU 1955'), { anim: 'pop', x: 110, y: 210, w: 330, at: 2 }); S.add(D.check(), { anim: 'stamp', x: 400, y: 300, w: 220, at: at(2, 'Kemenangan'), d: 0.4, sfx: 'ding' }); S.add(mkr('Perikatan menang,<br>British <span class="red">yakin</span>', 62), { anim: 'wipe', x: 110, y: 660, w: 800, at: at(2, 'meyakinkan') });
    S.arrow(700, 450, 1000, 450, { at: at(2, 'Apabila'), color: RED, dur: 0.7 }); S.add(D.star(), { anim: 'pop', x: 1290, y: 190, w: 330, at: at(2, 'negara merdeka'), sfx: 'ding' }); S.add(mkr('MERDEKA', 110, RED, 'center'), { anim: 'stamp', x: 1050, y: 510, w: 800, at: at(2, 'merdeka'), sfx: 'stamp' });
    S.add(card(mkr('PKM tiada lagi alasan berjuang', 54, NAVY, 'center'), { color: 'gold' }), { anim: 'slideU', x: 960, y: 700, w: 900, at: at(2, 'PKM') });
  },
  // 34 – cost
  (S, { D }, at) => {
    head(S, '<span class="red">Sosioekonomi 1:</span> Kos meningkat');
    [0, 1, 2, 3].forEach((i) => S.add(D.coins(), { anim: 'pop', x: 110 + (i % 2) * 260, y: 640 - i * 125, w: 330, at: i < 1 ? at(0, 'kos') : i < 3 ? at(1, '$300') : at(1, '$10 juta'), d: i * 0.1, z: 5 - i }));
    S.add(card(`${mkr('$250–300 ribu', 124, RED, 'center')}${mkr('SEHARI', 62, NAVY, 'center')}`), { anim: 'stamp', x: 800, y: 210, w: 1050, at: at(1, '$250'), sfx: 'stamp', rot: -1 }); S.add(card(`${mkr('lebih $10 juta', 104, RED, 'center')}${mkr('SEBULAN', 56, NAVY, 'center')}`, { color: 'gold' }), { anim: 'stamp', x: 800, y: 455, w: 1050, at: at(1, '$10 juta'), sfx: 'stamp', rot: 1 });
    S.add(line(kampungBaru(D), 260, '<b class="red">lebih $7 juta</b> untuk Kampung Baru, 1950–1953', 56, { h: 190 }), { anim: 'slideU', x: 800, y: 685, w: 1050, at: at(2, '$7 juta') });
  },
  // 35 – hardship
  (S, { D }, at) => {
    const o1 = O(1), o2 = O(2);
    head(S, '<span class="red">Sosioekonomi 2:</span> Penderitaan rakyat', { fs: 62 });
    S.add(shop(D, 'KEDAI'), { anim: 'pop', x: 130, y: 210, w: 440, at: at(0, 'penderitaan'), out: o1 }); S.svg(`<svg viewBox="0 0 700 500"><path d="M20 460 L180 380 L300 410 L430 240 L520 270 L660 40" fill="none" stroke="${RED}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M590 60 L666 34 L672 116" fill="none" stroke="${RED}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { x: 700, y: 210, w: 720, at: at(0, 'harga'), dur: 1.2, sfx: 'pencil', out: o1 });
    S.add(mkr('Harga barang<br><span class="red">melambung tinggi</span>', 74), { anim: 'wipe', x: 1130, y: 620, w: 740, at: at(0, 'melambung'), out: o1 }); S.add(D.wanita({ mood: 'sad' }), { anim: 'slideR', x: 1480, y: 200, w: 270, at: at(0, 'harga'), out: o1 });
    vsplit(S, { at: 1, out: o2 }); row(S, [D.pedagang({ mood: 'sad' }), D.petani({ mood: 'sad' })], { x: 90, step: 250, y: 230, w: 310, at: at(1, 'Peniaga'), out: o2 }); S.add(gerila(D), { anim: 'slideR', x: 630, y: 230, w: 290, at: at(1, 'diperas'), out: o2 }); S.add(K.moneybag(D), { anim: 'pop', x: 545, y: 420, w: 150, at: at(1, 'diperas'), z: 5, out: o2 }); S.add(card(mkr('Peniaga dan pelombong <span class="red">diperas ugut</span>', 38, NAVY, 'center')), { anim: 'pop', x: 70, y: 730, w: 860, at: at(1, 'peras'), out: o2 });
    S.add(D.rakyat({ mood: 'sad' }), { anim: 'slideU', x: 1260, y: 230, w: 310, at: at(1, 'Pergerakan'), out: o2 }); S.svg(wire(D, 800), { x: 1010, y: 520, w: 830, at: at(1, 'dihadkan'), z: 5, sfx: 'pencil', out: o2 }); S.add(card(mkr('Pergerakan <span class="red">dihadkan</span>', 50, NAVY, 'center')), { anim: 'pop', x: 1010, y: 730, w: 840, at: at(1, 'dihadkan'), out: o2 });
    S.add(slab('CATUAN MAKANAN', 90), { anim: 'stamp', x: 420, y: 195, w: 1080, at: at(2, 'Catuan'), sfx: 'stamp', rot: -1 });
    const jagung = `<svg viewBox="0 0 160 220">${D.R.path('M80 10 Q130 60 116 170 Q80 200 44 170 Q30 60 80 10 Z', { fill: GOLD, strokeWidth: 5 })}${[50, 80, 110, 140].map((y) => D.R.line(52, y, 108, y, { strokeWidth: 3 })).join('')}${D.R.path('M80 212 Q10 180 24 90 Q50 130 80 212 Z', { fill: '#5E7D3A', strokeWidth: 5 })}${D.R.path('M80 212 Q150 180 136 90 Q110 130 80 212 Z', { fill: '#5E7D3A', strokeWidth: 5 })}</svg>`;
    const keledek = `<svg viewBox="0 0 260 180">${D.R.path('M20 100 Q60 30 140 40 Q220 50 244 90 Q200 150 120 144 Q50 140 20 100 Z', { fill: RED, strokeWidth: 5 })}${D.R.path('M80 80 Q100 72 112 82 M150 104 Q168 96 182 106', { strokeWidth: 4 })}</svg>`;
    strip(S, [[K.cassava(D), 400, 'Ubi kayu', at(2, 'ubi kayu')], [keledek, 360, 'Keledek', at(2, 'keledek')], [jagung, 220, 'Jagung', at(2, 'jagung'), 'gold']], { y: 390, h: 480, fs: 66, num: false, from: 2 });
  },
  // 36 – race relations; the dead
  (S, { D }, at) => {
    const o2 = O(2);
    head(S, '<span class="red">Sosioekonomi 3:</span> Hubungan kaum renggang', { fs: 60, out: o2 }); vsplit(S, { at: 0, out: o2 });
    S.add(mkr('Kampung Baru', 64, NAVY, 'center'), { anim: 'fade', x: 60, y: 210, w: 880, at: at(0, 'Kampung Baru'), sfx: false, out: o2 }); S.add(kampungBaru(D), { anim: 'pop', x: 100, y: 300, w: 790, at: at(0, 'Kampung Baru'), out: o2 }); S.add(card(body('Kaum tertentu, lalu <span class="hl">menjadi bandar</span>', 48, 'center')), { anim: 'pop', x: 80, y: 680, w: 840, at: at(0, 'bandar'), out: o2 });
    S.add(mkr('Kampung Melayu', 64, NAVY, 'center'), { anim: 'fade', x: 980, y: 210, w: 880, at: at(1, 'orang Melayu'), sfx: false, out: o2 }); S.add(hut(D), { anim: 'pop', x: 1000, y: 330, w: 420, at: at(1, 'kampung'), out: o2 }); S.add(D.petani({ mood: 'sad' }), { anim: 'slideU', x: 1450, y: 290, w: 280, at: at(1, 'orang Melayu'), out: o2 }); S.add(card(body('<span class="hlr">Serba kekurangan</span>', 54, 'center')), { anim: 'pop', x: 1000, y: 680, w: 840, at: at(1, 'serba'), out: o2 });
    S.add(slab('INTERAKSI TERHAD', 52), { anim: 'stamp', x: 640, y: 788, w: 640, at: at(1, 'menghadkan'), sfx: 'stamp', rot: 0, z: 6, out: o2 });
    head(S, '<span class="red">Sosioekonomi 4:</span> Korban nyawa', { at: 2, d: 0 });
    [[`<div style="display:flex"><div style="width:50%">${police(D, { mood: 'sad' })}</div><div style="width:50%">${soldier(D, { mood: 'sad' })}</div></div>`, 440, 'Anggota keselamatan', at(2, 'anggota')], [gerila(D), 220, 'Komunis', at(2, 'komunis')], [`<div style="display:flex"><div style="width:50%">${D.rakyat({ mood: 'sad' })}</div><div style="width:50%">${D.wanita({ mood: 'sad' })}</div></div>`, 440, 'Orang awam', at(2, 'orang awam'), 'gold']].forEach(([s, w, t, c, k], i) => S.add(`<div class="card notape ${k || ''}" style="height:620px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly"><div style="width:${w}px">${s}</div>${mkr(t, 54, NAVY, 'center')}</div>`, { anim: 'pop', x: 60 + i * 610, y: 230, w: 582, at: c }));
  },
  // 37 – the end of the Emergency
  (S, { D }, at) => {
    S.add(D.burst(), { anim: 'fade', x: 380, y: -120, w: 1160, at: 0, sfx: false, cls: 'burst' });
    S.add(slab('DARURAT TAMAT!', 130, GOLD), { anim: 'stamp', x: 330, y: 110, w: 1260, at: at(0, 'ditamatkan'), sfx: 'stamp', rot: -1 });
    S.add(calendar(D, '31', 'JULAI 1960'), { anim: 'pop', x: 130, y: 350, w: 440, at: at(0, '31 Julai') }); S.add(mkr('selepas <span class="red">12 tahun</span>', 60, NAVY, 'center'), { anim: 'fade', x: 100, y: 800, w: 500, at: at(0, '12 tahun') });
    S.add(who(tunku(D, { pose: 'present' }), 'TUNKU ABDUL RAHMAN', '', 330, 42), { anim: 'slideU', x: 720, y: 340, w: 520, at: at(1, 'Tunku') }); S.illus({ x: 740, y: 340, at: at(1, 'Tunku') });
    S.add(doc(D, 'PENAMATAN|ORDINAN DARURAT|1948', { fs: 40 }), { anim: 'pop', x: 1330, y: 340, w: 400, at: at(1, 'menandatangani') }); S.svg(sign(), { x: 1400, y: 710, w: 210, at: at(1, 'penamatan'), dur: 0.9, z: 5, sfx: 'pencil' });
  },
  // 38
  (S, { D }) => quizPair(S, D, 4, 7, [['Siapakah yang menubuhkan MCA pada 1949?', 'Tan Cheng Lock', ['Tan Cheng Lock', 'Chin Peng', 'David Marshall']], ['Bilakah darurat ditamatkan?', '31 Julai 1960', ['31 Ogos 1957', '16 September 1963', '31 Julai 1960']]]),

  // 39 – the answer
  (S, { D }, at) => {
    const o1 = O(1);
    S.add(mkr('Apakah yang mengalahkan komunis?', 76, GOLD, 'center'), { ...NOW, x: 100, y: 110, w: 1720, out: o1 });
    S.add(soldier(D), { ...NOW, x: 130, y: 260, w: 380, out: o1 }); S.add(D.cross(), { anim: 'stamp', x: 150, y: 330, w: 340, at: at(0, 'Bukan senjata'), z: 5, out: o1 }); S.add(mkr('bukan senjata<br>semata-mata', 52, CREAM, 'center'), { anim: 'fade', x: 90, y: 760, w: 460, at: at(0, 'Bukan senjata'), sfx: false, out: o1 });
    S.arrow(560, 520, 740, 520, { at: at(0, 'tetapi'), color: GOLD, out: o1 }); K.stage(S, 740, 270, 1100, 430, { at: at(0, 'kerjasama'), d: -0.1, out: o1 }); row(S, [D.rakyat(), tcl(D), D.wanita()], { x: 750, step: 200, y: 290, w: 270, at: at(0, 'kerjasama'), out: o1 }); S.add(D.heart(), { anim: 'pop', x: 1390, y: 400, w: 170, at: at(0, 'dengan'), sfx: 'ding', out: o1 }); S.add(tunku(D), { anim: 'slideR', x: 1560, y: 290, w: 270, at: at(0, 'kerajaan'), out: o1 });
    S.add(slab('KERJASAMA RAKYAT DAN KERAJAAN', 62), { anim: 'stamp', x: 720, y: 730, w: 1140, at: at(0, 'kerjasama'), sfx: 'stamp', out: o1 });
    S.add(mkr('Iktibar', 84, GOLD), { anim: 'wipe', x: 110, y: 100, w: 600, at: 1 }); S.add(mkr('Keamanan hari ini<br><span class="gold">ada harganya</span>', 112, CREAM), { anim: 'pop', x: 110, y: 240, w: 1080, at: at(1, 'Keamanan') }); S.add(D.shield(), { anim: 'pop', x: 1330, y: 200, w: 400, at: at(1, 'harganya'), sfx: 'ding' });
    K.stage(S, 100, 545, 1110, 330, { at: at(1, 'bersama'), d: -0.1 }); row(S, [envoy(D, 0), envoy(D, 1), envoy(D, 2), envoy(D, 3), police(D), soldier(D)], { x: 110, step: 185, y: 560, w: 200, at: at(1, 'bersama') }); S.add(mkr('Bersama-sama<br>pertahankannya', 70, CREAM, 'center'), { anim: 'pop', x: 1230, y: 670, w: 620, at: at(1, 'mempertahankannya') });
  },
  // 40 – picture recap
  (S, { D }, at) => {
    const H = (k, n, t) => S.add(`<div style="display:flex;align-items:center;gap:30px"><span class="pill" style="font-size:56px">${n}</span>${mkr(t, 62)}</div>`, { anim: 'wipe', x: 100, y: 100, w: 1700, at: k, d: k ? 0 : -0.3, out: k < 3 ? O(k + 1) : undefined, sfx: false });
    H(0, '6.1', 'Kemasukan pengaruh komunis');
    strip(S, [[sailboat(D), 330, 'Dari <b>China</b> dan <b>Indonesia</b>', at(0, 'China')], [calendar(D, '30', 'APRIL 1930'), 280, 'PKM ditubuhkan di <span class="hl">Kuala Pilah</span>', at(0, '30 April')], [hall(D, 'PMFTU'), 400, 'Menyusup ke dalam <span class="hl">kesatuan sekerja</span>', at(0, 'menyusup'), 'gold']], { fs: 52, num: false, from: 0, out: O(1) });
    H(1, '6.2', 'Ancaman komunis');
    strip(S, [[calendar(D, '16', 'JUN 1948'), 190, 'Pembunuhan di <b>Sungai Siput</b>', at(1, '16 Jun')], [officer(D), 140, '<b>Gent</b> isytihar darurat', at(1, 'Gent')], [dredge(D), 260, 'Lumpuhkan <b>ekonomi</b>', at(1, 'melumpuhkan')], [train(D), 300, 'Rosakkan <b>infrastruktur</b>', at(1, 'merosakkan')], [D.wanita({ mood: 'sad' }), 120, 'Ancam <b>rakyat</b>', at(1, 'mengancam')], [police(D), 120, 'Ancam <b>pasukan keselamatan</b>', at(1, 'pasukan'), 'gold']], { cols: 3, fs: 42, num: false, from: 1, out: O(2) });
    H(2, '6.3', '9 langkah menangani');
    STEP9.forEach((t, i) => S.add(card(`<div style="display:flex;align-items:center;gap:20px">${mkr(i + 1, 92, RED)}${mkr(t, 44)}</div>`, { h: 200, color: i % 2 ? '' : 'gold' }), { anim: 'pop', x: 60 + (i % 3) * 606, y: 215 + Math.floor(i / 3) * 222, w: 588, at: at(2, ['Undang', 'pasukan', 'kad', 'Rancangan', 'pengampunan', 'Kempen', 'perintah', 'perang', 'Rundingan'][i]), out: O(3) }));
    H(3, '6.4', 'Kesan Zaman Darurat');
    strip(S, [[idCard(D), 270, 'Warganegara <b>bertambah</b>', at(3, 'warganegara')], [hall(D, 'MCA'), 215, '<b>MCA</b> ditubuhkan', at(3, 'MCA')], [D.star(), 180, 'Kemerdekaan <b>dipercepat</b>', at(3, 'kemerdekaan')], [K.moneybag(D), 160, 'Kos <b>tinggi</b>', at(3, 'kos')], [D.petani({ mood: 'sad' }), 120, 'Rakyat <b>menderita</b>', at(3, 'rakyat')], [`<div style="display:flex"><div style="width:50%">${envoy(D, 0)}</div><div style="width:50%">${envoy(D, 1)}</div></div>`, 230, 'Hubungan kaum <b>renggang</b>', at(3, 'hubungan')]], { cols: 3, fs: 42, num: false, from: 3, h: 540 });
    S.add(card(mkr('Darurat tamat: <span class="red">31 Julai 1960</span>', 50, NAVY, 'center'), { color: 'gold', pad: '10px' }), { anim: 'pop', x: 460, y: 790, w: 1000, at: at(3, 'Darurat tamat'), sfx: 'ding' });
  },
  // 41 – people and key words
  (S, { D }, at) => {
    const o1 = O(1);
    head(S, '5 tokoh <span class="red">wajib ingat</span>', { out: o1 });
    strip(S, [[officer(D), 190, '<b>GENT</b><br>isytihar darurat', at(0, 'Gent')], [officer(D, { sash: GOLD }), 190, '<b>GURNEY</b><br>lancar Rancangan Briggs', at(0, 'Gurney')], [D.person({ hat: 'songkok', hatColor: '#5E7D3A', shirt: '#5E7D3A', pants: NAVY }), 190, '<b>BRIGGS</b><br>Pengarah Operasi', at(0, 'Briggs Pengarah')], [officer(D, { shirt: GREY }), 190, '<b>TEMPLER</b><br>perang saraf', at(0, 'Templer')], [tunku(D), 190, '<b>TUNKU</b><br>Rundingan Baling', at(0, 'Tunku'), 'gold']], { fs: 42, num: false, from: 0, out: o1 }); S.illus({ x: 1690, y: 200, at: 0, d: 0.5, out: o1 });
    head(S, '10 kata kunci <span class="red">wajib ingat</span>', { at: 1, d: 0 });
    [['Comintern', 'Moscow', 'Comintern'], ['PKM', '30 April 1930', 'PKM'], ['Min Yuen', 'pembekal komunis', 'Min Yuen'], ['Kampung Baru', 'Rancangan Briggs', 'Kampung Baru'], ['Kawasan hitam / putih', 'aktif / bebas', 'kawasan hitam'], ['Cawangan Khas', '1950', 'Cawangan'], ['Senoi Praaq', 'Orang Asli', 'Senoi'], ['Home Guard', 'sukarela', 'Home'], ['MCA', '27 Februari 1949', 'MCA'], ['Perang saraf', 'Templer, 1952', 'perang saraf']].forEach(([k, s, w], i) =>
      S.add(`<div class="card notape ${i % 3 ? '' : 'gold'}" style="height:118px;padding:8px 26px;display:flex;align-items:center;justify-content:space-between">${mkr(k, 46)}<span class="t-label red" style="font-size:42px">${s}</span></div>`, { anim: 'pop', x: 80 + (i % 2) * 895, y: 210 + Math.floor(i / 2) * 134, w: 870, at: at(1, w) }));
  },
  // 42 – final quiz
  (S, { D }, at) => {
    quizPair(S, D, 5, 9, [['Siapakah pemimpin PKM dalam Rundingan Baling?', 'Chin Peng', ['Rashid Maidin', 'Chin Peng', 'Tan Cheng Lock']], ['Kad pengenalan diperkenalkan pada tahun berapa?', '1948', ['1948', '1950', '1952']]]);
    K.score(S, D, at);
  },
  // 43 – teaser
  (S, { D }, at) => {
    K.stage(S, 60, 160, 900, 700, { at: at(0, 'pemimpin'), d: -0.1 }); row(S, [envoy(D, 0), envoy(D, 1), envoy(D, 2)], { x: 110, step: 250, y: 200, w: 320, at: at(0, 'pemimpin') }); S.add(longTable(D), { anim: 'slideU', x: 80, y: 560, w: 860, at: at(0, 'pemimpin'), d: 0.3, z: 5, sfx: false });
    S.add(mkr('Sementara itu…', 84, CREAM), { ...NOW, x: 1060, y: 130, w: 800 }); S.add(D.star(), { anim: 'pop', x: 1290, y: 240, w: 260, at: at(0, 'merancang'), sfx: 'ding' });
    S.add(slab('KEMERDEKAAN', 108), { anim: 'stamp', x: 1030, y: 520, w: 830, at: at(0, 'kemerdekaan'), sfx: 'stamp', rot: -2 }); S.add(mkr('Bab 7: Usaha ke Arah Kemerdekaan', 48, GOLD, 'center'), { anim: 'fade', x: 1030, y: 720, w: 830, at: at(0, 'Bab 7') });
  },
];
function row3(D) { return `<div style="display:flex">${[boss(D), gerila(D), boss(D)].map((p) => `<div style="width:33%">${p}</div>`).join('')}</div>`; }
export const OPT = { 0: { bg: 'navy', chrome: false, transition: 'none' }, 1: { bg: 'dots', transition: 'wipe' }, 4: { bg: 'dots' }, 6: { bg: 'dots' }, 10: { bg: 'lined' }, 13: { bg: 'dots' }, 16: { bg: 'dots' }, 21: { bg: 'dots' }, 24: { bg: 'dots' }, 26: { bg: 'navy', chrome: false }, 28: { bg: 'dots' }, 33: { bg: 'dots' }, 36: { bg: 'dots' }, 39: { bg: 'navy', chrome: false, transition: 'zoom' }, 43: { bg: 'navy', chrome: false, transition: 'zoom' } };
