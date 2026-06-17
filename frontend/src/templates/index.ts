import type * as React from "react";
import {
  TEMPLATE_META_LIST,
  TEMPLATE_REGISTRY,
  type TemplateMeta as RegistryTemplateMeta,
} from "./registry";
import type { TemplateId, TemplateProps } from "../types/resume";

export const TEMPLATE_MAP: Record<TemplateId, React.ComponentType<TemplateProps>> =
  TEMPLATE_REGISTRY;

export interface TemplateMeta {
  id: TemplateId;
  label: string;
  description: string;
  tags: string[];
  accent: string;
  atsSafe: boolean;
}

export const TEMPLATE_LIST: TemplateMeta[] = TEMPLATE_META_LIST.map(
  (template: RegistryTemplateMeta) => ({
    id: template.id,
    label: template.label,
    description: template.description,
    tags: [
      template.category,
      template.atsSafe ? "ATS Safe" : "Visual",
      template.isPro ? "Pro" : "Free",
    ],
    accent: template.accentColor,
    atsSafe: template.atsSafe,
  }),
);

export { TEMPLATE_META_LIST, TEMPLATE_REGISTRY };
