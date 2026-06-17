import type { ComponentType } from "react";
import { TEMPLATE_META_LIST, TEMPLATE_REGISTRY } from "@/templates/registry";
import type { ResumeData, TemplateId } from "@/types/resume";

export type { TemplateId } from "@/types/resume";

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  category: string;
  description: string;
  pro: boolean;
  accent: string;
  renderer: ComponentType<{ data: ResumeData }>;
}

export const TEMPLATE_CATALOG: TemplateDefinition[] = TEMPLATE_META_LIST.map((template) => ({
  id: template.id,
  name: template.label,
  category: template.category,
  description: template.description,
  pro: template.isPro,
  accent: template.accentColor,
  renderer: TEMPLATE_REGISTRY[template.id],
}));

export function getTemplateDefinition(templateId: TemplateId) {
  return TEMPLATE_CATALOG.find((template) => template.id === templateId) ?? TEMPLATE_CATALOG[0];
}
