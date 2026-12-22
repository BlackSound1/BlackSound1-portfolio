"use client";

import { PDFViewer, ZoomMode } from "@embedpdf/react-pdf-viewer";

interface PDFViewerInnerProps {
  file: string;
  onReady?: () => void;
}

/**
 * The actual PDF viewer. It lives in its own module so the wrapper can
 * lazy-load it: keeping `ZoomMode` in here stops the heavy viewer package from
 * being pulled back into the main bundle.
 * @param file The PDF file to load.
 * @param onReady Called once the viewer's plugin registry is ready.
 * @returns A configured PDF viewer.
 */
export default function PDFViewerInner({ file, onReady }: PDFViewerInnerProps) {
  return (
    <PDFViewer
      config={{
        src: file,
        tabBar: "never",
        zoom: {
          defaultZoomLevel: ZoomMode.FitWidth,
        },
        disabledCategories: ["annotation", "redaction", "document", "panel-comment", "page"],
      }}
      style={{ height: "100%" }}
      onReady={onReady}
    />
  );
}
