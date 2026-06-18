import type { ComponentType } from "react";
import ClassicTemplate from "./ClassicTemplate";
import SidebarTemplate from "./SidebarTemplate";
import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "./MinimalTemplate";
import CreativeTemplate from "./CreativeTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";
import SlateTemplate from "./SlateTemplate";
import EmberTemplate from "./EmberTemplate";
import NovaTemplate from "./NovaTemplate";
import PulseTemplate from "./PulseTemplate";
import PrismTemplate from "./PrismTemplate";
import ZenithTemplate from "./ZenithTemplate";
import InfographicTemplate from "./InfographicTemplate";
import ATSRESUMETemplate from "./ATSRESUMETemplate";
import type { TemplateId, TemplateProps } from "@/types/resume";

export type TemplateCategory =
  | "Minimal"
  | "Modern"
  | "Creative"
  | "Executive"
  | "Tech"
  | "Academic";

export interface TemplateMeta {
  id: TemplateId;
  label: string;
  category: TemplateCategory;
  description: string;
  accentColor: string;
  atsSafe: boolean;
  isPro: boolean;
}

export const TEMPLATE_REGISTRY: Record<TemplateId, ComponentType<TemplateProps>> = {
  classic: ClassicTemplate,
  sidebar: SidebarTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  nova: NovaTemplate,
  pulse: PulseTemplate,
  prism: PrismTemplate,
  slate: SlateTemplate,
  ember: EmberTemplate,
  zenith: ZenithTemplate,
  infographic: InfographicTemplate,
  atsresume: ATSRESUMETemplate,
};

export const TEMPLATE_META_LIST: TemplateMeta[] = [
  {
    id: "minimal",
    label: "Minimal",
    category: "Minimal",
    description: "A crisp single-page layout with quiet structure and strong ATS readability.",
    accentColor: "#111827",
    atsSafe: true,
    isPro: false,
  },
  {
    id: "slate",
    label: "Slate",
    category: "Minimal",
    description: "A restrained monochrome layout for concise professional storytelling.",
    accentColor: "#475569",
    atsSafe: true,
    isPro: false,
  },
  {
    id: "ember",
    label: "Ember",
    category: "Minimal",
    description: "Warm editorial spacing with compact sections and polished hierarchy.",
    accentColor: "#b45309",
    atsSafe: true,
    isPro: true,
  },
  {
    id: "classic",
    label: "Classic",
    category: "Modern",
    description: "A balanced resume structure with centered identity and familiar flow.",
    accentColor: "#1d4ed8",
    atsSafe: true,
    isPro: false,
  },
  {
    id: "sidebar",
    label: "Sidebar",
    category: "Modern",
    description: "A strong side rail for contact details, skills, and a polished profile.",
    accentColor: "#0f172a",
    atsSafe: false,
    isPro: false,
  },
  {
    id: "modern",
    label: "Modern",
    category: "Modern",
    description: "A technical two-column format tuned for product and engineering profiles.",
    accentColor: "#0f766e",
    atsSafe: false,
    isPro: false,
  },
  {
    id: "pulse",
    label: "Pulse",
    category: "Modern",
    description: "A compact, high-signal layout with visual skill bars and project emphasis.",
    accentColor: "#2563eb",
    atsSafe: false,
    isPro: true,
  },
  {
    id: "creative",
    label: "Creative",
    category: "Creative",
    description: "Expressive color blocking for designers, marketers, and portfolio roles.",
    accentColor: "#7c3aed",
    atsSafe: false,
    isPro: true,
  },
  {
    id: "prism",
    label: "Prism",
    category: "Creative",
    description: "A vivid sidebar composition with sharp contrast and memorable presentation.",
    accentColor: "#db2777",
    atsSafe: false,
    isPro: true,
  },
  {
    id: "executive",
    label: "Executive",
    category: "Executive",
    description: "A formal leadership layout with measured spacing and boardroom polish.",
    accentColor: "#0f172a",
    atsSafe: true,
    isPro: true,
  },
  {
    id: "zenith",
    label: "Zenith",
    category: "Executive",
    description: "A premium executive profile for senior leaders and strategic operators.",
    accentColor: "#334155",
    atsSafe: true,
    isPro: true,
  },
  {
    id: "nova",
    label: "Nova",
    category: "Tech",
    description: "A technical resume built for software, data, cloud, and systems roles.",
    accentColor: "#0891b2",
    atsSafe: false,
    isPro: false,
  },
  {
    id: "infographic",
    label: "Infographic",
    category: "Creative",
    description: "Visual timeline, skill bars, and stats footer. Makes data-heavy resumes scannable.",
    accentColor: "#e53e3e",
    atsSafe: false,
    isPro: true,
  },
  {
    id: "atsresume",
    label: "ATS Resume",
    category: "Tech",
    description: "A highly optimized ATS friendly template.",
    accentColor: "#0f172a",
    atsSafe: true,
    isPro: false,
  },
];
