"use client";

import dynamic from "next/dynamic";
import { ReactElement, useState } from "react";

import { Card, CardContent, CardDescription } from "./card";

// The viewer (and pdf.js under it) is heavy, so it is loaded on demand instead
// of being part of the research page's main bundle.
const PDFViewerInner = dynamic(() => import("./PDFViewerInner"), {
  ssr: false,
});

interface PDF_Props {
  file: string;
}

/**
 * Placeholder shown while the viewer's code and document load. It fills the
 * reserved space so the page does not shift once the PDF appears.
 * @returns A pulsing skeleton with an accessible loading status.
 */
function PDFSkeleton(): ReactElement {
  return (
    <div
      className="bg-card absolute inset-0 flex animate-pulse flex-col gap-4 p-6"
      role="status"
      aria-busy="true"
      aria-label="Loading PDF viewer"
      data-testid="pdf-skeleton"
    >
      <div className="bg-muted h-8 w-2/3 rounded-md" />
      <div className="bg-muted flex-1 rounded-md" />
      <span className="sr-only">Loading PDF viewer...</span>
    </div>
  );
}

/**
 * A viewer for a single PDF. Has many options disabled for safety/ ease of use.
 * @param file The PDF file to load.
 * @returns A PDF_Viewer element with the `file` loaded.
 */
export default function PDF_Viewer({ file }: PDF_Props): ReactElement {
  const [ready, setReady] = useState(false);

  return (
    <Card
      className="py-0 bg-mantle hover:border-accent focus-visible:border-accent group flex flex-col
                 overflow-hidden rounded-xl border shadow-lg transition-all duration-200 hover:shadow-xl focus:outline-none"
      data-testid="pdf viewer card"
    >
      <CardContent className="px-0">
        <CardDescription className="relative h-200 overflow-hidden rounded-xl shadow-lg">
          {!ready && <PDFSkeleton />}
          <div className={`h-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}>
            <PDFViewerInner file={file} onReady={() => setReady(true)} />
          </div>
        </CardDescription>
      </CardContent>
    </Card>
  );
}
