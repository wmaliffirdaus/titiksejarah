import type { SpmCategory, SpmItem } from '../types/content';
import { getK2Set, k2Rows } from './k2';
import { k2Items } from './k2/k2';

/**
 * SPM practice.
 * Kertas 1: full timed papers (src/data/papers) plus the chapter question bank.
 * Kertas 2: struktur, esei and KBAT items from the Bank Soalan Titik Sejarah (src/data/k2).
 */
export const spmCategories: {
  id: SpmCategory;
  title: string;
  short: string;
  description: string;
  icon: 'list' | 'create' | 'document-text' | 'bulb';
}[] = [
  { id: 'k1', title: 'Kertas 1', short: 'Objektif', description: 'Kertas penuh 40 soalan dengan masa, atau latihan pantas.', icon: 'list' },
  { id: 'k2-struktur', title: 'Kertas 2', short: 'Struktur', description: 'Bahagian A. Soalan berpandukan sumber, 10 markah setiap satu.', icon: 'create' },
  { id: 'k2-esei', title: 'Kertas 2', short: 'Esei', description: 'Bahagian B. Soalan huraian, 20 markah setiap satu.', icon: 'document-text' },
  { id: 'kbat', title: 'KBAT', short: 'Aras tinggi', description: 'Soalan pendapat yang dinilai dengan rubrik aras.', icon: 'bulb' },
];

/** Item ids: "k2-t4-07-s3" is question 3 of a set, "k2-t4-07-s3-kbat2" is only its KBAT part. */
export function getSpmItem(id: string): SpmItem | undefined {
  const m = /^(k2-\w+-\d\d)-s\d(-kbat\d)?$/.exec(id);
  const set = m ? getK2Set(m[1]) : undefined;
  return set && k2Items(set).find((i) => i.id === id);
}

export interface SpmRow {
  id: string;
  setId: string;
  chapterId: string;
  title: string;
  marks: number;
}

/** Struktur, esei or KBAT questions of one chapter, or of the whole syllabus. */
export function spmRows(category: Exclude<SpmCategory, 'k1'>, chapterId?: string): SpmRow[] {
  return k2Rows()
    .filter((r) => (!chapterId || r.chapterId === chapterId) && (category === 'kbat' || spmCategoryOf(`${r.setId}-s${r.n}`) === category))
    .map((r) => {
      const base = { id: `${r.setId}-s${r.n}`, setId: r.setId, chapterId: r.chapterId };
      if (category === 'kbat') return { ...base, id: `${base.id}-kbat${r.kbat.part}`, title: r.kbat.question, marks: r.kbat.marks };
      return { ...base, title: r.title, marks: category === 'k2-struktur' ? 10 : 20 };
    });
}

/** Kind of a Kertas 2 item, read from its id. Questions 1 to 4 are struktur, 5 to 9 are esei. */
export function spmCategoryOf(itemId: string): Exclude<SpmCategory, 'k1'> {
  if (itemId.includes('-kbat')) return 'kbat';
  return Number(itemId.slice(-1)) <= 4 ? 'k2-struktur' : 'k2-esei';
}
