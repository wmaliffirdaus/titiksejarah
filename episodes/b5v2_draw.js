// Bab 5 v2: one native 16:9 drawing per scene, in the order of b5v2_script.js. Cues = line index + fraction of the spoken line.
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, officer, banner } from './b4lib.js';
import { doc, sign, longTable, chair, shop, shutter, calendar, road, wakilRaja, wakilUmno, wakilBritish, pill, mkr, head, strip, quizPair, nb, newspaper, hall, letter, door, flagRW, lock, idCard, envoy, tick10 } from './widelib.js';
import sample from './epB5s.js';
const CREAM = '#F3EBDD';
const body = (t, fs = 44, a = 'left', c = NAVY) => `<div class="t-body" style="font-size:${fs}px;line-height:1.14;text-align:${a};color:${c}">${nb(t)}</div>`;
const NEG = [[100.2, 6.44], [100.37, 6.0], [102.24, 6.0], [103.0, 5.2], [101.0, 4.6], [103.2, 3.8], [101.4, 3.2], [102.0, 2.75], [103.5, 1.75]];
const SELAT = [[100.4, 5.35], [102.3, 2.25]];
const PTM = (D, o = {}) => doc(D, 'PERSEKUTUAN|TANAH MELAYU', { fs: 42, seal: '1948', ...o });
const MU = (D) => doc(D, 'MALAYAN|UNION');
const crowns = (S, D, x, y, w, step, o) => { for (let i = 0; i < 9; i++) S.add(D.crown(), { anim: 'pop', x: x + i * step, y, w, ...o, d: (o.d || 0) + i * 0.09, sfx: i ? false : 'pop' }); };
const protest = (D) => [D.rakyat({ pose: 'cheer' }), D.wanita({ pose: 'cheer' }), D.rakyat({ pose: 'cheer', shirt: RED }), D.petani({ pose: 'cheer', prop: null })];
const bubble = (t, fs = 46) => `<div class="bubble" style="font-size:${fs}px;text-align:center">${t}</div>`;
const street = (S, D, a, o = {}) => {
  const N = [['KEDAI KOPI', GOLD], ['KEDAI KAIN', RED], ['KEDAI RUNCIT', PAPER], ['KEDAI ROTI', NAVY], ['KEDAI BUKU', GOLD]];
  N.forEach(([n, c], i) => {
    S.add(shop(D, n, c, i), { anim: 'slideU', x: 60 + i * 262, y: 380, w: 326, at: a, d: i * 0.05, dur: 0.4, sfx: i ? false : 'swish', z: 5 - i });
    S.add(shutter(D), { anim: 'wipeD', x: 94 + i * 262, y: 616, w: 262, at: o.shut, d: 0.2 + i * 0.32, dur: 0.4, sfx: 'stamp', z: 6 - i });
  });
  S.add(`<div style="height:10px;background:${NAVY};border-radius:6px"></div>`, { anim: 'fade', x: 40, y: 852, w: 1840, at: a, sfx: false, z: 1 });
};

