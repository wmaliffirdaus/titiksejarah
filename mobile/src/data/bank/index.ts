/**
 * Printable PDF copies of the Bank Soalan sets: a question paper and its Skema Jawapan Cadangan.
 * The PDFs stay in Drive. Their ids are scrambled in this repository (see lock.ts).
 */
import { getBankFiles } from './lock';
import type { BankSet } from './sets';

export * from './sets';

export type BankDoc = 'soalan' | 'skema';

export const bankFileId = (s: BankSet, doc: BankDoc): string => getBankFiles()[`${s.kertas}-${s.scope}`][doc][s.set - 1];
export const bankDownloadUrl = (fileId: string) => `https://drive.usercontent.google.com/download?id=${fileId}&export=download`;
