import type { PdfViewProps } from './PdfView';

export function PdfView({ previewUrl, title, onLoaded }: PdfViewProps) {
  return <iframe src={previewUrl} title={title} onLoad={onLoaded} style={{ border: 0, width: '100%', height: '100%', flex: 1 }} />;
}
