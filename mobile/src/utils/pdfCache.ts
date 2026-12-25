import { Directory, File, Paths } from 'expo-file-system';

/** After this long an opened PDF is fetched again, so corrections made in Drive reach students. */
const REFRESH_AFTER_MS = 30 * 24 * 60 * 60 * 1000;
/** base64 of "%PDF": Drive can answer with a web page instead of the file. */
const PDF_START = 'JVBER';

/**
 * Returns a PDF as base64, keeping a copy on the phone so a set opened once can be read without internet.
 * Throws when there is no copy and the download fails.
 */
export async function loadPdf(fileId: string, downloadUrl: string): Promise<string> {
  const dir = new Directory(Paths.document, 'bank-pdf');
  dir.create({ intermediates: true, idempotent: true });
  const saved = new File(dir, `${fileId}.pdf`);
  const fresh = saved.exists && Date.now() - (saved.lastModified ?? 0) < REFRESH_AFTER_MS;
  if (fresh) return saved.base64();

  const part = new File(dir, `${fileId}.part`);
  try {
    await File.downloadFileAsync(downloadUrl, part, { idempotent: true });
    const data = await part.base64();
    if (!data.startsWith(PDF_START)) throw new Error('Not a PDF');
    if (saved.exists) saved.delete();
    await part.move(saved);
    return data;
  } catch (e) {
    if (part.exists) part.delete();
    if (saved.exists) return saved.base64();
    throw e;
  }
}
