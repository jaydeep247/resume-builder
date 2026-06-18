// To install the required dependency, run:
// npm install react-to-print

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

export function usePrintResume() {
  const previewRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    documentTitle: "resume",
    pageStyle: `
      @page {
        size: A4;
        margin: 0;
      }
      @media print {
        html, body {
          width: 794px;
          height: 1123px;
          margin: 0;
          padding: 0;
        }
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `,
  });

  return { previewRef, handlePrint };
}
