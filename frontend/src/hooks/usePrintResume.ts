import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

export function usePrintResume() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    pageStyle:
      "@page { size:A4; margin:0 } @media print { body { -webkit-print-color-adjust:exact; print-color-adjust:exact } }",
  });

  return { previewRef, handlePrint };
}
