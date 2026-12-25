import { bankSets, practiceId } from '../bank/sets';
import type { Paper } from './paper';
import { parsePaper } from './parse';
import { load } from './sets';

/** Questions in every Kertas 1 paper. */
export const PAPER_SIZE = 40;

/** Ids of all Kertas 1 papers. The questions are read with getPaper. */
export const paperIds: string[] = bankSets.filter((s) => s.kertas === 1).map(practiceId);

const cache = new Map<string, Paper>();

export function getPaper(id: string): Paper | undefined {
  if (!cache.has(id) && Object.hasOwn(load, id)) {
    const raw = load[id]();
    cache.set(id, typeof raw === 'string' ? parsePaper(raw) : raw);
  }
  return cache.get(id);
}

export function paperTitle(p: Pick<Paper, 'scope' | 'set'>): string {
  return `${{ T4: 'Tingkatan 4', T5: 'Tingkatan 5', T4T5: 'Gabungan' }[p.scope]}, set ${p.set}`;
}
