// Recurring people for the version-2 chapters (generic doodles, always shown with an ILUSTRASI label or a name card).
import { GOLD, RED, PAPER, NAVY, CREAM } from './v2kit.js';
const P = (base) => (D, o = {}) => D.person({ ...base, ...o });
export const onn = P({ hat: 'songkok', shirt: PAPER, samping: RED });
export const tunku = P({ hat: 'songkok', shirt: PAPER, samping: GOLD });
export const razak = P({ hat: 'songkok', shirt: '#3F5DA8', pants: NAVY });
export const tcl = P({ hat: 'hair', shirt: PAPER, pants: NAVY });
export const suit = P({ hat: 'hair', shirt: CREAM, pants: '#3F5DA8' });
export const india = P({ hat: 'serban', shirt: GOLD, pants: NAVY });
export const cina = P({ hat: 'hair', shirt: RED, pants: NAVY });
export const british = P({ hat: 'hair', shirt: CREAM, pants: NAVY, sash: RED });
export const raja = P({ hat: 'tengkolok', hatColor: GOLD, shirt: PAPER, samping: RED });
export const kids = (D) => [D.rakyat(), cina(D), india(D), D.wanita()];
