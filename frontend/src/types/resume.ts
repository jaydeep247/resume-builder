export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  url: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
}

export type TemplateId =
  | "classic"
  | "sidebar"
  | "modern"
  | "minimal"
  | "creative"
  | "executive"
  | "nova"
  | "pulse"
  | "prism"
  | "slate"
  | "ember"
  | "zenith"
  | "infographic"
  | "atsresume";

export interface TemplateProps {
  data: ResumeData;
}

export type ResumeFormData = Partial<ResumeData>;

export const SAMPLE_DATA: ResumeData = {
  personal: {
    fullName: "Maya Chen",
    jobTitle: "Senior Product Designer",
    email: "maya.chen@example.com",
    phone: "+1 (555) 014-9827",
    location: "San Francisco, CA",
    website: "maya.design",
  },
  summary:
    "Product designer with 8 years of experience shaping SaaS workflows, design systems, and high-conversion onboarding experiences for fast-moving product teams.",
  experience: [
    {
      id: "exp-1",
      company: "Lumina Labs",
      title: "Lead Product Designer",
      startDate: "2022",
      endDate: "Present",
      location: "Remote",
      description:
        "Led a cross-functional redesign of the resume builder, improving activation by 28% and reducing first-draft completion time by 35%.",
    },
    {
      id: "exp-2",
      company: "Northstar Studio",
      title: "Product Designer",
      startDate: "2018",
      endDate: "2022",
      location: "San Francisco, CA",
      description:
        "Designed analytics dashboards, component libraries, and research-backed onboarding flows for B2B teams across finance and hiring.",
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "California College of the Arts",
      degree: "BFA",
      fieldOfStudy: "Interaction Design",
      startDate: "2014",
      endDate: "2018",
      description:
        "Focused on information architecture, visual systems, accessibility, and prototyping for digital products.",
    },
  ],
  skills: [
    { id: "skill-1", name: "Product Strategy", level: 94 },
    { id: "skill-2", name: "Figma", level: 96 },
    { id: "skill-3", name: "Design Systems", level: 92 },
    { id: "skill-4", name: "User Research", level: 88 },
    { id: "skill-5", name: "React Collaboration", level: 78 },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Lumina Template Gallery",
      description:
        "Created a scalable template browsing experience with filtering, previews, and template-to-builder handoff.",
      url: "lumina.example.com/templates",
    },
    {
      id: "proj-2",
      name: "Hiring Insights Dashboard",
      description:
        "Designed a recruiting analytics tool that helped teams compare candidate funnels and identify bottlenecks.",
      url: "portfolio.example.com/hiring-insights",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Google UX Design Certificate",
      issuer: "Google",
      date: "2023",
    },
  ],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native" },
    { id: "lang-2", name: "Mandarin", proficiency: "Professional" },
  ],
};
