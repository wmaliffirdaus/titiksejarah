// Scene factories for the Bab 10 series (Pemasyhuran Kemerdekaan). Same Chapter 1 doodle look, brand palette only.
import { NAVY, GOLD, RED, NOW, numCard, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';
export { NAVY, GOLD, RED, NOW, numCard, quizScene, END, badge };

const bd = (name, visual, text) => ({ name, visual, doodle: 'Doodle jenama.', text, anim: 'Elemen muncul tepat pada perkataan yang disebut.' });

// hook: big title + up to 3 doodles (frame 1 complete) + stamp on 2nd line
export const hookScene = ({ lines, title, size = 104, icons, stamp }) => ({
  id: 'hook', bg: 'dots', chrome: false, lines,
  board: bd('Hook', `Frame pertama lengkap: "${title.replace(/<[^>]+>/g, ' ')}"; doodle; cop "${stamp}".`, title.replace(/<[^>]+>/g, ' ') + ' · ' + stamp),
  draw(S, { D }) {
    S.text(title, { size: 'title', x: 30, y: 270, w: 1020, align: 'center', ...NOW, style: `font-size:${size}px;line-height:1.1` });
    icons(D).forEach(([mode, c, x, y, w], i) => (mode === 'svg' ? S.svg(c, { ...NOW, x, y, w }) : S.add(c, { ...NOW, x, y, w, pulse: i === 1 ? [{ at: 0, d: 0.5 }] : undefined })));
    S.stamp(stamp, { x: 100, y: 1060, w: 880, at: 1, d: 0.3, fs: 74, style: 'text-align:center;white-space:nowrap' });
  },
});

export const tajukScene = (n, titleHtml, icon) => ({
  id: 'tajuk', transition: 'wipe',
  lines: [`Subtopik ${n}: **${titleHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')}**.`],
  board: bd('Kad tajuk subtopik', `Pil "SUBTOPIK ${n}"; tajuk besar.`, `SUBTOPIK ${n} · ${titleHtml.replace(/<[^>]+>/g, ' ')}`),
  draw(S, { D }) {
    S.add(`<div style="text-align:center"><span class="pill">SUBTOPIK ${n}</span></div>`, { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
    S.text(titleHtml, { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:92px;line-height:1.1' });
    S.add(icon(D), { anim: 'pop', x: 380, y: 800, w: 320, at: 0, d: 0.6 });
  },
});

// content scene: heading + stacked cards. cards: [html, lineIndex, delay, color]
export const cardsScene = ({ id, lines, head, cards, y0 = 410, gap, fs = 44, boardText, tr = 'paper', bg = 'grid', extra }) => {
  const g = gap || Math.min(300, Math.floor(880 / cards.length));
  return {
    id, bg, transition: tr, lines,
    board: bd(head.replace(/<[^>]+>/g, ''), `Tajuk + ${cards.length} kad.`, boardText || head.replace(/<[^>]+>/g, '')),
    draw(S, { D }) {
      S.text(head, { size: 'h2', x: 60, y: 295, w: 960, align: 'center', at: 0, d: -0.2 });
      cards.forEach(([html, at, d, color], i) => S.card(`<div class="t-body" style="font-size:${fs}px;line-height:1.25">${html}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: y0 + i * g, w: 960, at, d: d || 0.2, color: color || '', rot: i % 2 ? 1 : -1, pad: '18px 24px' }));
      if (extra) extra(S, D);
    },
  };
};

export const ingatScene = (lines, a, b) => ({
  id: 'ingat', transition: 'flip', lines,
  board: bd('Ingat! – nilai', 'Kad "INGAT!" dengan dua kad nilai; bintang.', `INGAT! ${a} · ${b}`),
  draw(S, { D }) {
    S.add('<div style="text-align:center"><span class="pill">INGAT!</span></div>', { anim: 'pop', x: 40, y: 330, w: 1000, at: 0, d: 0.1 });
    S.card(`<div class="t-h3" style="font-size:54px;text-align:center">${a}</div>`, { anim: 'slideL', x: 110, y: 500, w: 860, at: 0, d: 0.8, color: 'gold' });
    S.card(`<div class="t-h3" style="font-size:54px;text-align:center">${b}</div>`, { anim: 'slideR', x: 110, y: 820, w: 860, at: 0, d: 2.4 });
    S.add(D.star(), { anim: 'pop', x: 440, y: 1170, w: 200, at: 0, d: 3.8, pulse: [{ at: 0, d: 4.4 }] });
  },
});

export const kiniScene = (say, card) => ({
  id: 'kini', bg: 'grid', transition: 'zoom', lines: [say], tail: 0.8,
  board: bd('Episod seterusnya', 'Maskot dan kad episod seterusnya.', card),
  draw(S) {
    S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
    S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
    S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
    S.card(`<div class="t-label red">Seterusnya</div><div class="t-h3">${card}</div>`, { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
  },
});
