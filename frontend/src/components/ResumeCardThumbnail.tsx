/**
 * ResumeCardThumbnail — renders the actual resume template scaled down
 * into a card thumbnail, using real resume data when available, with
 * SAMPLE_DATA as a graceful fallback.
 */
import React, { useRef, useState, useLayoutEffect } from "react";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import { SAMPLE_DATA } from "@/types/resume";
import type { ResumeData, TemplateId } from "@/types/resume";

const TEMPLATE_WIDTH = 794;
const TEMPLATE_HEIGHT = 1123;

interface ResumeCardThumbnailProps {
  /** The resume data to render (real user data). Renders SAMPLE_DATA if null. */
  data: ResumeData | null;
  /** Template to render — defaults to "classic" */
  templateId?: TemplateId;
}

export function ResumeCardThumbnail({ data, templateId = "classic" }: ResumeCardThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = () => {
      const { width } = el.getBoundingClientRect();
      if (width > 0) setScale(width / TEMPLATE_WIDTH);
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const TemplateComponent = TEMPLATE_REGISTRY[templateId] ?? TEMPLATE_REGISTRY.classic;
  const resumeData = data ?? SAMPLE_DATA;

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "#f8fafc",
      }}
    >
      {scale > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: TEMPLATE_HEIGHT * scale,
            overflow: "hidden",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: TEMPLATE_WIDTH,
              height: TEMPLATE_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <TemplateComponent data={resumeData} />
          </div>
        </div>
      ) : (
        /* Shimmer while measuring */
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(120deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%)",
            backgroundSize: "200% 100%",
          }}
        />
      )}
    </div>
  );
}

export default ResumeCardThumbnail;
