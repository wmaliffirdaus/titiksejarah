// BAB 7 · EPISOD 04 – Subtopik 7.3: Sistem Ahli (≈ 2 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 178–179.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, quizScene, END } from './b4lib.js';
import { ballot, badge } from './b7lib.js';

export default {
  id: 'b7_04',
  file: '04_Bab7_Subtopik_7.3',
  title: 'Sistem Ahli',
  header: { chip: 'BAB 7 • 7.3', sub: 'Sistem Ahli' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7 (7.3)',
  music: { key: 62, bpm: 100, variant: 0 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Sebelum merdeka, orang tempatan sudah jadi **"menteri"**!', pause: 0.4 },
        'Bagaimana? Melalui **Sistem Ahli**!',
      ],
      board: {
        name: 'Hook – "menteri" sebelum merdeka',
        visual: 'Frame pertama lengkap: tajuk "MENTERI SEBELUM MERDEKA?"; watak bersongkok di meja dengan papan nama "MENTERI"; fail portfolio; cop "SISTEM AHLI".',
        doodle: 'Watak, meja, papan nama, fail, cop.',
        text: '"MENTERI" SEBELUM MERDEKA? · SISTEM AHLI',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('"MENTERI"<br><span class="red">SEBELUM MERDEKA?</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:92px' });
        S.svg(D.rakyat({ pose: 'present', prop: 'scroll' }), { ...NOW, x: 400, y: 500, w: 280 });
        S.add('<svg viewBox="0 0 700 120"><rect x="10" y="10" width="680" height="100" rx="10" fill="#B98A5A" stroke="#172C63" stroke-width="6"/><rect x="220" y="-2" width="260" height="56" rx="6" fill="#F5C928" stroke="#172C63" stroke-width="5"/><text x="350" y="38" font-family="Marker" font-size="34" fill="#172C63" text-anchor="middle">MENTERI</text></svg>', { ...NOW, x: 190, y: 860, w: 700 });
        S.stamp('SISTEM AHLI', { x: 240, y: 1040, w: 600, at: 1, d: 0.6, fs: 90, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 7.3: **Sistem Ahli**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 7.3"; tajuk; peti undi.', doodle: 'Peti undi.', text: 'SUBTOPIK 7.3 · Sistem Ahli', anim: 'Tajuk ditulis; ikon pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 7.3</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Sistem <span class="red">Ahli</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(ballot(D), { x: 420, y: 560, w: 240, at: 0, d: 0.5 });
      },
    },
    {
      id: 'bentuk', bg: 'grid', transition: 'paper',
      lines: [
        'Selaras dengan dasar **dekolonisasi** British, **Dato\' Onn Jaafar** meminta lebih ramai wakil tempatan dalam pentadbiran.',
        'Pada **1951**, Sir Henry Gurney mengumumkan **Sistem Ahli**. Ia dilaksanakan dari **April 1951 hingga Jun 1955**.',
      ],
      board: { name: 'Pembentukan Sistem Ahli', visual: 'Kad "dekolonisasi"; tag Dato\' Onn Jaafar; pil 1951; garis masa April 1951 ➜ Jun 1955.', doodle: 'Kad, tag, lencana.', text: 'Dasar dekolonisasi British + permintaan Dato\' Onn Jaafar · 1951 Sir Henry Gurney umumkan Sistem Ahli · dilaksanakan April 1951 – Jun 1955 (sebelum pilihan raya MPP Julai 1955)', anim: 'Kad pop; lencana pop; garis masa dilukis.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">Dasar <span class="red">dekolonisasi</span> British</div>', { anim: 'slideR', x: 60, y: 300, w: 960, at: 0, d: 0.3, notape: true });
        S.tag("DATO' ONN JAAFAR", 'minta lebih ramai wakil tempatan', { x: 160, y: 470, w: 760, at: 0, d: 2.6 });
        S.text('Sir Henry Gurney umumkan · 1951', { size: 'label', x: 40, y: 680, w: 1000, align: 'center', at: 1, d: 0.6 });
        S.add(badge('APR<br>1951', NAVY, 32), { anim: 'pop', x: 160, y: 780, w: 120, at: 1, d: 2.6 });
        S.add('<svg viewBox="0 0 500 40"><path d="M0 20 H500" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeR', x: 290, y: 820, w: 500, at: 1, d: 3.0, sfx: false });
        S.add(badge('JUN<br>1955', RED, 32), { anim: 'pop', x: 800, y: 780, w: 120, at: 1, d: 3.6 });
      },
    },
    {
      id: 'ciri', transition: 'flip',
      lines: [
        'Ciri-cirinya: ahli bertaraf **"Menteri"**, menjaga portfolio jabatan kerajaan.',
        'Ahli dilantik oleh **Pesuruhjaya Tinggi** dengan persetujuan **Majlis Raja-Raja**, dan mencadangkan undang-undang untuk dibentangkan dalam Majlis Perundangan Persekutuan.',
        'Contohnya, **Dato\' Onn Jaafar** menjadi Ahli Hal Ehwal Dalam Negeri.',
      ],
      board: { name: 'Ciri-ciri Sistem Ahli', visual: 'Tiga kad bernombor; tag contoh ahli (Dato\' Onn – Hal Ehwal Dalam Negeri, E.E.C. Thuraisingham – Pelajaran, Lee Tiang Keng – Kesihatan).', doodle: 'Kad, tag.', text: 'Ahli bertaraf "Menteri" – jaga portfolio · dilantik Pesuruhjaya Tinggi + persetujuan Majlis Raja-Raja · cadang undang-undang ke MPP · contoh: Dato\' Onn Jaafar (Hal Ehwal Dalam Negeri), E.E.C. Thuraisingham (Pelajaran), Lee Tiang Keng (Kesihatan)', anim: 'Kad meluncur; tag pop.' },
      draw(S) {
        S.card(numCard(1, 'Bertaraf <span class="hl">"Menteri"</span> · jaga portfolio', RED, 42), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.3, notape: true, pad: '4px 20px' });
        S.card(numCard(2, 'Dilantik <b>Pesuruhjaya Tinggi</b> + <span class="hl">Majlis Raja-Raja</span>', NAVY, 40), { anim: 'slideL', x: 60, y: 450, w: 960, at: 1, d: 0.1, notape: true, pad: '4px 20px' });
        S.card(numCard(3, 'Cadang <b>undang-undang</b> ke Majlis Perundangan', RED, 40), { anim: 'slideL', x: 60, y: 610, w: 960, at: 1, d: 4.0, notape: true, pad: '4px 20px' });
        S.tag("DATO' ONN JAAFAR", 'Ahli Hal Ehwal Dalam Negeri', { x: 160, y: 830, w: 760, at: 2, d: 0.4 });
        S.text('E.E.C. Thuraisingham · Pelajaran  |  Lee Tiang Keng · Kesihatan', { size: 'label', x: 40, y: 1010, w: 1000, align: 'center', at: 2, d: 1.6 });
      },
    },
    {
      id: 'penting', bg: 'grid', transition: 'paper',
      lines: [
        'Kepentingannya? Sistem Ahli **melatih orang tempatan** mentadbir negara, dan **memupuk perpaduan**, kerana ahlinya terdiri daripada pemimpin pelbagai kaum.',
        'Ia langkah penting **ke arah berkerajaan sendiri**!',
      ],
      board: { name: 'Kepentingan Sistem Ahli', visual: 'Dua kad bernombor dengan watak pelbagai kaum (ILUSTRASI); cop "KE ARAH BERKERAJAAN SENDIRI".', doodle: 'Watak, kad, cop, bintang.', text: 'Kepentingan: latih orang tempatan mentadbir · pendedahan menerajui kerajaan · pupuk perpaduan kaum · kemerdekaan disokong seluruh penduduk · ke arah berkerajaan sendiri', anim: 'Kad meluncur; watak pop; cop dihentak.' },
      draw(S, { D }) {
        S.card(numCard(1, '<span class="hl">Latih</span> orang tempatan mentadbir', RED, 44), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.8 });
        S.card(numCard(2, 'Pupuk <span class="hl">perpaduan</span> kaum', NAVY, 44), { anim: 'slideL', x: 60, y: 500, w: 960, at: 0, d: 2.8 });
        S.illus({ x: 870, y: 700, at: 0, d: 3.4 });
        [[D.rakyat({ pose: 'cheer' }), 200], [D.pegawai({ pose: 'cheer' }), 440], [D.pedagang({ pose: 'cheer' }), 680]].forEach(([sv, x], i) => S.svg(sv, { x, y: 700, w: 170, at: 0, d: 3.5 + i * 0.15, dur: 0.6, sfx: false }));
        S.stamp('KE ARAH BERKERAJAAN SENDIRI!', { x: 40, y: 1040, w: 1000, at: 1, d: 0.3, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah yang mengumumkan Sistem Ahli pada 1951?', 'Sir Henry Gurney', ['Sir Gerald Templer', 'Sir Henry Gurney', 'Malcolm MacDonald'], 'Jawapannya: Sir Henry Gurney!'),
    quizScene('kuiz2', 2, "Apakah portfolio Dato' Onn Jaafar dalam Sistem Ahli?", 'Hal Ehwal Dalam Negeri', ['Pelajaran', 'Kesihatan', 'Hal Ehwal Dalam Negeri'], 'Jawapannya: Hal Ehwal Dalam Negeri! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: bagaimana **sistem pendidikan kebangsaan** dibentuk?'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 7.4 Sistem Pendidikan Kebangsaan', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">7.4 Pendidikan Kebangsaan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
