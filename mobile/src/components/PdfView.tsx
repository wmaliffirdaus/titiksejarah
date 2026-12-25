import { useEffect, useRef, useState } from 'react';
import { WebView } from 'react-native-webview';
import { colors } from '../constants/theme';
import { loadPdf } from '../utils/pdfCache';
import { pdfReaderHtml } from './pdfReaderHtml';

export interface PdfViewProps {
  fileId: string;
  downloadUrl: string;
  /** Used by the web build only. */
  previewUrl: string;
  title: string;
  onLoaded: () => void;
  onFailed: () => void;
}

/** Shows a PDF inside the app. Give it a new `key` for each file. The web build uses PdfView.web.tsx. */
export function PdfView({ fileId, downloadUrl, title, onLoaded, onFailed }: PdfViewProps) {
  const web = useRef<WebView<object>>(null);
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<string | null>(null);
  const failed = useRef(onFailed);
  failed.current = onFailed;

  useEffect(() => {
    let live = true;
    loadPdf(fileId, downloadUrl)
      .then((d) => live && setData(d))
      .catch(() => live && failed.current());
    return () => {
      live = false;
    };
  }, [fileId, downloadUrl]);

  useEffect(() => {
    if (ready && data) web.current?.injectJavaScript(`window.openPdf("${data}");true;`);
  }, [ready, data]);

  return (
    <WebView<object>
      ref={web}
      source={{ html: pdfReaderHtml }}
      originWhitelist={['about:*']}
      onMessage={(e) => {
        const m = e.nativeEvent.data;
        if (m === 'ready') setReady(true);
        else if (m === 'shown') onLoaded();
        else if (m === 'failed') onFailed();
      }}
      onError={onFailed}
      onRenderProcessGone={onFailed}
      setSupportMultipleWindows={false}
      setDisplayZoomControls={false}
      accessibilityLabel={title}
      style={{ flex: 1, backgroundColor: colors.background }}
    />
  );
}
