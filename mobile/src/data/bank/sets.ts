/** Bank Soalan: 300 practice sets, 50 for each of Kertas 1 and 2 in Tingkatan 4, Tingkatan 5 and Gabungan. */
export type BankKertas = 1 | 2;
export type BankScope = 't4' | 't5' | 'gab';

export interface BankSet {
  /** e.g. '1-t4-07' */
  id: string;
  kertas: BankKertas;
  scope: BankScope;
  set: number;
}

export const SETS_PER_GROUP = 50;

export const bankScopes: { id: BankScope; label: string; note: string }[] = [
  { id: 't4', label: 'Tingkatan 4', note: 'Bab 1 hingga 10 Tingkatan 4' },
  { id: 't5', label: 'Tingkatan 5', note: 'Bab 1 hingga 10 Tingkatan 5' },
  { id: 'gab', label: 'Gabungan', note: 'Gabungan Tingkatan 4 dan 5' },
];

export const bankFormat: Record<BankKertas, string> = {
  1: '40 soalan objektif setiap set',
  2: '4 soalan struktur dan 5 soalan esei setiap set',
};

export const bankId = (kertas: BankKertas, scope: BankScope, set: number) => `${kertas}-${scope}-${String(set).padStart(2, '0')}`;

export function bankGroup(kertas: BankKertas, scope: BankScope): BankSet[] {
  return Array.from({ length: SETS_PER_GROUP }, (_, i) => ({ id: bankId(kertas, scope, i + 1), kertas, scope, set: i + 1 }));
}

export const bankSets: BankSet[] = ([1, 2] as const).flatMap((k) => bankScopes.flatMap((s) => bankGroup(k, s.id)));

const byId = new Map(bankSets.map((s) => [s.id, s]));
export const getBankSet = (id: string | undefined): BankSet | undefined => (id ? byId.get(id) : undefined);

export const bankTitle = (s: BankSet) => `Kertas ${s.kertas}, set ${s.set}`;
export const bankScopeLabel = (s: BankSet) => bankScopes.find((x) => x.id === s.scope)!.note;

/** Id of the questions of a set, e.g. '1-t4-07' is 'k1-t4-07' and '2-gab-03' is 'k2-penuh-03'. */
export const practiceId = (s: BankSet) => `k${s.kertas}-${s.scope === 'gab' ? 'penuh' : s.scope}-${String(s.set).padStart(2, '0')}`;

const byPractice = new Map(bankSets.map((s) => [practiceId(s), s]));
export const bankSetOf = (id: string): BankSet | undefined => byPractice.get(id);

/** Screen that opens a set. */
export const bankRoute = (s: BankSet) => (s.kertas === 1 ? (`/kertas/${practiceId(s)}` as const) : (`/bank/${s.id}` as const));

export const nextBankSet = (s: BankSet) => getBankSet(bankId(s.kertas, s.scope, s.set + 1));
export const prevBankSet = (s: BankSet) => getBankSet(bankId(s.kertas, s.scope, s.set - 1));
