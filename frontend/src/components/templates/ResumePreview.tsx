import { getTemplateDefinition } from "./catalog";
import type { ResumeData, TemplateId } from "@/types/resume";

export interface ResumePreviewProps {
  data: ResumeData;
  templateId: TemplateId;
}

export function ResumePreview({ data, templateId }: ResumePreviewProps) {
  const template = getTemplateDefinition(templateId);
  const TemplateRenderer = template.renderer;

  return <TemplateRenderer data={data} />;
}
