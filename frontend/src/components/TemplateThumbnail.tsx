/**
 * TemplateThumbnail — renders the actual template component scaled down
 * so each gallery card shows a real pixel-perfect preview of the layout.
 */
import React, { useRef, useState, useLayoutEffect } from "react";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import { SAMPLE_DATA } from "@/types/resume";
import type { TemplateId } from "@/types/resume";

// The template components are built for A4 width = 794px
const TEMPLATE_WIDTH = 794;
const TEMPLATE_HEIGHT = 1123;

interface TemplateThumbnailProps {
  /** Template ID from the registry */
  id: string;
  /** Accent color — used only for the loading shimmer */
  accentColor: string;
}

export function TemplateThumbnail({ id, accentColor }: TemplateThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  // Measure the container and compute the scale factor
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

  const TemplateComponent = TEMPLATE_REGISTRY[id as TemplateId];

  if (!TemplateComponent) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `${accentColor}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          color: accentColor,
          fontWeight: 700,
        }}
      >
        {id}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "#f1f5f9",
      }}
    >
      {scale > 0 ? (
        /* Outer clip — sized to the container */
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            /* height matches A4 aspect ratio at this scale */
            height: TEMPLATE_HEIGHT * scale,
            overflow: "hidden",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {/* Inner div scaled from top-left */}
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
            <TemplateComponent data={SAMPLE_DATA} />
          </div>
        </div>
      ) : (
        /* Shimmer while measuring */
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(120deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%)`,
            backgroundSize: "200% 100%",
            animation: "shimmer 1.4s infinite",
          }}
        />
      )}
    </div>
  );
}

export default TemplateThumbnail;
