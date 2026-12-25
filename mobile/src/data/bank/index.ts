/**
 * Bank Soalan PDF: 300 sets (150 Kertas 1 + 150 Kertas 2), each a question paper and its Skema Jawapan Cadangan.
 * The PDFs stay in Drive. Their ids are scrambled in this repository (see lock.ts).
 */
import { papers } from '../papers';
import { getBankFiles } from './lock';

export type BankKertas = 1 | 2;
export type BankScope = 't4' | 't5' | 'gab';
export type BankDoc = 'soalan' | 'skema';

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

export const bankFileId = (s: BankSet, doc: BankDoc): string => getBankFiles()[`${s.kertas}-${s.scope}`][doc][s.set - 1];
/** Page shown in the web build. The phone app draws the PDF itself. */
export const bankPreviewUrl = (fileId: string) => `https://drive.google.com/file/d/${fileId}/preview`;
export const bankDownloadUrl = (fileId: string) => `https://drive.usercontent.google.com/download?id=${fileId}&export=download`;

/** The same paper with timer and marking inside the app, when it exists (Kertas 1, T4 and Gabungan sets 1 to 10). */
export function interactivePaperId(s: BankSet): string | undefined {
  if (s.kertas !== 1 || s.scope === 't5') return undefined;
  return papers.find((p) => p.scope === (s.scope === 't4' ? 'T4' : 'T4T5') && p.set === s.set)?.id;
}