export const DRAW = [
  // 0 – cold open
  (S, { D }) => {
    const o1 = { at: 1, d: -0.2 }, o2 = { at: 2.999, d: 0.1 };
    S.add(mkr('“Saya telah menurunkan tandatangan oleh sebab saya', 92, CREAM), { ...NOW, x: 110, y: 110, w: 960, out: o1 });
    S.add(`<div style="border:8px dashed ${GOLD};border-radius:16px;height:226px"></div>`, { ...NOW, x: 110, y: 570, w: 860, rot: -2, out: o1 });
    S.add(`<div style="background:${RED};color:${CREAM};border:8px solid ${CREAM};border-radius:16px;font-family:Marker;font-size:138px;line-height:210px;white-space:nowrap;height:226px;text-align:center;box-sizing:border-box">DIPAKSA…”</div>`, { anim: 'stamp', x: 110, y: 570, w: 860, at: 0.87, rot: -2, sfx: 'stamp', out: o1 });
    S.svg(D.sultan({ pose: 'present', mood: 'sad' }), { ...NOW, x: 1080, y: 170, w: 500, out: o1 });
    S.add(MU(D), { ...NOW, x: 1480, y: 330, w: 340, rot: 4, out: o1 });
    S.svg(sign(), { x: 1525, y: 652, w: 190, at: 0.45, dur: 1.4, rot: 4, out: o1 });
    S.illus({ x: 1120, y: 120, ...NOW, out: o1 });
    S.tag('SULTAN PERAK', 'surat bantahan baginda', { ...NOW, x: 1120, y: 810, w: 440, out: o1 });
    // two signatures
    S.add(MU(D), { anim: 'slideL', x: 150, y: 230, w: 460, at: 1, rot: -3, out: o2 });
    S.add(mkr('1945', 76, GOLD, 'center'), { anim: 'pop', x: 150, y: 116, w: 460, at: 1.05, sfx: false, out: o2 });
    S.svg(sign(), { x: 215, y: 660, w: 250, at: 1.07, dur: 1, rot: -3, out: o2 });
    S.add(calendar(D, '21', 'JAN 1948'), { anim: 'pop', x: 800, y: 240, w: 320, at: 1.25, out: { at: 2, d: 0 } });
    S.add(PTM(D), { anim: 'slideR', x: 1310, y: 230, w: 460, at: 1.6, rot: 3, out: o2 });
    S.add(mkr('1948', 76, GOLD, 'center'), { anim: 'pop', x: 1310, y: 116, w: 460, at: 1.62, sfx: false, out: o2 });
    S.svg(sign(NAVY), { x: 1375, y: 668, w: 250, at: 1.81, dur: 1, rot: 3, out: o2 });
    crowns(S, D, 640, 610, 66, 70, { at: 1.72, out: { at: 2, d: 0 } });
    S.arrow(660, 480, 1260, 480, { at: 2.1, color: GOLD, bend: -0.25, dur: 1, out: o2 });
    S.add(D.question(GOLD), { anim: 'pop', x: 895, y: 180, w: 130, at: 2.29, out: o2 });
    S.add(mkr('Siapa yang <span class="gold">diketepikan?</span>', 66, CREAM, 'center'), { anim: 'pop', x: 640, y: 560, w: 640, at: 2.65, out: o2 });
    // title
    S.add(mkr('BAB 5 · SEJARAH TINGKATAN 4', 48, GOLD), { anim: 'wipe', x: 120, y: 190, w: 1100, at: 3, sfx: false });
    S.add(mkr('Persekutuan<br>Tanah Melayu<br><span class="gold">1948</span>', 124, CREAM), { anim: 'zoom', x: 116, y: 270, w: 1150, at: 3.04 });
    S.mascot({ x: 1330, y: 150, w: 430, at: 3.1 });
    S.add(`<div class="card gold notape" style="padding:16px 24px 22px">${mkr('10 SOALAN KUIZ', 44, NAVY, 'center')}<div style="height:12px"></div>${tick10(0)}</div>`, { anim: 'slideU', x: 1290, y: 610, w: 520, at: 3.62, d: 0 });
  },
  // 1 – road map
  sample.scenes[1].draw,
  // 2 – 5.1 the table
  (S, { D }) => {
    head(S, 'Siapa di <span class="red">meja rundingan?</span>', { fs: 70 });
    S.add(pill('25 JULAI 1946', 46), { anim: 'pop', x: 1380, y: 108, w: 440, at: 0, d: 0.3 });
    let x = 62;
    [[4, (i) => wakilRaja(D, i), 'wakil Raja-raja Melayu', 0.13, RED], [3, () => wakilUmno(D), 'wakil UMNO', 0.38, NAVY], [6, () => wakilBritish(D), 'pegawai British', 0.78, RED]].forEach(([n, f, l, fr, c]) => {
      for (let i = 0; i < n; i++) S.add(chair(D, c), { anim: 'pop', x: x + 62 + i * 124, y: 400, w: 116, at: 0.2, d: ((x - 62) / 124 + i) * 0.28, sfx: i % 2 ? false : 'pop', out: { at: 1 + fr, d: i * 0.12 - 0.1 } });
      for (let i = 0; i < n; i++) S.add(f(i), { anim: 'slideU', x: x + i * 124, y: 330, w: 240, at: 1 + fr, d: i * 0.12, dur: 0.45, sfx: i ? false : 'pop' });
      const w = (n - 1) * 124 + 240;
      S.add(`<div style="display:flex;align-items:center;justify-content:center;gap:14px;white-space:nowrap"><span class="t-big" style="font-size:90px;color:${c}">${n}</span><span class="t-body" style="font-size:42px">${l}</span></div>`, { anim: 'pop', x: x - 20, y: 222, w: w + 40, at: 1 + fr, d: 0.35, sfx: false });
      x += n * 124 + 48;
    });
    S.add(longTable(D), { anim: 'slideU', x: 60, y: 540, w: 1800, at: 'start', d: 0, sfx: false });
    S.add(doc(D, 'PERJANJIAN|PERSEKUTUAN', { fs: 42 }), { anim: 'pop', x: 850, y: 600, w: 200, at: 0.8, rot: -4 });
    S.add(mkr('JAWATANKUASA KERJA', 56, GOLD, 'center'), { anim: 'wipe', x: 1090, y: 740, w: 740, at: 0.5 });
    S.tag("DATO' ONN JAAFAR", 'wakil UMNO', { x: 590, y: 690, w: 250, at: 1.5, out: { at: 2, d: 0 } });
    S.illus({ x: 90, y: 560, at: 1, d: 0.5 });
    S.add(`<div class="card gold notape" style="padding:14px 24px">${mkr('OGOS ➜ NOVEMBER 1946', 48, NAVY, 'center')}${body('awal Ogos hingga pertengahan November', 34, 'center')}</div>`, { anim: 'slideU', x: 100, y: 705, w: 710, at: 2.3, sfx: 'ding' });
  },
  // 3 – five proposals
  (S, { D }) => {
    head(S, '5 cadangan <span class="red">Jawatankuasa Kerja</span>');
    const m = D.map({ bounds: MALAYA, w: 300, land: S.land });
    strip(S, [
      [m.svg, 215, 'Satukan <b>9 negeri Melayu</b> + 2 Negeri-negeri Selat', 0.13], [D.crown(), 230, 'Pulihkan <span class="hl">kedaulatan</span> Raja-raja Melayu', 0.61, 'gold'],
      [D.rakyat({ pose: 'cheer' }), 190, 'Jaga <span class="hl">kedudukan istimewa</span> orang Melayu dan kepentingan sah kaum lain', 1.0],
      [hall(D, 'DEWAN'), 270, '<b>Dewan Perundangan Negeri</b> bagi setiap negeri', 1.39], [lock(D), 170, 'Syarat <span class="hl">kewarganegaraan</span> yang ketat', 1.72]], { fs: 42 });
  },
  // 4 – what is a federation
  (S, { D }) => {
    const at = S.map({ bounds: MALAYA, w: 700 }, { x: 90, y: 104, w: 690, at: 'start', d: -0.1, dur: 1.2 });
    NEG.concat(SELAT).forEach(([lo, la], i) => S.pin(at, lo, la, '', { at: 0.2, d: i * 0.13, size: 1.15, color: i < 9 ? RED : GOLD, sfx: i % 3 ? false : 'pop' }));
    S.add(mkr('Persekutuan =', 78), { anim: 'wipe', x: 860, y: 110, w: 980, at: 0 });
    S.add(body('gabungan <span class="hl">beberapa buah negeri</span> di bawah satu unit pentadbiran', 54), { anim: 'fade', x: 862, y: 210, w: 980, at: 0.2 });
    S.add(`<div class="card navy notape" style="padding:16px">${mkr('KERAJAAN PUSAT', 60, GOLD, 'center')}</div>`, { anim: 'pop', x: 1040, y: 390, w: 620, at: 0.72 });
    [0, 1, 2].forEach((i) => { S.arrow(1350, 510, 1040 + i * 310, 600, { at: 0.86, d: i * 0.1, color: NAVY }); S.add(D.palace(), { anim: 'pop', x: 910 + i * 310, y: 610, w: 250, at: 0.9, d: i * 0.1, sfx: i ? false : 'pop' }); });
    S.add(mkr('KERAJAAN NEGERI', 50, RED, 'center'), { anim: 'pop', x: 1000, y: 812, w: 700, at: 0.95, sfx: false });
  },
  // 5 – who was left outside
  (S, { D }) => {
    S.add(door(D, 'RUNDINGAN TERTUTUP'), { anim: 'zoom', x: 720, y: 116, w: 480, at: 'start', d: -0.2 });
    S.add(doc(D, 'PERJANJIAN', { fs: 46 }), { anim: 'pop', x: 890, y: 330, w: 140, at: 0.05, out: { at: 1, d: -0.1 } });
    [1, 2, 4].forEach((k, i) => S.add(envoy(D, k), { anim: 'slideL', x: 40 + i * 190, y: 330, w: 290, at: 0.34, d: i * 0.12, sfx: i ? false : 'pop' }));
    S.add(`<div class="card notape">${mkr('Tiada wakil <span class="red">bukan Melayu</span>', 52, NAVY, 'center')}</div>`, { anim: 'pop', x: 60, y: 130, w: 600, at: 0.42 });
    [D.rakyat({ mood: 'sad' }), D.wanita({ mood: 'sad' }), D.rakyat({ mood: 'sad', shirt: RED })].forEach((p, i) => S.add(p, { anim: 'slideR', x: 1200 + i * 190, y: 330, w: 290, at: 0.68, d: i * 0.12, sfx: i ? false : 'pop' }));
    S.add(`<div class="card notape">${mkr('Golongan radikal <span class="red">diketepikan</span>', 52, NAVY, 'center')}</div>`, { anim: 'pop', x: 1260, y: 130, w: 600, at: 0.8 });
    S.illus({ x: 60, y: 760, at: 0.4 });
    S.add(D.question(RED), { anim: 'pop', x: 875, y: 330, w: 170, at: 1, sfx: 'ding' });
  },
  // 6 – PUTERA: six organisations
  (S, { D }) => {
    S.add(mkr('Rundingan <span class="red">tertutup?</span>', 90, NAVY, 'center'), { anim: 'pop', x: 360, y: 300, w: 1200, at: 0.28, out: { at: 0.66 } });
    S.add([0, 1, 2].map((i) => `<div style="display:inline-block;width:33%">${protest(D)[i]}</div>`).join(''), { anim: 'slideU', x: 560, y: 430, w: 800, at: 0.03, out: { at: 1, d: -0.1 } });
    S.add(`<div class="card gold notape" style="padding:14px 20px">${mkr('PUTERA <span class="red">=</span> Pusat Tenaga Rakyat', 72, NAVY, 'center')}</div>`, { anim: 'pop', x: 330, y: 100, w: 1260, at: 0.69, sfx: 'ding' });
    [['PKMM', 'Dr. Burhanuddin al-Helmi', 1.0, 'Parti Kebangsaan Melayu Malaya'], ['API', 'Ahmad Boestamam', 1.42, 'Angkatan Pemuda Insaf'], ['AWAS', 'Shamsiah Fakeh', 1.69, 'Angkatan Wanita Sedar'], ['GERAM', 'Aziz Ishak & Abdul Samad Ismail', 2.13, 'Gerakan Angkatan Muda'], ['HIZBUL MUSLIMIN', 'Abu Bakar al-Baqir', 2.49, ''], ['BATAS', 'Musa Ahmad', 2.8, 'Barisan Tani Malaya']].forEach(([a, n, c, full], i) => {
      const x = 46 + i * 306;
      S.add([D.person({ hat: 'songkok', shirt: '#3F5DA8', pose: 'cheer' }), D.person({ hat: 'songkok', shirt: RED, pose: 'cheer' }), D.wanita({ pose: 'cheer' }), D.person({ hat: 'hair', shirt: PAPER, pose: 'cheer' }), D.person({ hat: 'serban', shirt: GOLD, pose: 'cheer' }), D.person({ hat: 'caping', shirt: '#6E8BC8', pose: 'cheer' })][i], { anim: 'slideU', x: x + 24, y: 420, w: 250, at: c, sfx: 'pop' });
      S.add(banner(D, a, i % 2 ? GOLD : PAPER), { anim: 'pop', x: x - 4, y: 240, w: 306, at: c, d: 0.15, sfx: false });
      S.add(`<div class="card notape" style="padding:8px 8px 10px;height:142px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center">${body(`<b>${n}</b>`, 33, 'center')}${full ? `<div class="t-label red" style="font-size:25px;line-height:1;text-align:center">${full}</div>` : ''}</div>`, { anim: 'pop', x, y: 742, w: 292, at: c, d: 0.4, sfx: false });
    });
    S.illus({ x: 60, y: 200, at: 1, d: 0.3 });
  },
  // 7 – the radical nationalists' contribution
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.15 };
    S.add(mkr('Kenapa digelar <span class="red">“radikal”?</span>', 100), { anim: 'wipe', x: 110, y: 130, w: 1700, at: 'start', d: -0.1, out: o1 });
    [0, 2, 1].forEach((k, i) => S.add(protest(D)[k], { anim: 'slideU', x: 90 + i * 230, y: 320, w: 380, at: 0.3, d: i * 0.12, sfx: i ? false : 'pop', out: o1 }));
    S.add(`<div class="card red notape">${mkr('Berani menentang British<br><span class="gold">secara terbuka</span>', 74, CREAM)}</div>`, { anim: 'pop', x: 920, y: 400, w: 920, at: 0.5, out: o1 });
    S.illus({ x: 110, y: 270, at: 0.4, out: o1 });
    head(S, 'Sumbangan sejak <span class="red">penghujung 1930-an</span>', { at: 1, d: 0, out: o2 });
    const m = D.map({ bounds: MALAYA, w: 300, land: S.land });
    strip(S, [[D.star(), 210, 'Melaungkan <span class="hl">kemerdekaan</span>', 1.05], [m.svg, 290, 'Menyatukan <span class="hl">seluruh Tanah Melayu</span>', 1.52], [D.cross(), 220, '<span class="hl">Enggan berkompromi</span> dengan penjajah', 1.76, 'gold']], { fs: 54, from: 1, out: o2 });
    head(S, 'Suara <span class="red">rakyat</span>', { at: 2, d: 0 });
    S.add(newspaper(D, 'SUARA RAKYAT'), { anim: 'pop', x: 110, y: 210, w: 530, at: 2.38, rot: -3 });
    S.tag('AHMAD BOESTAMAM', 'menerbitkan akhbar', { x: 420, y: 760, w: 420, at: 2.3 });
    S.add(`<div class="card notape">${body('✓ hak <span class="hl">semua kaum</span><br>✓ bebas <b>bersuara</b>, <b>berhimpun</b> dan menerbitkan <b>akhbar</b>', 50)}</div>`, { anim: 'slideR', x: 900, y: 210, w: 920, at: 2.08 });
    S.add(`<div class="t-big red" style="font-size:230px;white-space:nowrap">53 000+</div>`, { anim: 'pop', x: 890, y: 460, w: 960, at: 2.7, sfx: 'ding' });
    S.add(body('ahli PKMM (anggaran, Julai 1947)', 54), { anim: 'fade', x: 900, y: 710, w: 940, at: 2.8 });
  },
  // 8 – AMCJA
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.1 };
    S.add(banner(D, 'AMCJA', GOLD), { anim: 'pop', x: 110, y: 110, w: 860, at: 0.18, out: o1 });
    S.add(body('All Malaya Council of Joint Action', 52, 'center'), { anim: 'fade', x: 110, y: 492, w: 860, at: 0.24, out: o1 });
    S.add(D.person({ hat: 'hair', shirt: PAPER, pants: NAVY, sash: GOLD, pose: 'present' }), { anim: 'slideU', x: 360, y: 530, w: 270, at: 0.38, sfx: 'pop', out: o1 });
    S.tag('TAN CHENG LOCK', 'Pengerusi AMCJA', { x: 640, y: 640, w: 400, at: 0.45, out: o1 });
    S.illus({ x: 200, y: 800, at: 0.45, out: o1 });
    S.add(chair(D), { anim: 'pop', x: 1290, y: 330, w: 370, at: 0.67, out: o1 });
    S.add(mkr('Jawatankuasa Kerja:<br><span class="red">tiada wakil bukan Melayu</span>', 56, NAVY, 'center'), { anim: 'pop', x: 1050, y: 150, w: 850, at: 0.78, out: o1 });
    S.add(banner(D, 'PUTERA', PAPER), { anim: 'slideL', x: 110, y: 250, w: 780, at: 1, out: o2 });
    S.add(banner(D, 'AMCJA', GOLD), { anim: 'slideR', x: 1030, y: 250, w: 780, at: 1.2, out: o2 });
    S.add(mkr('+', 220, RED, 'center'), { anim: 'stamp', x: 860, y: 300, w: 200, at: 1.48, sfx: 'stamp', out: o2 });
    head(S, 'Siapa di dalam <span class="red">AMCJA?</span>', { at: 2, d: 0 });
    [['PMFTU', 'Pan-Malayan Federation of Trade Union', 'Setiausaha: Chan Loo', 2.13], ['MDU', 'Malayan Democratic Union', 'Pengerusi: John Eber', 2.29], ['MIC', 'Malayan Indian Congress', 'Presiden: John Thivy', 2.53]].forEach(([a, f, n, c], i) =>
      S.add(`<div class="card notape ${i === 1 ? 'gold' : ''}" style="height:350px;padding:26px 20px;display:flex;flex-direction:column;justify-content:space-between">${mkr(a, 100, RED, 'center')}${body(f, 42, 'center')}${body(`<b>${n}</b>`, 44, 'center')}</div>`, { anim: 'pop', x: 80 + i * 600, y: 220, w: 560, at: c }));
    S.add(`<div class="card red notape" style="padding:22px">${mkr('Pandangan AMCJA: British <span class="gold">tunduk</span> kepada tuntutan UMNO', 52, CREAM, 'center')}</div>`, { anim: 'slideU', x: 80, y: 650, w: 1760, at: 2.75 });
    S.add(body('Penubuhan Jawatankuasa Kerja dianggap tidak demokratik', 42, 'center'), { anim: 'fade', x: 80, y: 800, w: 1760, at: 2.85, sfx: false });
  },
  // 9 – two sets of proposals become one book
  (S, { D }) => {
    const o1 = { at: 1, d: -0.05 };
    const paper = (t, L, c) => `<div class="card tear" style="padding:26px 34px 50px">${mkr(t, 56, c)}<div style="height:10px"></div>${L.map((l) => body('• ' + l, 40)).join('')}</div>`;
    S.add(pill('AKHIR MAC 1947', 48), { anim: 'pop', x: 660, y: 104, w: 600, at: 0.06, out: o1 });
    S.add(paper('Cadangan PUTERA', ['Kedudukan bahasa Melayu', 'Pertahanan dan hal ehwal luar negeri', 'Syarat kewarganegaraan', 'Bendera dan lagu kebangsaan'], RED), { anim: 'slideL', x: 90, y: 240, w: 820, at: 0.5, out: o1 });
    S.add(paper('Cadangan AMCJA', ['Penyatuan dengan Singapura', 'Kerajaan pusat yang kuat', 'Raja Berperlembagaan', 'Kemajuan politik dan ekonomi orang Melayu', 'Adat istiadat dan agama Islam', 'Syarat kewarganegaraan'], NAVY), { anim: 'slideR', x: 1010, y: 240, w: 820, at: 0.7, out: o1 });
    S.add(mkr('+', 160, RED, 'center'), { anim: 'stamp', x: 880, y: 380, w: 160, at: 0.89, sfx: 'stamp', out: o1 });
    S.svg(D.book('PERLEMBAGAAN|RAKYAT', RED, { size: 17 }), { x: 190, y: 150, w: 520, at: 1, d: 0.1 });
    S.add(pill('JULAI 1947', 46), { anim: 'pop', x: 800, y: 130, w: 420, at: 1.05 });
    S.add(mkr('Dikemukakan <span class="red">PUTERA-AMCJA</span>', 58), { anim: 'wipe', x: 830, y: 225, w: 1000, at: 1.58 });
    [['1', 'Tanah Melayu disatukan dengan <span class="hl">Singapura</span>', 2.2], ['2', '<span class="hl">Bahasa Melayu</span> sebagai bahasa kebangsaan dan bahasa rasmi', 2.59]].forEach(([n, t, at], i) =>
      S.card(`<div style="display:flex;gap:26px;align-items:center"><span class="t-big red" style="font-size:110px">${n}</span><span class="t-body" style="font-size:54px;line-height:1.1">${t}</span></div>`, { anim: 'slideR', x: 820, y: 350 + i * 240, w: 980, at, notape: true }));
  },
  // 10 – the other eight points
  (S, { D }) => {
    head(S, 'Perlembagaan Rakyat: <span class="red">8 lagi kandungan</span>', { fs: 62 });
    strip(S, [
      [hall(D, 'DEWAN'), 190, 'Dewan perundangan yang <span class="hl">dipilih</span>', 0.09], [idCard(D), 200, '<span class="hl">Kewarganegaraan sama</span>: tinggal tetap dan taat setia', 0.24], [D.sultan(), 118, 'Raja-raja Melayu: <span class="hl">Raja Berperlembagaan</span>', 0.67, 'gold'],
      [D.crown(), 150, 'Islam & adat Melayu di bawah <span class="hl">orang Melayu</span>', 1.0], [D.coins(), 150, 'Perhatian khas: <span class="hl">kemajuan orang Melayu</span>', 1.47], [D.shield(), 135, 'Pertahanan & hal ehwal luar <span class="hl">bersama British</span>', 2.0], [idCard(D, 'MELAYU'), 190, 'Kewarganegaraan dinamakan <span class="hl">Melayu</span>', 2.48, 'gold'], [flagRW(D), 165, 'Bendera berlatar <span class="hl">merah dan putih</span>', 2.77]],
    { cols: 4, y: 200, h: 680, gap: 20, fs: 37, first: 3, nfs: 54 });
  },
  // 11 – rejected, then hartal
  (S, { D }) => {
    const out = { at: 0.22 };
    S.svg(D.book('PERLEMBAGAAN|RAKYAT', RED, { size: 17 }), { ...NOW, x: 640, y: 120, w: 600, out });
    S.stamp('DITOLAK', { x: 540, y: 390, w: 800, at: 0.08, fs: 170, rot: -12, style: 'text-align:center', out });
    street(S, D, 0.235, { shut: 0.33 });
    S.add(mkr('<span class="red">Hartal:</span> kedai ditutup sebagai bantahan', 58), { anim: 'wipe', x: 110, y: 150, w: 1330, at: 0.33, dur: 1, out: { at: 1, d: -0.1 } });
    S.add(body('PUTERA-AMCJA membantah penolakan British', 44), { anim: 'fade', x: 114, y: 250, w: 1300, at: 0.45, sfx: false, out: { at: 1, d: -0.1 } });
    S.add(calendar(D, '20', 'OKT 1947'), { anim: 'pop', x: 1480, y: 130, w: 330, at: 0.44, sfx: 'ding' });
    S.add(mkr('Hari Hartal <span class="red">Se-Malaya</span>', 33, NAVY, 'center'), { anim: 'pop', x: 1440, y: 492, w: 420, at: 0.84, sfx: false });
    S.add(mkr('<span class="red">Hartal</span> = tutup kedai, hentikan semua ekonomi', 54), { anim: 'wipe', x: 110, y: 130, w: 1360, at: 1, dur: 1 });
    S.add(body('kilang · sekolah · pejabat · ladang turut ditutup', 44), { anim: 'fade', x: 114, y: 210, w: 1300, at: 1.15, sfx: false });
    S.stamp('TANPA KEGANASAN', { x: 110, y: 272, w: 800, at: 1.27, fs: 62, rot: -1, style: 'white-space:nowrap' });
    S.add(`<div class="card gold notape" style="padding:12px 14px">${mkr('SERUAN<br>20 SEPT 1947', 44, NAVY, 'center')}</div>`, { anim: 'pop', x: 1450, y: 560, w: 400, at: 1.42 });
    S.add(`<div class="card notape" style="padding:12px 14px">${body('disokong <b>Dewan Perniagaan Cina</b>', 38, 'center')}</div>`, { anim: 'slideU', x: 1450, y: 712, w: 400, at: 1.9 });
  },
  // 12
  (S, { D }) => quizPair(S, D, 1, 1, [['Bilakah Jawatankuasa Kerja ditubuhkan?', '25 Julai 1946', ['25 Julai 1946', '1 Februari 1948', '20 Oktober 1947']], ['Siapakah pengerusi AMCJA?', 'Tan Cheng Lock', ['Dr. Burhanuddin al-Helmi', 'Tan Cheng Lock', 'Ahmad Boestamam']]]),
  // 13 – 5.2 question
  (S, { D }) => {
    S.add(MU(D), { anim: 'slideL', x: 130, y: 150, w: 440, at: 0, d: -0.3, rot: -3 });
    S.add(D.cross(), { anim: 'stamp', x: 200, y: 270, w: 300, at: 0.2 });
    S.add(mkr('Mengapa British<br><span class="red">berubah fikiran?</span>', 84, NAVY, 'center'), { anim: 'pop', x: 570, y: 180, w: 780, at: 0 });
    S.add(PTM(D), { anim: 'slideR', x: 1350, y: 150, w: 440, at: 0.6, rot: 3 });
    [1, 2, 3].forEach((n, i) => S.add(`<div class="card gold notape" style="padding:14px">${mkr(`FAKTOR ${n}`, 29, NAVY, 'center')}${mkr('?', 110, RED, 'center')}</div>`, { anim: 'pop', x: 630 + i * 226, y: 480, w: 206, at: 0.42, d: i * 0.18 }));
  },
  // 14 – factor 1
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.15 };
    S.add(calendar(D, '1', 'FEB 1948'), { anim: 'pop', x: 170, y: 170, w: 560, at: 0.12, out: o1 });
    S.add(mkr('Persekutuan Tanah Melayu<br><span class="red">ditubuhkan secara rasmi</span>', 64), { anim: 'wipe', x: 840, y: 180, w: 1040, at: 0, out: o1 });
    S.add(PTM(D, { rows: 4 }), { anim: 'slideU', x: 1150, y: 360, w: 360, at: 0.66, out: o1 });
    S.svg(sign(NAVY), { x: 1200, y: 700, w: 200, at: 0.85, dur: 0.9, out: o1 });
    crowns(S, D, 170, 780, 90, 96, { at: 0.74, out: o1 });
    head(S, '<span class="red">Faktor 1:</span> orang Melayu menentang Malayan Union', { fs: 60, at: 1, d: 0, out: o2 });
    for (let i = 0; i < 8; i++) S.add(protest(D)[i % 4], { anim: 'slideU', x: 40 + i * 140, y: i % 2 ? 420 : 360, w: 310, at: 1.12, d: i * 0.07, sfx: i ? false : 'pop', z: i % 2 ? 3 : 2, out: o2 });
    S.add(banner(D, 'TOLAK MALAYAN UNION', GOLD), { anim: 'pop', x: 340, y: 172, w: 520, at: 1.28, out: o2, z: 1 });
    S.add(officer(D, { pose: 'point' }), { anim: 'slideR', x: 1500, y: 420, w: 350, at: 1.45, sfx: 'pop', out: o2 });
    S.tag('GAMMANS', 'Ahli Parlimen British', { x: 1260, y: 750, w: 350, at: 1.48, out: o2 });
    S.add(`<div class="card notape">${mkr('Amaran: <span class="red">huru-hara</span> akan berlaku jika Malayan Union diteruskan', 48, NAVY, 'center')}</div>`, { anim: 'pop', x: 1290, y: 210, w: 560, at: 1.61, sfx: 'ding', out: o2 });
    S.illus({ x: 1690, y: 830, at: 1.48, out: o2 });
    head(S, 'Bantahan sampai ke <span class="red">Parlimen British</span>', { at: 2, d: 0 });
    S.add(officer(D, { pose: 'hold' }), { anim: 'slideL', x: 90, y: 280, w: 330, at: 2, sfx: 'pop' }); S.add(officer(D, { pose: 'hold', sash: GOLD }), { anim: 'slideL', x: 330, y: 280, w: 330, at: 2.11, sfx: 'pop' });
    S.tag('GAMMANS', '', { x: 130, y: 730, w: 240, at: 2.03 }); S.tag('REES WILLIAMS', '', { x: 330, y: 790, w: 320, at: 2.13 });
    S.add(hall(D, 'PARLIMEN BRITISH', NAVY), { anim: 'zoom', x: 1130, y: 230, w: 720, at: 2.45 });
    S.arrow(690, 480, 1110, 480, { at: 2.45, color: RED, bend: -0.2 });
    S.add(letter(D), { anim: 'stamp', x: 750, y: 540, w: 300, at: 2.76, rot: -5, sfx: 'ding' });
    S.add(mkr('Surat Sultan Perak', 42, RED, 'center'), { anim: 'pop', x: 715, y: 755, w: 420, at: 2.8, sfx: false });
    S.illus({ x: 110, y: 230, at: 2 });
  },
  // 15 – factor 2
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 };
    head(S, '<span class="red">Faktor 2:</span> cadangan Raja-raja Melayu dan UMNO', { fs: 60, at: 0, d: -0.3 });
    S.add(D.palace(), { anim: 'zoom', x: 620, y: 210, w: 680, at: 0.04, out: o1 });
    S.add(calendar(D, '27', 'MEI 1946'), { anim: 'pop', x: 110, y: 210, w: 400, at: 0.27, out: o1 });
    S.add(officer(D, { pose: 'present' }), { anim: 'slideL', x: 90, y: 560, w: 250, at: 0.6, sfx: 'pop', out: o1 }); S.add(officer(D, { pose: 'present', sash: GOLD }), { anim: 'slideL', x: 480, y: 560, w: 250, at: 0.71, sfx: 'pop', out: o1 });
    S.tag('MALCOLM MACDONALD', 'Gabenor Jeneral', { x: 290, y: 690, w: 240, at: 0.63, out: o1 }); S.tag('SIR EDWARD GENT', 'Gabenor Malayan Union', { x: 690, y: 740, w: 330, at: 0.73, out: o1 });
    [0, 1, 2].forEach((i) => S.add(D.sultan({ cape: i % 2 ? NAVY : RED }), { anim: 'slideR', x: 1220 + i * 190, y: 440, w: 310, at: 0.83, d: i * 0.12, sfx: i ? false : 'pop', out: o1 }));
    S.add(pill('KUALA KANGSAR', 50), { anim: 'pop', x: 1290, y: 260, w: 520, at: 0.91, out: o1 });
    S.illus({ x: 1690, y: 835, at: 0.7, out: o1 });
    strip(S, [[D.payung(), 230, 'Taraf <span class="hl">naungan</span>, bukan tanah jajahan', 1.23], [doc(D, 'BAHARU', { fs: 60 }), 190, 'Perjanjian <span class="hl">baharu</span> ganti Malayan Union', 1.44], [officer(D), 200, '<span class="hl">Pesuruhjaya Tinggi</span> ganti Gabenor', 1.63, 'gold'], [D.scales(), 230, 'Raja <span class="hl">berkuasa</span> dalam perundangan', 2.16], [doc(D, 'NEGERI-NEGERI|MELAYU', { fs: 40 }), 190, 'Nama <span class="hl">Negeri-negeri Melayu</span> mesti ada', 2.42]], { from: 1, fs: 44 });
  },
  // 16 – where the talks happened
  (S, { D }) => {
    const at = S.map({ bounds: MALAYA, w: 700 }, { x: 90, y: 104, w: 690, at: 'start', d: -0.1, dur: 1.2 });
    S.add(mkr('Ruang rundingan <span class="red">dibuka</span>', 72), { anim: 'wipe', x: 860, y: 110, w: 1000, at: 0 });
    const stop = (lo, la, c, label) => S.pin(at, lo, la, label, { at: c, size: 1.5, fs: 46, sfx: 'ding' });
    stop(100.35, 5.4, 0.36, 'Pulau Pinang'); stop(101.69, 3.15, 0.64, 'Kuala Lumpur');
    S.add(`<div class="card notape" style="display:flex;gap:26px;align-items:center;padding:14px 24px"><div style="width:120px;flex:none">${officer(D)}</div><div>${mkr('MEI 1946 · PULAU PINANG', 44, RED)}${body('Gent bertemu <b>wakil UMNO</b>', 46)}</div></div>`, { anim: 'slideR', x: 850, y: 225, w: 990, at: 0.1 });
    S.add(`<div class="card gold notape" style="padding:18px 24px">${mkr("18 JULAI 1946 · KING'S HOUSE", 48, RED)}${body("Dato' Onn Jaafar dan Raja-raja Melayu", 46)}</div>`, { anim: 'slideR', x: 850, y: 440, w: 990, at: 0.43 });
    S.add(wakilUmno(D), { anim: 'pop', x: 860, y: 625, w: 195, at: 0.74 }); S.add(D.sultan(), { anim: 'pop', x: 1040, y: 625, w: 195, at: 0.82 });
    S.add(bubble('<b class="red">Cadangan balas!</b>', 60), { anim: 'pop', x: 1270, y: 690, w: 560, at: 0.9, sfx: 'ding' });
    S.illus({ x: 1680, y: 830, at: 0.75 });
  },
  // 17 – factor 3
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.15 };
    head(S, '<span class="red">Faktor 3:</span> sokongan pentadbir British', { fs: 62, at: 0, d: -0.3 });
    strip(S, [[D.shield(), 300, '<span class="hl">Keamanan</span>', 0.57], [D.scales(), 360, '<span class="hl">Kestabilan</span>', 0.72], [D.coins(), 330, 'Menarik <span class="hl">pelabur</span>', 0.84, 'gold']], { fs: 66, num: false, from: 0, out: o1 });
    S.add(D.globe(), { anim: 'zoom', x: 120, y: 260, w: 520, at: 1.05, out: o2 });
    S.add(`<div class="card notape" style="padding:28px 34px">${mkr('DEKOLONISASI', 96, RED)}${body('proses ke arah <span class="hl">berkerajaan sendiri</span>', 62)}</div>`, { anim: 'pop', x: 730, y: 240, w: 1110, at: 1.2, out: o2 });
    S.add(`<div class="card gold notape" style="padding:22px 34px">${mkr('PIAGAM ATLANTIK · OGOS 1941', 56)}${body('dirangka Britain dan Amerika Syarikat', 46)}</div>`, { anim: 'slideU', x: 730, y: 590, w: 1110, at: 1.7, out: o2 });
    S.add(officer(D, { pose: 'present' }), { anim: 'slideL', x: 110, y: 260, w: 440, at: 2, sfx: 'pop' });
    S.tag('SIR RALPH HONE', 'pegawai tinggi British', { x: 170, y: 800, w: 400, at: 2.12 });
    S.add(D.sultan(), { anim: 'slideU', x: 760, y: 260, w: 440, at: 2.35, sfx: 'pop' });
    S.arrow(1190, 470, 1330, 470, { at: 2.57, color: RED });
    S.add(hall(D, 'PENTADBIRAN'), { anim: 'pop', x: 1340, y: 270, w: 500, at: 2.65 });
    S.add(mkr('Libatkan Raja-raja Melayu,<br><span class="red">berasaskan perlembagaan</span>', 50, NAVY, 'center'), { anim: 'pop', x: 1080, y: 710, w: 800, at: 2.7 });
    S.illus({ x: 120, y: 220, at: 2 });
  },
  // 18
  (S, { D }) => quizPair(S, D, 2, 3, [['Di manakah MacDonald dan Gent bertemu Raja-raja Melayu pada 27 Mei 1946?', 'Kuala Kangsar', ['Kuala Kangsar', 'Pulau Pinang', 'Johor Bahru']], ['Apakah maksud dekolonisasi?', 'Proses ke arah berkerajaan sendiri', ['Proses ke arah berkerajaan sendiri', 'Protes menutup kedai', 'Penyatuan negeri Melayu']]]),
  // 19 – 5.3 split screen, then four doors
  (S, { D }) => {
    const out = { at: 2, d: -0.1 };
    S.add(`<div style="width:960px;height:790px;background:${RED}"></div>`, { anim: 'slideL', x: 0, y: 92, w: 960, at: 0, d: -0.5, sfx: false, out });
    S.add(`<div style="width:960px;height:790px;background:${NAVY}"></div>`, { anim: 'slideR', x: 960, y: 92, w: 960, at: 0, d: -0.5, sfx: false, out });
    S.add(mkr('MALAYAN UNION', 72, CREAM, 'center'), { anim: 'fade', x: 40, y: 120, w: 880, at: 0, d: -0.2, sfx: false, out }); S.add(mkr('PERSEKUTUAN 1948', 72, GOLD, 'center'), { anim: 'fade', x: 1000, y: 120, w: 880, at: 0, d: -0.2, sfx: false, out });
    const card = (t, c) => `<div class="card notape ${c}" style="padding:22px">${mkr(t, 76, NAVY, 'center')}</div>`;
    S.add(card('Gabenor?', ''), { anim: 'pop', x: 130, y: 280, w: 700, at: 0, out }); S.add(card('Pesuruhjaya Tinggi?', 'gold'), { anim: 'pop', x: 1010, y: 280, w: 860, at: 0.22, out });
    S.add(card('Jajahan?', ''), { anim: 'pop', x: 130, y: 470, w: 700, at: 0.61, out }); S.add(card('Naungan?', 'gold'), { anim: 'pop', x: 1090, y: 470, w: 700, at: 0.8, out });
    S.add(D.vs(), { anim: 'stamp', x: 820, y: 610, w: 280, at: 1.05, sfx: 'stamp', out });
    head(S, '4 ciri <span class="red">Persekutuan Tanah Melayu 1948</span>', { at: 2.1, d: 0 });
    S.add(calendar(D, '20', 'NOV 1946'), { anim: 'pop', x: 100, y: 230, w: 420, at: 2.16 });
    S.add(body('Rangka perjanjian <b>dibentangkan</b> kepada Raja-raja Melayu, wakil British dan UMNO', 42, 'center'), { anim: 'fade', x: 90, y: 690, w: 440, at: 2.3 });
    ['Pentadbiran', 'Kuasa Raja-raja Melayu', 'Perundangan', 'Kewarganegaraan'].forEach((t, i) => S.add(`<div class="card notape ${i % 2 ? 'gold' : ''}" style="padding:12px 30px;height:140px;display:flex;align-items:center;gap:34px">${mkr(i + 1, 90, RED)}${mkr(t, 60)}</div>`, { anim: 'slideR', x: 640, y: 222 + i * 164, w: 1190, at: 2.72, d: i * 0.28 }));
  },
  // 20 – feature 1
  (S, { D }) => {
    head(S, '<span class="red">Ciri 1:</span> Pentadbiran', { at: 0, d: -0.3 });
    const at = S.map({ bounds: MALAYA, w: 620 }, { x: 80, y: 200, w: 610, at: 0, d: -0.1, dur: 1.2 });
    NEG.forEach(([lo, la], i) => S.pin(at, lo, la, '', { at: 0.23, d: i * 0.1, sfx: i % 3 ? false : 'pop' }));
    SELAT.forEach(([lo, la], i) => S.pin(at, lo, la, '', { at: 0.41, d: i * 0.2, color: GOLD, size: 1.2 }));
    const [sx, sy] = at(103.85, 1.3); S.add(D.cross(), { anim: 'stamp', x: sx - 42, y: sy - 42, w: 84, at: 0.67 });
    S.add(`<div class="card gold notape" style="padding:18px">${mkr('<span class="red">9</span> + <span class="red">2</span> = 11 negeri', 92, NAVY, 'center')}</div>`, { anim: 'pop', x: 800, y: 260, w: 1020, at: 0.41, d: 0.3, out: { at: 1, d: -0.1 } });
    S.add(body('<b class="red">9</b> negeri Melayu + <b class="red">2</b> Negeri-negeri Selat', 54, 'center'), { anim: 'fade', x: 800, y: 450, w: 1020, at: 0.5, out: { at: 1, d: -0.1 } });
    S.add(`<div class="card red notape" style="padding:18px">${mkr('SINGAPURA: tanah jajahan berasingan', 50, CREAM, 'center')}</div>`, { anim: 'slideU', x: 800, y: 600, w: 1020, at: 0.67, out: { at: 1, d: -0.1 } });
    S.add(officer(D, { pose: 'present' }), { anim: 'pop', x: 770, y: 120, w: 230, at: 1.1 });
    S.add(`<div class="card navy notape" style="padding:16px">${mkr('PESURUHJAYA TINGGI BRITISH', 48, GOLD, 'center')}</div>`, { anim: 'pop', x: 1000, y: 200, w: 850, at: 1.22 });
    S.add(pill('kuasa eksekutif', 40), { anim: 'pop', x: 1200, y: 300, w: 450, at: 2.09, sfx: 'ding' });
    const box = (a, b) => `<div class="card notape" style="height:150px;padding:14px;display:flex;align-items:center;justify-content:center">${mkr(`Majlis <span class="red">${a}</span><br>Persekutuan`, 44, NAVY, 'center')}</div>`;
    S.arrow(1300, 385, 1080, 430, { at: 1.46, color: NAVY }); S.arrow(1520, 385, 1610, 430, { at: 1.77, color: NAVY });
    S.add(box('Mesyuarat'), { anim: 'pop', x: 790, y: 440, w: 510, at: 1.5 }); S.add(box('Perundangan'), { anim: 'pop', x: 1340, y: 440, w: 510, at: 1.79 });
    S.add(body('ahli <b>rasmi</b> + <b>tidak rasmi</b><br>(dilantik Pesuruhjaya Tinggi)', 38, 'center'), { anim: 'fade', x: 780, y: 610, w: 530, at: 2.3 });
    [0, 1, 2, 3].forEach((k, i) => S.add(envoy(D, k), { anim: 'pop', x: 1370 + i * 108, y: 590, w: 130, at: 2.72, d: i * 0.1, sfx: i ? false : 'pop' }));
    S.add(`<div class="card gold notape" style="display:flex;align-items:center;justify-content:center;gap:24px;padding:8px"><div style="width:86px">${D.coins()}</div>${body('Kerajaan Persekutuan urus <b>kewangan</b> dan kepentingan bersama', 42)}</div>`, { anim: 'slideU', x: 790, y: 776, w: 1060, at: 2.83 });
    S.illus({ x: 780, y: 415, at: 1.15, out: { at: 1.4 } });
  },
  // 21 – features 2 and 3
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.15 };
    head(S, '<span class="red">Ciri 2:</span> Kuasa Raja-raja Melayu', { at: 0, d: -0.3, out: o1 });
    crowns(S, D, 110, 240, 170, 190, { at: 0.25, out: o1 });
    S.add(`<div class="card navy notape" style="padding:16px">${mkr('MAJLIS RAJA-RAJA', 72, GOLD, 'center')}</div>`, { anim: 'pop', x: 480, y: 390, w: 960, at: 0.32, out: o1 });
    S.add(D.sultan({ pose: 'present' }), { anim: 'slideU', x: 200, y: 540, w: 260, at: 0.56, sfx: 'pop', out: o1 });
    S.add(doc(D, 'RANG|UNDANG-UNDANG', { fs: 40 }), { anim: 'pop', x: 480, y: 560, w: 235, at: 0.66, out: o1 });
    S.add(D.check(), { anim: 'stamp', x: 560, y: 620, w: 140, at: 0.78, sfx: 'ding', out: o1 });
    S.add(mkr('Peringkat negeri:<br><span class="red">sultan mengesahkan</span><br>rang undang-undang', 62), { anim: 'wipe', x: 800, y: 590, w: 1050, at: 0.6, out: o1 });
    head(S, '<span class="red">Ciri 3:</span> Perundangan', { at: 1, d: 0 });
    const step = (ic, w, t) => `<div style="display:flex;flex-direction:column;align-items:center;gap:22px"><div style="width:${w}px">${ic}</div>${mkr(t, 46, NAVY, 'center')}</div>`;
    S.add(step(doc(D, 'RANG|UNDANG-UNDANG', { fs: 40 }), 270, 'Rang undang-undang'), { anim: 'pop', x: 80, y: 260, w: 480, at: 1.27, out: o2 });
    S.arrow(560, 470, 700, 470, { at: 1.49, color: RED, out: o2 });
    S.add(step(D.crown(), 380, 'Majlis Raja-Raja:<br><span class="red">perkenan</span>'), { anim: 'pop', x: 700, y: 330, w: 520, at: 1.55, sfx: 'ding', out: o2 });
    S.arrow(1220, 470, 1360, 470, { at: 1.8, color: RED, out: o2 });
    S.add(step(doc(D, 'UNDANG-UNDANG', { fs: 42, seal: 'SAH' }), 270, 'Undang-undang'), { anim: 'pop', x: 1360, y: 260, w: 480, at: 1.87, out: o2 });
    S.add(body('Majlis Perundangan Persekutuan diketuai <span class="hl">Pesuruhjaya Tinggi</span>', 48), { anim: 'fade', x: 114, y: 185, w: 1700, at: 2.05 });
    strip(S, [[D.globe(), 170, 'Hal ehwal luar', 2.45], [D.shield(), 160, 'Ketenteraman awam', 2.57], [D.scales(), 200, 'Kehakiman', 2.69], [D.ship(), 210, 'Perdagangan', 2.78], [letter(D), 210, 'Komunikasi', 2.85], [D.coins(), 180, 'Percukaian', 2.94]], { cols: 3, y: 265, h: 615, num: false, fs: 48, from: 2 });
  },
  // 22 – feature 4: citizenship
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 3, d: -0.15 };
    head(S, '<span class="red">Ciri 4:</span> Kewarganegaraan <span class="hl">diperketat</span>', { at: 0, d: -0.3 });
    S.add(door(D, 'KUAT KUASA UNDANG-UNDANG', RED), { anim: 'pop', x: 170, y: 200, w: 460, at: 0.05, out: o1 }); S.add(door(D, 'PENDAFTARAN', NAVY), { anim: 'pop', x: 1290, y: 200, w: 460, at: 0.18, out: o1 });
    S.add(mkr('Jus soli hanya untuk:', 58, NAVY, 'center'), { anim: 'pop', x: 640, y: 260, w: 640, at: 0.38, out: o1 });
    S.add(`<div class="card gold notape">${mkr('Rakyat Raja', 66, NAVY, 'center')}</div>`, { anim: 'pop', x: 690, y: 380, w: 540, at: 0.72, out: o1 }); S.add(`<div class="card notape">${mkr('Rakyat British', 66, NAVY, 'center')}</div>`, { anim: 'pop', x: 690, y: 550, w: 540, at: 0.87, out: o1 });
    const def = (t, txt, c) => `<div class="card notape ${c}" style="height:430px;padding:26px 34px">${mkr(t, 74, RED)}<div style="height:12px"></div><div style="width:560px">${body(txt, 50)}</div></div>`;
    S.add(def('Rakyat Raja', '<b>orang Melayu</b> dan <b>Orang Asli</b> yang lahir dan tinggal di negeri Melayu yang <span class="hl">mempunyai sultan</span>', ''), { anim: 'slideL', x: 70, y: 200, w: 875, at: 1, out: o2 }); S.add(def('Rakyat British', 'lahir di <b>Melaka</b>, <b>Pulau Pinang</b> atau <span class="hlr">tanah jajahan British</span> yang lain', 'gold'), { anim: 'slideR', x: 975, y: 200, w: 875, at: 1.56, out: o2 });
    S.add(D.rakyat(), { anim: 'pop', x: 690, y: 290, w: 240, at: 1.12, out: o2 }); S.add(envoy(D, 1), { anim: 'pop', x: 1595, y: 290, w: 240, at: 1.66, out: o2 });
    S.add(`<div class="card notape" style="padding:12px 26px">${mkr('Lahir di luar negeri? <span class="red">Status ayah menjadi syarat</span>', 48)}</div>`, { anim: 'slideU', x: 70, y: 656, w: 1780, at: 2, out: o2 });
    S.add(body('Turut layak: <b>penduduk asal negeri Melayu</b>, dan mereka yang serasi, memahami adat resam serta bertutur bahasa setempat (<i>naturalised</i>)', 38), { anim: 'fade', x: 90, y: 770, w: 1740, at: 2.3, out: o2, sfx: false });
    S.add(mkr('Pendaftaran: lahir di Persekutuan + <span class="red">15 tahun</span> daripada 20 tahun', 54), { anim: 'wipe', x: 110, y: 200, w: 1700, at: 3 });
    for (let i = 0; i < 20; i++) S.add(`<div style="height:104px;border:5px solid ${NAVY};border-radius:12px;background:${i < 15 ? GOLD : PAPER};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:36px">${i + 1}</div>`, { anim: 'pop', x: 80 + i * 88, y: 300, w: 80, at: i < 15 ? 3.13 : 3.32, d: (i < 15 ? i : i - 15) * 0.1, sfx: i % 4 ? false : 'pop' });
    [['Berkelakuan baik', 3.49], ['Bahasa Melayu dan bahasa Inggeris', 3.61], ['Taat setia', 3.81], ['Tiada rekod jenayah', 4.3]].forEach(([t, c], i) => S.add(`<div class="card notape ${i === 3 ? 'gold' : ''}" style="padding:12px 26px;height:170px;display:flex;align-items:center;gap:28px"><div style="width:86px;flex:none">${D.check()}</div>${mkr(t, 52)}</div>`, { anim: 'slideU', x: 80 + (i % 2) * 890, y: 470 + Math.floor(i / 2) * 196, w: 866, at: c, sfx: 'ding' }));
  },
  // 23 – comparison
  (S, { D }) => {
    S.add(`<div class="card red notape" style="padding:18px">${mkr('MALAYAN UNION', 66, CREAM, 'center')}</div>`, { anim: 'slideL', x: 330, y: 110, w: 720, at: 0.04, rot: -1 }); S.add(`<div class="card navy notape" style="padding:18px">${mkr('PERSEKUTUAN 1948', 66, GOLD, 'center')}</div>`, { anim: 'slideR', x: 1100, y: 110, w: 750, at: 0.35, rot: 1 });
    [['Taraf', 'Tanah jajahan', 0.15, 'Naungan', 0.58], ['Ketua', 'Gabenor', 0.24, 'Pesuruhjaya Tinggi', 0.65], ['Raja-raja', 'Hilang kedaulatan', 0.3, 'Kedaulatan dikembalikan', 0.83]].forEach(([l, a, c1, b, c2], i) => {
      const y = 260 + i * 208;
      S.add(mkr(l, 46, RED), { anim: 'fade', x: 70, y: y + 54, w: 260, at: 'start', d: 0.2 + i * 0.1, sfx: false });
      S.add(`<div class="card notape" style="height:180px;display:flex;align-items:center;justify-content:center">${mkr(a, 56, NAVY, 'center')}</div>`, { anim: 'pop', x: 330, y, w: 720, at: c1 });
      S.add(`<div class="card gold notape" style="height:180px;display:flex;align-items:center;justify-content:center">${mkr(b, 56, NAVY, 'center')}</div>`, { anim: 'pop', x: 1100, y, w: 750, at: c2, sfx: 'ding' });
    });
  },
  // 24
  (S, { D }) => quizPair(S, D, 3, 5, [['Siapakah ketua Persekutuan Tanah Melayu 1948?', 'Pesuruhjaya Tinggi British', ['Gabenor', 'Pesuruhjaya Tinggi British', "Dato' Onn Jaafar"]], ['Berapa tempoh bermastautin untuk kewarganegaraan secara pendaftaran?', '15 tahun daripada 20 tahun', ['5 tahun daripada 10 tahun', '10 tahun daripada 15 tahun', '15 tahun daripada 20 tahun']]]),
  // 25 – 5.4 road to 1957
  (S, { D }) => {
    S.svg(road(D, 'M-40 800 C 180 800 260 700 420 690'), { x: 0, y: 0, w: 1920, at: 0, d: -0.4, dur: 0.6, sfx: false });
    S.svg(road(D, 'M420 690 C 800 670 900 480 1160 470 C 1300 466 1380 440 1500 400'), { x: 0, y: 0, w: 1920, at: 0.32, dur: 1.8, sfx: 'pencil' });
    S.add(PTM(D), { anim: 'pop', x: 280, y: 270, w: 290, at: 0 }); S.add(pill('1948', 56), { anim: 'pop', x: 280, y: 740, w: 290, at: 0.05, sfx: false });
    S.add(D.burst(), { anim: 'fade', x: 1000, y: -160, w: 1100, at: 0.45, sfx: false, cls: 'burst' });
    S.add(D.star(), { anim: 'pop', x: 1430, y: 140, w: 250, at: 0.42, sfx: 'ding' }); S.add(pill('1957', 70), { anim: 'pop', x: 1380, y: 440, w: 350, at: 0.47, sfx: false }); S.add(mkr('KEMERDEKAAN', 72, RED, 'center'), { anim: 'pop', x: 1200, y: 560, w: 700, at: 0.5, sfx: false });
    S.add(mkr('Bagaimana <span class="red">jalannya</span> dibuka?', 76, NAVY), { anim: 'wipe', x: 640, y: 720, w: 1180, at: 0.74 });
  },
  // 26 – effects 1 and 2
  (S, { D }) => {
    const o1 = { at: 2, d: -0.15 };
    head(S, '<span class="red">Kesan 1:</span> Kedudukan Raja-raja Melayu dikembalikan', { fs: 58, at: 0, d: -0.3, out: o1 });
    for (let i = 0; i < 9; i++) S.add(D.sultan({ cape: i % 2 ? NAVY : RED }), { anim: 'slideU', x: 30 + i * 200, y: i === 4 ? 200 : 260, w: i === 4 ? 330 : 270, at: 0.12, d: i * 0.12, z: i === 4 ? 4 : 2, sfx: i % 3 ? false : 'pop', out: o1 });
    S.add(longTable(D), { anim: 'slideU', x: 60, y: 520, w: 1800, at: 0.4, z: 5, out: o1 });
    S.add(mkr('MAJLIS RAJA-RAJA', 72, GOLD, 'center'), { anim: 'wipe', x: 460, y: 700, w: 1000, at: 0.43, z: 6, out: o1 });
    S.tag('PENGERUSI', 'seorang Raja Melayu', { x: 800, y: 585, w: 330, at: 0.59, z: 7, out: o1 });
    S.add(pill('9 orang Raja Melayu', 34), { anim: 'pop', x: 90, y: 706, w: 400, at: 1.18, z: 6, out: o1 });
    S.add(`<div style="background:${CREAM};border:4px solid ${GOLD};border-radius:18px;padding:12px">${body('Raja <b class="red">perlu dirujuk</b>', 42, 'center')}</div>`, { anim: 'pop', x: 1455, y: 704, w: 375, at: 1.43, z: 6, out: o1 });
    S.illus({ x: 90, y: 215, at: 0.2, out: o1 });
    head(S, '<span class="red">Kesan 2:</span> Kedudukan istimewa orang Melayu', { fs: 62, at: 2, d: 0 });
    [D.rakyat(), D.wanita(), D.petani()].forEach((p, i) => S.add(p, { anim: 'slideL', x: 90 + i * 220, y: 210, w: 350, at: 2.16, d: i * 0.12, sfx: i ? false : 'pop' }));
    S.add(D.star(), { anim: 'pop', x: 845, y: 200, w: 170, at: 2.3 });
    S.add(`<div class="card gold notape">${mkr('Diiktiraf', 60, NAVY, 'center')}</div>`, { anim: 'pop', x: 180, y: 720, w: 560, at: 2.47, sfx: 'ding' });
    [1, 2, 4].forEach((k, i) => S.add(envoy(D, k), { anim: 'slideR', x: 1080 + i * 220, y: 210, w: 350, at: 2.7, d: i * 0.12, sfx: i ? false : 'pop' }));
    S.add(`<div class="card notape">${mkr('Kepentingan sah kaum lain', 50, NAVY, 'center')}</div>`, { anim: 'pop', x: 1090, y: 720, w: 740, at: 2.78 });
  },
  // 27 – effects 3 and 4, road to 1957
  (S, { D }) => {
    const o1 = { at: 1, d: -0.15 }, o2 = { at: 2, d: -0.15 }, o3 = { at: 3, d: -0.15 };
    head(S, '<span class="red">Kesan 3:</span> Membuka ruang kewarganegaraan', { fs: 62, at: 0, d: -0.3, out: o1 });
    S.add(door(D, 'WARGANEGARA', RED, true), { anim: 'zoom', x: 1240, y: 190, w: 470, at: 0, out: o1 });
    [1, 2, 4].forEach((k, i) => S.add(envoy(D, k), { anim: 'slideL', x: 140 + i * 290, y: 330, w: 370, at: 0.3, d: i * 0.18, sfx: i ? false : 'pop', out: o1 }));
    S.arrow(1090, 560, 1260, 560, { at: 0.6, color: GOLD, out: o1 }); S.add(idCard(D), { anim: 'pop', x: 1330, y: 440, w: 290, at: 0.68, out: o1 });
    head(S, '<span class="red">Kesan 4:</span> Kerjasama kaum', { fs: 62, at: 1, d: 0, out: o3 });
    [0, 1, 2, 3, 4, 0, 1].forEach((k, i) => S.add(envoy(D, k), { anim: 'slideU', x: 90 + i * 240, y: 235, w: 310, at: 1.13, d: i * 0.12, sfx: i % 3 ? false : 'pop', out: o3 }));
    S.add(longTable(D), { anim: 'slideU', x: 60, y: 520, w: 1800, at: 1.25, z: 5, out: o3 });
    S.add(`${mkr('CLC', 60, GOLD, 'center')}${body('Jawatankuasa Hubungan Antara Kaum<br>Communities Liaison Committee', 35, 'center', CREAM)}`, { anim: 'pop', x: 80, y: 680, w: 900, at: 1.38, z: 6, sfx: 'ding', out: o3 });
    S.add(mkr('Memupuk<br><span class="gold">persefahaman</span>', 62, CREAM, 'center'), { anim: 'pop', x: 1080, y: 680, w: 720, at: 1.67, z: 6, out: o2 });
    S.add(doc(D, 'CADANGAN|CLC', { fs: 48 }), { anim: 'pop', x: 1120, y: 565, w: 230, at: 2, z: 7, out: o3 });
    S.add(`<div class="card notape" style="padding:12px">${mkr('DILULUSKAN', 60, RED, 'center')}</div>`, { anim: 'stamp', x: 1385, y: 690, w: 440, at: 2.59, rot: -3, z: 8, sfx: 'stamp', out: o3 });
    S.illus({ x: 90, y: 200, at: 1.2, out: o3 });
    S.add(D.burst(), { anim: 'fade', x: 960, y: -150, w: 1100, at: 3.88, sfx: false, cls: 'burst' });
    S.svg(road(D, 'M-40 800 C 300 800 420 640 760 620 C 1080 600 1180 470 1420 430'), { x: 0, y: 0, w: 1920, at: 3, d: 0, dur: 2.4, sfx: 'pencil' });
    S.add(PTM(D), { anim: 'pop', x: 150, y: 220, w: 280, at: 3.1 }); S.add(D.book('PERLEMBAGAAN|1957', NAVY, { size: 17 }), { anim: 'pop', x: 660, y: 180, w: 320, at: 3.5, sfx: 'pop' });
    S.add(D.star(), { anim: 'pop', x: 1400, y: 170, w: 230, at: 3.9, sfx: 'ding' }); S.add(mkr('MERDEKA!', 120, RED, 'center'), { anim: 'stamp', x: 1140, y: 580, w: 760, at: 3.92, sfx: 'stamp' });
  },
  // 28
  (S, { D }) => quizPair(S, D, 4, 7, [['Apakah jawatankuasa yang memupuk kerjasama kaum?', 'CLC', ['CLC', 'AMCJA', 'PUTERA']], ['Siapakah yang mempengerusikan Majlis Raja-Raja?', 'Seorang Raja Melayu', ['Pesuruhjaya Tinggi British', 'Seorang Raja Melayu', "Dato' Onn Jaafar"]]]),
  // 29 – the answer to the opening question
  (S, { D }) => {
    const out = { at: 2, d: -0.15 };
    S.add(MU(D), { ...NOW, x: 90, y: 200, w: 400, rot: -3, out }); S.svg(sign(), { ...NOW, x: 150, y: 575, w: 210, rot: -3, out }); S.add(mkr('1945', 70, GOLD, 'center'), { ...NOW, x: 90, y: 104, w: 400, out });
    S.add(PTM(D), { ...NOW, x: 1430, y: 200, w: 400, rot: 3, out }); S.svg(sign(NAVY), { ...NOW, x: 1490, y: 580, w: 210, rot: 3, out }); S.add(mkr('1948', 70, GOLD, 'center'), { ...NOW, x: 1430, y: 104, w: 400, out });
    [[`<div style="width:210px;margin:0 auto">${protest(D)[0]}</div>`, 'Bantahan', 0.62], [`<div style="width:240px;margin:0 auto">${longTable(D)}</div>`, 'Rundingan', 0.76], [`<div style="width:180px;margin:0 auto">${shutter(D)}</div>`, 'Hartal', 0.88]].forEach(([ic, t, c], i) =>
      S.add(`<div style="height:290px;display:flex;align-items:center;background:${CREAM};border:5px solid ${GOLD};border-radius:22px">${ic}</div><div style="height:12px"></div>${mkr(t, 50, GOLD, 'center')}`, { anim: 'pop', x: 522 + i * 300, y: 260, w: 276, at: c, sfx: 'ding', out }));
    S.add(`<div class="card red notape" style="padding:12px;border-color:${CREAM}">${mkr('DIPAKSA', 66, CREAM, 'center')}</div>`, { anim: 'stamp', x: 90, y: 740, w: 420, at: 1.18, rot: -3, sfx: 'stamp', out });
    S.add(`<div class="card gold notape" style="padding:12px">${mkr('CADANGAN DIDENGARI', 54, NAVY, 'center')}</div>`, { anim: 'stamp', x: 1160, y: 746, w: 680, at: 1.6, rot: 2, sfx: 'stamp', out });
    S.add(mkr('Iktibar', 84, GOLD), { anim: 'wipe', x: 110, y: 100, w: 600, at: 2 });
    S.add(`<div style="height:570px;background:${CREAM};border:6px solid ${GOLD};border-radius:26px"></div>`, { anim: 'pop', x: 90, y: 205, w: 940, at: 2.1, sfx: false });
    [[D.sultan(), 'Raja-raja', 2.16], [wakilUmno(D), 'Pemimpin', 2.25], [D.petani({ pose: 'cheer' }), 'Rakyat', 2.34]].forEach(([p, t, c], i) => { S.add(p, { anim: 'slideU', x: 120 + i * 290, y: 220, w: 340, at: c, sfx: 'pop' }); S.add(mkr(t, 48, NAVY, 'center'), { anim: 'fade', x: 120 + i * 290, y: 690, w: 340, at: c, d: 0.2, sfx: false }); });
    S.add(D.heart(), { anim: 'pop', x: 1330, y: 210, w: 260, at: 2.75 });
    S.add(mkr('<span class="gold">Tolak ansur</span><br>antara kaum', 84, CREAM, 'center'), { anim: 'pop', x: 1060, y: 500, w: 800, at: 2.77, sfx: 'ding' });
  },
  // 30 – picture recap
  (S, { D }) => {
    const O = (k) => ({ at: k + 1, d: -0.15 });
    const H = (k, n, t) => S.add(`<div style="display:flex;align-items:center;gap:30px"><span class="pill" style="font-size:56px">${n}</span>${mkr(t, 62)}</div>`, { anim: 'wipe', x: 100, y: 100, w: 1700, at: k, d: k ? 0 : -0.3, out: O(k), sfx: false });
    const table = `<div>${[wakilRaja(D), wakilUmno(D), wakilBritish(D)].map((p) => `<div style="display:inline-block;width:33%">${p}</div>`).join('')}</div>`;
    const m = D.map({ bounds: MALAYA, w: 300, land: S.land }).svg;
    H(0, '5.1', 'Latar belakang');
    strip(S, [[table, 460, '<b>Jawatankuasa Kerja</b><br>25 Julai 1946', 0.08], [D.book('PERLEMBAGAAN|RAKYAT', RED, { size: 17 }), 270, '<b>PUTERA-AMCJA</b><br>Perlembagaan Rakyat', 0.59], [`<div style="position:relative">${shutter(D)}</div>`, 330, '<span class="hl">Hartal</span><br>20 Oktober 1947', 0.91, 'gold']], { fs: 50, num: false, from: 0, out: O(0) });
    H(1, '5.2', '3 faktor');
    strip(S, [[protest(D)[0], 270, 'Penentangan <span class="hl">Malayan Union</span>', 1.35], [D.crown(), 400, 'Cadangan <span class="hl">Raja-raja Melayu dan UMNO</span>', 1.52], [officer(D), 270, 'Sokongan <span class="hl">pentadbir British</span>', 1.76]], { fs: 50, from: 1, out: O(1) });
    H(2, '5.3', '4 ciri');
    strip(S, [[m, 280, '<b>11 negeri</b>, tanpa Singapura', 2.12], [officer(D), 230, '<span class="hl">Pesuruhjaya Tinggi</span>', 2.34], [D.crown(), 320, '<span class="hl">Majlis Raja-Raja</span>', 2.57, 'gold'], [lock(D), 230, 'Kewarganegaraan <b>diperketat</b>', 2.77]], { fs: 50, num: false, from: 2, out: O(2) });
    H(3, '5.4', 'Kesan');
    strip(S, [[D.crown(), 250, 'Kedudukan <b>Raja-raja</b> dikembalikan', 3.09], [D.rakyat(), 190, 'Kedudukan istimewa <b>orang Melayu</b>', 3.25], [idCard(D), 270, 'Ruang <b>kewarganegaraan</b>', 3.43], [`<div>${[0, 1, 2].map((k) => `<div style="display:inline-block;width:33%">${envoy(D, k)}</div>`).join('')}</div>`, 290, '<b>CLC</b>: kerjasama kaum', 3.58], [D.star(), 200, 'Asas <span class="hlr">kemerdekaan 1957</span>', 3.74, 'gold']], { fs: 42, from: 3, out: O(3) });
    head(S, '10 kata kunci <span class="red">wajib ingat</span>', { at: 4, d: 0 });
    [['Jawatankuasa Kerja', '25 Julai 1946', 0.12], ['PUTERA', 'Pusat Tenaga Rakyat', 0.22], ['AMCJA', 'Tan Cheng Lock', 0.29], ['Perlembagaan Rakyat', 'Julai 1947', 0.37], ['Hartal', '20 Oktober 1947', 0.47], ['Dekolonisasi', 'berkerajaan sendiri', 0.54], ['Pesuruhjaya Tinggi', 'ketua Persekutuan', 0.61], ['Majlis Raja-Raja', '9 orang Raja Melayu', 0.73], ['Rakyat Raja', 'negeri bersultan', 0.84], ['CLC', 'kerjasama kaum', 0.93]].forEach(([k, s, c], i) =>
      S.add(`<div class="card notape ${i % 3 ? '' : 'gold'}" style="height:118px;padding:8px 26px;display:flex;align-items:center;justify-content:space-between">${mkr(k, 46)}<span class="t-label red" style="font-size:42px">${s}</span></div>`, { anim: 'pop', x: 80 + (i % 2) * 895, y: 210 + Math.floor(i / 2) * 134, w: 870, at: 4 + c }));
  },
  // 31
  (S, { D }) => {
    quizPair(S, D, 5, 9, [['Bilakah Persekutuan Tanah Melayu ditubuhkan?', '1 Februari 1948', ['21 Januari 1948', '1 Februari 1948', '25 Julai 1946']], ['Gabungan PUTERA-AMCJA mengemukakan apa?', 'Perlembagaan Rakyat', ['Kertas Putih 6274', 'Cession Bill', 'Perlembagaan Rakyat']]]);
    S.add(`<div class="card gold notape" style="padding:30px">${mkr('MARKAH ANDA', 84, NAVY, 'center')}<div style="font-family:Marker;font-size:300px;line-height:1.1;text-align:center;color:${RED}">?/10</div></div>`, { anim: 'pop', x: 110, y: 210, w: 800, at: 4.02, d: 0.1, sfx: 'ding' });
    S.add(bubble('Tulis di<br><b class="red">KOMEN</b>', 56), { anim: 'pop', x: 960, y: 260, w: 340, at: 4.26 });
    S.add(`<div class="card notape">${mkr('Kongsi dengan<br><span class="red">rakan sekelas!</span>', 44, NAVY, 'center')}</div>`, { anim: 'pop', x: 940, y: 540, w: 400, at: 4.56 });
  },
  // 32 – teaser
  (S, { D }) => {
    S.add(PTM(D), { anim: 'pop', x: 140, y: 190, w: 430, at: 0, d: -0.3, rot: -3 });
    S.add(D.check(), { anim: 'stamp', x: 250, y: 360, w: 240, at: 0.09, sfx: 'ding' });
    S.add(mkr('Tetapi pada tahun yang sama…', 76, CREAM), { anim: 'wipe', x: 700, y: 210, w: 1150, at: 0.18 });
    S.add(mkr('1948', 130, GOLD), { anim: 'pop', x: 700, y: 310, w: 600, at: 0.3 });
    S.add(`<div style="background:${RED};border:8px solid ${CREAM};border-radius:16px;padding:16px 0">${mkr('DARURAT!', 170, CREAM, 'center')}</div>`, { anim: 'stamp', x: 700, y: 480, w: 1080, at: 0.68, rot: -2, sfx: 'stamp' });
    S.add(mkr('Bab 6: Ancaman Komunis dan Perisytiharan Darurat', 38, GOLD), { anim: 'fade', x: 700, y: 800, w: 1160, at: 0.88 });
  },
];
// scene options in the same order (background, transition)
export const OPT = { 0: { bg: 'navy', chrome: false, transition: 'none' }, 1: { bg: 'dots', transition: 'wipe' }, 5: { bg: 'dots' }, 7: { bg: 'lined' }, 11: { bg: 'dots' }, 13: { bg: 'dots' }, 25: { bg: 'dots' }, 29: { bg: 'navy', chrome: false, transition: 'zoom' }, 32: { bg: 'navy', chrome: false, transition: 'zoom' } };
