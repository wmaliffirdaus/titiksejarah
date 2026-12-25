import type { K2Set } from './k2';
import { parseK2 } from './parse';
import { load } from './sets';

const cache = new Map<string, K2Set>();

export function getK2Set(id: string): K2Set | undefined {
  if (!cache.has(id) && Object.hasOwn(load, id)) {
    const raw = load[id]();
    cache.set(id, typeof raw === 'string' ? parseK2(raw) : raw);
  }
  return cache.get(id);
}

/** One Kertas 2 question as shown in the lists by chapter. */
export interface K2Row {
  setId: string;
  n: number;
  chapterId: string;
  title: string;
  kbat: { part: number; marks: number; question: string };
}

let rows: K2Row[] | undefined;

/** Every Kertas 2 question, without reading the sets. */
export function k2Rows(): K2Row[] {
  rows ??= (require('./questions').default as string)
    .trim()
    .split('\n')
    .map((line) => {
      const [setId, n, chapterId, title, part, marks, question] = line.split('\t');
      return { setId, n: Number(n), chapterId, title, kbat: { part: Number(part), marks: Number(marks), question } };
    });
  return rows;
}
