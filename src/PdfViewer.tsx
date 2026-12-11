import { useEffect, useRef, useState } from 'react';
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { LoaderCircle } from 'lucide-react';

GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfViewer({ url, title }: { url: string; title: string }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1),
    [width, setWidth] = useState(700);
  const [error, setError] = useState(''),
    [rendering, setRendering] = useState(true);
  const [textView, setTextView] = useState(false),
    [pageText, setPageText] = useState('');
  const container = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const loading = getDocument({ url, isEvalSupported: false });
    let active = true;
    loading.promise
      .then((doc) => {
        if (active) setPdf(doc);
      })
      .catch(() => {
        if (active)
          setError('This guide could not be rendered. Use Download to read the original PDF.');
      });
    return () => {
      active = false;
      void loading.destroy();
    };
  }, [url]);
  useEffect(() => {
    const observer = new ResizeObserver((entries) =>
      setWidth(Math.min(980, Math.max(240, entries[0].contentRect.width - 40))),
    );
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!pdf || !canvas.current) return;
    let active = true,
      renderTask: RenderTask | undefined;
    setRendering(true);
    pdf
      .getPage(pageNumber)
      .then((page) => {
        if (!active || !canvas.current) return;
        void page.getTextContent().then((content) => {
          if (active)
            setPageText(content.items.map((item) => ('str' in item ? item.str : '')).join('\n'));
        });
        const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
        const element = canvas.current,
          ratio = Math.min(window.devicePixelRatio || 1, 2);
        element.width = Math.floor(viewport.width * ratio);
        element.height = Math.floor(viewport.height * ratio);
        element.style.width = `${viewport.width}px`;
        element.style.height = `${viewport.height}px`;
        renderTask = page.render({
          canvas: element,
          viewport,
          transform: ratio === 1 ? undefined : [ratio, 0, 0, ratio, 0, 0],
        });
        return renderTask.promise;
      })
      .then(() => {
        if (active) setRendering(false);
      })
      .catch((e) => {
        if (active && e.name !== 'RenderingCancelledException')
          setError('Unable to render this page. The original PDF is available to download.');
      });
    return () => {
      active = false;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, width]);
  return (
    <div className="pdf-reader">
      <div className="pdf-controls">
        <button
          className="button small outline"
          disabled={!pdf || pageNumber <= 1 || rendering}
          onClick={() => setPageNumber((n) => n - 1)}
        >
          Previous page
        </button>
        <label>
          Page
          <select
            aria-label="Choose PDF page"
            disabled={!pdf || rendering}
            value={pageNumber}
            onChange={(e) => setPageNumber(Number(e.target.value))}
          >
            {Array.from({ length: pdf?.numPages || 1 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
          <span>of {pdf?.numPages || '…'}</span>
        </label>
        <button
          className="button small outline"
          disabled={!pdf || pageNumber >= pdf.numPages || rendering}
          onClick={() => setPageNumber((n) => n + 1)}
        >
          Next page
        </button>
        <button className="button small outline" onClick={() => setTextView((v) => !v)}>
          {textView ? 'Page view' : 'Read text'}
        </button>
      </div>
      <div ref={container} className="pdf-page-container">
        {error ? (
          <div className="error-box" role="alert">
            {error}
          </div>
        ) : (
          <>
            <canvas
              hidden={textView}
              ref={canvas}
              role="img"
              aria-label={`${title}, page ${pageNumber}`}
            />
            {textView && (
              <article className="pdf-text-view" aria-label={`${title}, page ${pageNumber} text`}>
                {pageText ||
                  'This page has no extractable text. Use the original PDF for illustrations.'}
              </article>
            )}
            {rendering && (
              <div className="pdf-rendering" role="status">
                <LoaderCircle size={22} className="spin" />
                Loading guide…
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
