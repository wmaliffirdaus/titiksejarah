// Page that draws a PDF inside the app's WebView. Bundled by scripts/gen-pdf-reader.mjs.
// The app calls window.openPdf(base64); the page reports 'ready', 'shown' or 'failed' back.
import * as pdfjsWorker from 'pdfjs-dist/legacy/build/pdf.worker.mjs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

// The worker code runs on the page itself: a WebView page made from a string cannot start a worker file.
globalThis.pdfjsWorker = pdfjsWorker;

const tell = (type) => window.ReactNativeWebView?.postMessage(type);
const pages = document.getElementById('pages');
const counter = document.getElementById('counter');

window.openPdf = async (base64) => {
  try {
    const data = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const pdf = await getDocument({ data, isEvalSupported: false }).promise;
    const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
    pages.textContent = '';
    const holders = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const holder = document.createElement('div');
      holder.className = 'page';
      holder.style.aspectRatio = `${first.width} / ${first.height}`;
      holder.dataset.n = String(n);
      pages.appendChild(holder);
      holders.push(holder);
    }

    const draw = async (holder) => {
      if (holder.dataset.on) return;
      holder.dataset.on = '1';
      const page = await pdf.getPage(Number(holder.dataset.n));
      const base = page.getViewport({ scale: 1 });
      // Sharper than the screen so text stays readable when zoomed in, but capped to protect memory.
      const width = Math.min(1200, holder.clientWidth * 3);
      const viewport = page.getViewport({ scale: width / base.width });
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      if (holder.dataset.on) {
        holder.style.aspectRatio = `${base.width} / ${base.height}`;
        holder.replaceChildren(canvas);
      }
    };
    const clear = (holder) => {
      delete holder.dataset.on;
      holder.replaceChildren();
    };

    const near = new IntersectionObserver((list) => list.forEach((e) => (e.isIntersecting ? void draw(e.target) : clear(e.target))), {
      rootMargin: '75% 0px',
    });
    holders.forEach((h) => near.observe(h));

    const count = () => {
      const middle = window.innerHeight / 2;
      const at = holders.findIndex((h) => h.getBoundingClientRect().bottom >= middle);
      counter.textContent = `${at < 0 ? holders.length : at + 1} / ${holders.length}`;
    };
    window.addEventListener('scroll', count, { passive: true });
    count();
    counter.hidden = false;
    await draw(holders[0]);
    tell('shown');
  } catch {
    tell('failed');
  }
};
tell('ready');
