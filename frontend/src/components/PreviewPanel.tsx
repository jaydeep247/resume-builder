import React, { useEffect, useRef, useState } from "react";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import type { ResumeData, TemplateId } from "@/types/resume";

interface PreviewPanelProps {
  templateId: TemplateId;
  data: ResumeData;
  previewRef: React.RefObject<HTMLDivElement | null>;
}

const PREVIEW_WIDTH = 794;
const PREVIEW_HEIGHT = 1123;

const S: Record<string, React.CSSProperties> = {
  root: {
    width: "100%",
    display: "block",
  },
  wrapper: {
    width: "100%",
    overflow: "hidden",
    position: "relative",
  },
  stage: {
    position: "relative",
    width: "794px",
    transformOrigin: "top left",
  },
  isolation: {
    all: "initial" as const,
    display: "block",
  },
};

const PreviewPanel: React.FC<PreviewPanelProps> = ({ templateId, data, previewRef }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const wrapper = wrapperRef.current;

    if (!wrapper) {
      return;
    }

    const updateScale = (width: number) => {
      setScale(width / PREVIEW_WIDTH);
    };

    updateScale(wrapper.getBoundingClientRect().width);

    const observer = new ResizeObserver((entries: ResizeObserverEntry[]) => {
      const width = entries[0]?.contentRect.width ?? PREVIEW_WIDTH;
      updateScale(width);
    });

    observer.observe(wrapper);

    return () => {
      observer.disconnect();
    };
  }, []);

  const TemplateComponent = Object.prototype.hasOwnProperty.call(TEMPLATE_REGISTRY, templateId)
    ? TEMPLATE_REGISTRY[templateId]
    : TEMPLATE_REGISTRY.classic;

  return (
    <div ref={wrapperRef} style={S.root}>
      <div style={{ ...S.wrapper, height: `${PREVIEW_HEIGHT * scale}px` }}>
        <div
          style={{
            ...S.stage,
            height: `${PREVIEW_HEIGHT * scale}px`,
            transform: `scale(${scale})`,
          }}
        >
          <div style={S.isolation}>
            <div ref={previewRef}>
              <TemplateComponent data={data} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;
