// SAMPLE (review only): new look for the Bab 5 full-chapter video. Stored narration only = 0 ElevenLabs credits.
import e1 from './epb5_01.js';
import e2 from './epb5_02.js';
import e3 from './epb5_03.js';
import { NAVY, GOLD, RED, PAPER, NOW, banner } from './b4lib.js';
import { doc, sign, longTable, chair, shop, shutter, calendar, road, wakilRaja, wakilUmno, wakilBritish, reuse } from './widelib.js';

const pill = (t, fs = 40) => `<div style="text-align:center"><span class="pill" style="font-size:${fs}px;white-space:nowrap">${t}</span></div>`;

export default {
  id: 'B5s', file: '_sampel_Bab5_gaya_baharu', title: 'Bab 5 – sampel gaya baharu', landscape: true, header: e1.header,
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 5', music: { key: 57, bpm: 100, variant: 2 },
  scenes: [
    reuse(e3, 0, {
      id: 'buka', bg: 'navy', chrome: false, transition: 'none',
      board: { name: 'Pembuka – satu tandatangan', visual: 'Petikan besar di kiri; Sultan dan dokumen Malayan Union di kanan. Baris kedua: dokumen 1946 dipangkah, dokumen 1948 muncul dengan tanda soal.' },
      draw(S, { D }) {
        const out = { at: 0.999, d: 0.15 };
        S.add('<div style="font-family:Marker;color:#F3EBDD;font-size:92px;line-height:1.13">“Saya telah menurunkan tandatangan oleh sebab saya</div>', { ...NOW, x: 110, y: 110, w: 960, out });
        S.add('<div style="border:8px dashed #F5C928;border-radius:16px;height:226px"></div>', { ...NOW, x: 110, y: 570, w: 860, rot: -2, out });
        S.add('<div style="background:#C93436;color:#F3EBDD;border:8px solid #F3EBDD;border-radius:16px;font-family:Marker;font-size:138px;line-height:210px;white-space:nowrap;height:226px;text-align:center;box-sizing:border-box">DIPAKSA…”</div>', { anim: 'stamp', x: 110, y: 570, w: 860, at: 0.36, rot: -2, sfx: 'stamp', out });
        S.svg(D.sultan({ pose: 'present', mood: 'sad' }), { ...NOW, x: 1080, y: 170, w: 500, out });
        S.add(doc(D, 'MALAYAN|UNION'), { ...NOW, x: 1480, y: 330, w: 340, rot: 4, out });
        S.svg(sign(), { x: 1525, y: 652, w: 190, at: 0, d: 0.5, dur: 1.1, rot: 4, out });
        S.illus({ x: 1120, y: 120, ...NOW, out });
        S.tag('SULTAN PERAK', 'surat bantahan baginda', { x: 1120, y: 810, w: 440, at: 0.72, out });
        // line 2: the question that drives the whole chapter
        S.add(doc(D, 'MALAYAN|UNION'), { anim: 'slideL', x: 150, y: 210, w: 470, at: 1, d: 0, rot: -3 });
        S.add('<div style="font-family:Marker;color:#F5C928;font-size:70px;text-align:center">1945</div>', { anim: 'pop', x: 150, y: 110, w: 470, at: 1, d: 0.1, sfx: false });
        S.add(D.cross(), { anim: 'stamp', x: 235, y: 320, w: 310, at: 1, d: 0.7 });
        S.arrow(690, 520, 1200, 520, { at: 1, d: 1.2, color: GOLD, bend: -0.2, dur: 0.9 });
        S.add('<div style="font-family:Marker;color:#F3EBDD;font-size:62px;text-align:center;line-height:1.1">Mengapa British<br><span class="gold">berubah fikiran?</span></div>', { anim: 'pop', x: 650, y: 600, w: 620, at: 1, d: 0.6 });
        S.add(doc(D, 'PERSEKUTUAN|TANAH MELAYU', { fs: 42, seal: '1948' }), { anim: 'slideR', x: 1300, y: 210, w: 470, at: 1.45, rot: 3 });
        S.add('<div style="font-family:Marker;color:#F5C928;font-size:70px;text-align:center">1948</div>', { anim: 'pop', x: 1300, y: 110, w: 470, at: 1.5, sfx: false });
      },
    }),
    reuse(e1, 2, {
      id: 'jalan', bg: 'dots', transition: 'wipe',
      board: { name: 'Jalan 1946–1948', visual: 'Satu jalan panjang merentas skrin; empat hentian dilukis apabila tarikhnya disebut.' },
      draw(S, { D }) {
        S.text('Jalan ke <span class="red" style="font-size:62px">Persekutuan Tanah Melayu</span>', { size: 'h2', x: 110, y: 100, w: 1640, at: 'start', d: -0.2, style: 'font-size:62px;white-space:nowrap' });
        const P = [[260, 670], [720, 480], [1190, 670], [1640, 460]];
        S.svg(road(D, 'M-40 750 C 80 750 150 680 260 670'), { ...NOW, x: 0, y: 0, w: 1920, sfx: false });
        S.svg(road(D, 'M260 670 C 460 650 520 490 720 480'), { x: 0, y: 0, w: 1920, at: 0.42, dur: 1.3, sfx: 'pencil' });
        S.svg(road(D, 'M720 480 C 930 470 980 670 1190 670'), { x: 0, y: 0, w: 1920, at: 1, d: -0.5, dur: 1.3, sfx: 'pencil' });
        S.svg(road(D, 'M1190 670 C 1400 665 1430 470 1640 460'), { x: 0, y: 0, w: 1920, at: 1.42, dur: 1.3, sfx: 'pencil' });
        const cue = [[0, -0.1], [0.5, 0.3], [1, 0.1], [1.55, 0.2]];
        const T = ['APRIL 1946', 'JULAI 1946', 'JULAI 1947', 'FEBRUARI 1948'];
        const L = ['Orang Melayu <b>menentang</b> Malayan Union', '<b>Jawatankuasa Kerja</b> ditubuhkan', '<b>Perlembagaan Rakyat</b> dicadangkan', '<b>Persekutuan Tanah Melayu</b> ditubuhkan'];
        P.forEach(([x, y], i) => {
          const [at, d] = cue[i];
          S.add(`<div style="width:64px;height:64px;border-radius:50%;background:${i === 3 ? GOLD : RED};border:7px solid ${NAVY}"></div>`, { anim: 'pop', x: x - 39, y: y - 39, w: 78, at, d });
          S.add(pill(T[i], 36), { anim: 'pop', x: x - 220, y: y + 46, w: 440, at, d: d + 0.1, sfx: false });
          S.add(`<div class="t-body" style="font-size:36px;line-height:1.1;text-align:center">${L[i]}</div>`, { anim: 'fade', x: x - 200, y: y + 116, w: 400, at, d: d + 0.6, sfx: false });
        });
        // the goal is visible from the start, so the road pulls the viewer to the end
        S.add(D.question(RED), { anim: 'fade', x: 1590, y: 230, w: 100, at: 'start', d: 0.2, sfx: false, out: { at: 1.5, d: 0.2 } });
        S.add(pill('1948', 40), { anim: 'fade', x: 1520, y: 500, w: 240, at: 'start', d: 0.2, sfx: false, out: { at: 1.5, d: 0.2 } });
        // stop 1: protest
        [0, 1, 2].forEach((k) => S.add([D.rakyat({ pose: 'cheer' }), D.wanita({ pose: 'cheer' }), D.rakyat({ pose: 'cheer', shirt: RED })][k], { anim: 'pop', x: 60 + k * 112, y: 325, w: 200, at: 0, d: 0.1 + k * 0.15, sfx: k ? false : 'pop', wob: { a: 2.5, f: 0.7 + k * 0.1 } }));
        S.add(banner(D, 'TOLAK!', GOLD), { anim: 'pop', x: 137, y: 185, w: 270, at: 0, d: 0.7 });
        // stop 2: the committee's table
        S.add(wakilRaja(D), { anim: 'pop', x: 540, y: 215, w: 170, at: 0.5, d: 0.5 }); S.add(wakilUmno(D), { anim: 'pop', x: 645, y: 215, w: 170, at: 0.5, d: 0.6, sfx: false }); S.add(wakilBritish(D), { anim: 'pop', x: 750, y: 215, w: 170, at: 0.5, d: 0.7, sfx: false });
        S.add(longTable(D), { anim: 'slideU', x: 530, y: 370, w: 400, at: 0.5, d: 0.8, sfx: false });
        // stop 3 and 4
        S.svg(D.book('PERLEMBAGAAN|RAKYAT', RED, { size: 17 }), { x: 1085, y: 360, w: 220, at: 1, d: 0.5 });
        S.add(doc(D, 'PERSEKUTUAN|TANAH MELAYU', { fs: 42, seal: '1948', rows: 4 }), { anim: 'pop', x: 1532, y: 140, w: 216, at: 1.6, d: 0.5, sfx: 'ding' });
        S.illus({ x: 440, y: 235, at: 0, d: 0.3 });
      },
    }),
    reuse(e2, 2, {
      id: 'meja', bg: 'grid',
      board: { name: 'Meja rundingan', visual: 'Meja panjang merentas skrin. 4 wakil Raja-raja Melayu, 3 wakil UMNO dan 6 wakil British mengambil tempat apabila disebut. Sebuah kerusi kosong di hadapan.' },
      draw(S, { D }) {
        S.text('Siapa di <span class="red">meja rundingan?</span>', { size: 'title', x: 110, y: 104, w: 1100, at: 'start', d: -0.2, style: 'font-size:70px' });
        S.add(pill('25 JULAI 1946', 46), { anim: 'pop', x: 1380, y: 108, w: 440, at: 0, d: 0.3 });
        const G = [[4, (i) => wakilRaja(D, i), 'wakil Raja-raja Melayu', 0.12, RED], [3, () => wakilUmno(D), 'wakil UMNO', 0.4, NAVY], [6, () => wakilBritish(D), 'wakil British', 0.8, RED]];
        let x = 62;
        G.forEach(([n, f, l, fr, c]) => {
          const w = (n - 1) * 124 + 240;
          for (let i = 0; i < n; i++) S.add(chair(D, c), { anim: 'pop', x: x + 62 + i * 124, y: 400, w: 116, at: 0, d: 1.6 + ((x - 62) / 124 + i) * 0.3, sfx: i % 2 ? false : 'pop', out: { at: 1 + fr, d: i * 0.12 - 0.1 } });   // 13 empty seats first
          for (let i = 0; i < n; i++) S.add(f(i), { anim: 'slideU', x: x + i * 124, y: 330, w: 240, at: 1 + fr, d: i * 0.12, dur: 0.45, sfx: i ? false : 'pop' });
          S.add(`<div style="display:flex;align-items:center;justify-content:center;gap:14px;white-space:nowrap"><span class="t-big" style="font-size:90px;color:${c}">${n}</span><span class="t-body" style="font-size:40px">${l}</span></div>`, { anim: 'pop', x: x - 20, y: 222, w: w + 40, at: 1 + fr, d: 0.35, sfx: false });
          x += n * 124 + 48;
        });
        S.add(longTable(D), { anim: 'slideU', x: 60, y: 540, w: 1800, at: 'start', d: -0.1, sfx: 'swish' });
        S.add(doc(D, 'PERJANJIAN|PERSEKUTUAN', { fs: 42 }), { anim: 'pop', x: 800, y: 600, w: 200, at: 0.9, rot: -4 });
        S.add('<div style="font-family:Marker;color:#F5C928;font-size:56px;text-align:center">JAWATANKUASA KERJA</div>', { anim: 'wipe', x: 1090, y: 740, w: 740, at: 0.3 });
        S.illus({ x: 90, y: 560, at: 1, d: 0.5 });
        // the empty chair that sets up the next scene
        S.add(chair(D), { anim: 'pop', x: 470, y: 630, w: 190, at: 1.97 });
        S.add('<div style="font-family:Marker;color:#F3EBDD;font-size:58px;line-height:1.05">Siapa yang<br><span class="gold">tiada?</span></div>', { anim: 'pop', x: 110, y: 720, w: 360, at: 1.97, d: 0.1, sfx: false });
      },
      tail: 1.2,
    }),
    reuse(e2, 6, {
      id: 'hartal', bg: 'dots',
      board: { name: 'Perlembagaan Rakyat, kemudian hartal', visual: 'Buku besar Perlembagaan Rakyat dicop DITOLAK; kemudian satu deret kedai menutup pintu gulung satu demi satu pada perkataan "hartal".' },
      draw(S, { D }) {
        const out = { at: 2.24, d: 0 };
        S.svg(D.book('PERLEMBAGAAN|RAKYAT', RED, { size: 17 }), { x: 190, y: 150, w: 520, at: 'start', d: -0.1, out });
        S.add(pill('JULAI 1947', 46), { anim: 'pop', x: 800, y: 130, w: 420, at: 0, d: 0.2, out });
        S.add('<div class="t-h2" style="font-size:60px">Suara <span class="red">PUTERA-AMCJA</span></div>', { anim: 'wipe', x: 830, y: 225, w: 1000, at: 0, d: 0.8, out });
        [['1', 'Tanah Melayu disatukan dengan <span class="hl">Singapura</span>', 1.25], ['2', '<span class="hl">Bahasa Melayu</span> sebagai bahasa kebangsaan', 1.6]].forEach(([n, t, at], i) =>
          S.card(`<div style="display:flex;gap:26px;align-items:center"><span class="t-big red" style="font-size:110px">${n}</span><span class="t-body" style="font-size:56px;line-height:1.1">${t}</span></div>`, { anim: 'slideR', x: 820, y: 350 + i * 240, w: 980, at, notape: true, out }));
        S.stamp('DITOLAK', { x: 170, y: 400, w: 620, at: 2.09, fs: 120, rot: -12, style: 'text-align:center', out });
        // the street
        const N = [['KEDAI KOPI', GOLD], ['KEDAI KAIN', RED], ['KEDAI RUNCIT', PAPER], ['KEDAI ROTI', NAVY], ['KEDAI BUKU', GOLD]];
        const W = 340, K = W / 340;
        N.forEach(([n, c], i) => {
          const x = 60 + i * 262;
          S.add(shop(D, n, c, i), { anim: 'slideU', x, y: 380, w: W * 0.96, at: 2.27, d: i * 0.05, dur: 0.4, sfx: i ? false : 'swish', z: 5 - i });
          S.add(shutter(D), { anim: 'wipeD', x: x + 34 * K, y: 380 + 236, w: 262, at: 2.33, d: 0.2 + i * 0.32, dur: 0.4, sfx: 'stamp', z: 6 - i });
        });
        S.add(`<div style="height:10px;background:${NAVY};border-radius:6px"></div>`, { anim: 'fade', x: 40, y: 852, w: 1840, at: 2.27, sfx: false, z: 1 });
        S.add('<div class="t-h2" style="font-size:58px;white-space:nowrap"><span class="red">Hartal:</span> kedai ditutup sebagai bantahan</div>', { anim: 'wipe', x: 110, y: 150, w: 1330, at: 2.33, dur: 1.0 });
        S.add(`<div class="t-body" style="font-size:44px">Kilang · sekolah · pejabat · ladang juga ditutup, tanpa keganasan</div>`, { anim: 'fade', x: 114, y: 250, w: 1300, at: 2.5, sfx: false });
        S.add(calendar(D, '20', 'OKT 1947'), { anim: 'pop', x: 1480, y: 200, w: 360, at: 2.46, sfx: 'ding' });
        S.add('<div class="t-h3" style="text-align:center;font-size:44px">Hari Hartal<br><span class="red">Se-Malaya</span></div>', { anim: 'pop', x: 1450, y: 610, w: 420, at: 2.86, sfx: false });
      },
      tail: 1.0,
    }),
  ],
};
