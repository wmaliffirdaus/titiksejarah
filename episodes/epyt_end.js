// YouTube end card: same official card as every episode, but "Subscribe" instead of "Follow". No narration, so 0 credits.
import { END } from './b4lib.js';

export default {
  id: 'yt_end', file: '_yt_endcard', title: 'Kad penutup YouTube', header: { chip: 'TITIK SEJARAH', sub: '' }, src: '',
  music: { key: 60, bpm: 104, variant: 0 }, introSfx: null,
  scenes: [{ ...END, transition: 'none', draw(S) { S.endCard({ cta: 'Subscribe' }); } }],
};
