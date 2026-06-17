import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  PersonalInfo,
  ProjectItem,
  ResumeData,
  SkillItem,
} from "../types/resume";

export const SAMPLE_DATA: ResumeData = {
  personal: {
    fullName: "Your Name",
    jobTitle: "Senior Product Designer",
    email: "hello@example.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    website: "portfolio.example.com",
  },
  summary:
    "Product designer with a strong track record of shipping thoughtful interfaces, simplifying workflows, and collaborating across product, engineering, and research.",
  experience: [
    {
      id: "exp-1",
      company: "Lumina Labs",
      title: "Lead Product Designer",
      startDate: "2022",
      endDate: "Present",
      location: "Remote",
      description:
        "Led the redesign of the resume builder experience and improved conversion across the onboarding flow.",
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "Design Institute",
      degree: "B.Des.",
      fieldOfStudy: "Interaction Design",
      startDate: "2016",
      endDate: "2020",
      description: "Focused on UX systems, visual hierarchy, and human-centered design.",
    },
  ],
  skills: [
    { id: "skill-1", name: "Figma", level: 92 },
    { id: "skill-2", name: "React", level: 84 },
    { id: "skill-3", name: "Design Systems", level: 95 },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Resume Builder",
      description: "A focused builder experience for fast resume creation.",
      url: "https://example.com",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Google UX Design Certificate",
      issuer: "Google",
      date: "2024",
    },
  ],
  languages: [
    {
      id: "lang-1",
      name: "English",
      proficiency: "Native",
    },
  ],
};

export type {
  PersonalInfo,
  ExperienceItem,
  EducationItem,
  SkillItem,
  ProjectItem,
  CertificationItem,
  LanguageItem,
  ResumeData,
};

