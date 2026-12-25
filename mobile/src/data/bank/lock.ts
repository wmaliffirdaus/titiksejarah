/**
 * The Drive ids of the Bank Soalan PDFs are scrambled so that no PDF link can be read or searched for in this public
 * repository. The app opens them by itself, so this is NOT access control: anyone with the app can open the PDFs.
 */
import { gcm } from '@noble/ciphers/aes';
import { hexToBytes } from '@noble/ciphers/utils';
import { sha256 } from '@noble/hashes/sha2';
import { lockedFiles } from './files.locked';

export type BankFiles = Record<string, { soalan: string[]; skema: string[] }>;

export const appKey = () => sha256('titik-sejarah/bank-soalan');

let files: BankFiles | null = null;

export function getBankFiles(): BankFiles {
  if (!files) {
    const bytes = gcm(appKey(), hexToBytes(lockedFiles.nonce)).decrypt(hexToBytes(lockedFiles.data));
    // The data is plain ASCII, so no TextDecoder is needed (missing on some phone engines).
    let text = '';
    for (let i = 0; i < bytes.length; i++) text += String.fromCharCode(bytes[i]);
    files = JSON.parse(text) as BankFiles;
  }
  return files;
}
