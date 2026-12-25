import type { AppState } from '../types/state';
import { practiceId, type BankSet } from '../data/bank/sets';

export interface SetProgress {
  done: boolean;
  /** Something was answered, but the set is not finished. */
  started: boolean;
  /** Best result in percent, once there is one. */
  percent: number | null;
}

/** Kertas 2 result: Bahagian A (4 x 10) plus the three best essays (3 x 20), as in the exam. */
export function k2Result(state: AppState, setId: string) {
  const mark = (n: number) => state.k2Marks[`${setId}-s${n}`];
  const a = [1, 2, 3, 4].map(mark).filter((m) => !!m);
  const b = [5, 6, 7, 8, 9].map(mark).filter((m) => !!m);
  const best = b.map((m) => m.score).sort((x, y) => y - x).slice(0, 3);
  return {
    score: a.reduce((s, m) => s + m.score, 0) + best.reduce((s, x) => s + x, 0),
    struktur: a.length,
    esei: b.length,
    done: a.length === 4 && b.length >= 3,
  };
}

export function setProgress(state: AppState, set: BankSet): SetProgress {
  const id = practiceId(set);
  // Sets ticked as done in version 1.5 stay done.
  const ticked = !!state.bankDone[set.id];
  if (set.kertas === 1) {
    const best = state.paperAttempts.reduce((m, a) => (a.paperId === id ? Math.max(m, a.score / a.total) : m), -1);
    return { done: ticked || best >= 0, started: state.paperDraft?.paperId === id, percent: best < 0 ? null : Math.round(best * 100) };
  }
  const r = k2Result(state, id);
  return { done: ticked || r.done, started: !r.done && r.struktur + r.esei > 0, percent: r.done ? r.score : null };
}
