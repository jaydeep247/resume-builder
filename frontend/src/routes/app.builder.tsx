import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Languages,
  Plus,
  GripVertical,
  ChevronDown,
  Sparkles,
  Download,
  ZoomIn,
  ZoomOut,
  Palette,
  ShieldCheck,
  Loader2,
  Trash2,
  FileText,
} from "lucide-react";
import { authFetch } from "@/lib/auth";
import { generateSummaryAI, enhanceBulletAI } from "@/lib/ai";
import { error as logError } from "@/lib/logger";
import PreviewPanel from "@/components/PreviewPanel";
import type { ResumeData, TemplateId } from "@/types/resume";
import { SAMPLE_DATA } from "@/templates/types";
import { usePrintResume } from "@/hooks/usePrintResume";

export const Route = createFileRoute("/app/builder")({
  head: () => ({ meta: [{ title: "Resume Builder — Lumina" }] }),
  component: BuilderPage,
});

type Draft = {
  key?: string;
  title: string;
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    website: string;
  };
  summary: string;
  workExperience: WorkExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
};

type WorkExperienceItem = {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

type EducationItem = {
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
};

type ProjectItem = {
  projectName: string;
  role: string;
  technologies: string;
  description: string;
};

type CertificationItem = {
  certificationName: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
};

type LanguageItem = {
  language: string;
  proficiency: string;
};

type SaveStatus = "idle" | "saving" | "saved" | "error";

type ArraySection = Exclude<keyof Draft, "key" | "title" | "personalInfo" | "summary">;

type DraftInput = {
  key?: unknown;
  sections?: unknown;
  personalInfo?: unknown;
  personal?: unknown;
  title?: unknown;
  summary?: unknown;
  workExperience?: unknown;
  experience?: unknown;
  education?: unknown;
  skills?: unknown;
  projects?: unknown;
  certifications?: unknown;
  languages?: unknown;
};

type BuilderSearch = {
  id?: string;
  mode?: "create" | "edit";
  template?: TemplateId;
};

const SECTIONS_CONFIG = [
  { id: "personalInfo", label: "Personal Info", icon: User },
  { id: "summary", label: "Summary", icon: Sparkles },
  {
    id: "workExperience",
    label: "Work Experience",
    icon: Briefcase,
    isArray: true,
    emptyLabel: "No work experience added yet",
    addLabel: "Add experience item",
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    isArray: true,
    emptyLabel: "Add your education details",
    addLabel: "Add education item",
  },
  {
    id: "skills",
    label: "Skills",
    icon: Wrench,
    isArray: true,
    emptyLabel: "Add your skills",
    addLabel: "Add skill",
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderGit2,
    isArray: true,
    emptyLabel: "No projects added yet",
    addLabel: "Add project",
  },
  {
    id: "certifications",
    label: "Certifications",
    icon: Award,
    isArray: true,
    emptyLabel: "No certifications added yet",
    addLabel: "Add certification",
  },
  {
    id: "languages",
    label: "Languages",
    icon: Languages,
    isArray: true,
    emptyLabel: "No languages added yet",
    addLabel: "Add language",
  },
];

function createWorkExperienceItem(): WorkExperienceItem {
  return { title: "", company: "", startDate: "", endDate: "", description: "" };
}

function createEducationItem(): EducationItem {
  return { school: "", degree: "", field: "", startDate: "", endDate: "", description: "" };
}

function createProjectItem(): ProjectItem {
  return { projectName: "", role: "", technologies: "", description: "" };
}

function createCertificationItem(): CertificationItem {
  return { certificationName: "", issuer: "", issueDate: "", credentialId: "" };
}

function createLanguageItem(): LanguageItem {
  return { language: "", proficiency: "" };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toStringValue(value: unknown) {
  return typeof value === "string" ? value : "";
}

function valueOrEmpty(value: unknown) {
  return typeof value === "string" ? value : "";
}

function toStringList(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => (typeof item === "string" ? item : "")).filter(Boolean);
}

function isArraySection(section: keyof Draft): section is ArraySection {
  return (
    section !== "key" && section !== "title" && section !== "personalInfo" && section !== "summary"
  );
}

function normalizeItemList<T>(value: unknown, mapItem: (item: Record<string, unknown>) => T) {
  if (!Array.isArray(value)) {
    return [] as T[];
  }

  return value.flatMap((item) => (isRecord(item) ? [mapItem(item)] : []));
}

function createEmptyDraft(): Draft {
  return {
    title: "Untitled Resume",
    personalInfo: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      website: "",
    },
    summary: "",
    workExperience: [createWorkExperienceItem()],
    education: [createEducationItem()],
    skills: [""],
    projects: [createProjectItem()],
    certifications: [createCertificationItem()],
    languages: [createLanguageItem()],
  };
}

function normalizeDraft(input: DraftInput): Draft {
  const source = isRecord(input.sections) ? input.sections : isRecord(input) ? input : {};
  const personalInfo = isRecord(source.personalInfo)
    ? source.personalInfo
    : isRecord(source.personal)
      ? source.personal
      : {};

  return {
    key:
      typeof source.key === "string"
        ? source.key
        : typeof input.key === "string"
          ? input.key
          : undefined,
    title: typeof source.title === "string" ? source.title : "Untitled Resume",
    personalInfo: {
      fullName: toStringValue(personalInfo.fullName),
      jobTitle: toStringValue(personalInfo.jobTitle) || toStringValue(personalInfo.title),
      email: toStringValue(personalInfo.email),
      phone: toStringValue(personalInfo.phone),
      location: toStringValue(personalInfo.location),
      website: toStringValue(personalInfo.website),
    },
    summary:
      toStringValue(source.summary) ||
      (isRecord(source.summary) ? toStringValue(source.summary.summary) : ""),
    workExperience: normalizeItemList(source.workExperience ?? source.experience, (item) => ({
      title: toStringValue(item.title),
      company: toStringValue(item.company),
      startDate: toStringValue(item.startDate) || toStringValue(item.start),
      endDate: toStringValue(item.endDate) || toStringValue(item.end),
      description: toStringValue(item.description),
    })) || [createWorkExperienceItem()],
    education: normalizeItemList(source.education, (item) => ({
      school: toStringValue(item.school),
      degree: toStringValue(item.degree),
      field: toStringValue(item.field),
      startDate: toStringValue(item.startDate) || toStringValue(item.start),
      endDate: toStringValue(item.endDate) || toStringValue(item.end),
      description: toStringValue(item.description),
    })) || [createEducationItem()],
    skills: toStringList(source.skills),
    projects: normalizeItemList(source.projects, (item) => ({
      projectName: toStringValue(item.projectName) || toStringValue(item.name),
      role: toStringValue(item.role),
      technologies: toStringValue(item.technologies),
      description: toStringValue(item.description),
    })) || [createProjectItem()],
    certifications: normalizeItemList(source.certifications, (item) => ({
      certificationName: toStringValue(item.certificationName) || toStringValue(item.name),
      issuer: toStringValue(item.issuer),
      issueDate: toStringValue(item.issueDate) || toStringValue(item.year),
      credentialId: toStringValue(item.credentialId),
    })) || [createCertificationItem()],
    languages: normalizeItemList(source.languages, (item) => ({
      language: toStringValue(item.language) || (typeof item === "string" ? item : ""),
      proficiency: toStringValue(item.proficiency),
    })) || [createLanguageItem()],
  };
}

function createEntityId(prefix: string, index: number, seed: string) {
  const normalizedSeed = seed
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${prefix}-${index + 1}${normalizedSeed ? `-${normalizedSeed}` : ""}`;
}

function toResumeData(draft: Draft): ResumeData {
  return {
    personal: {
      fullName: draft.personalInfo.fullName,
      jobTitle: draft.personalInfo.jobTitle,
      email: draft.personalInfo.email,
      phone: draft.personalInfo.phone,
      location: draft.personalInfo.location,
      website: draft.personalInfo.website,
    },
    summary: draft.summary,
    experience: draft.workExperience
      .filter((item) => item.title || item.company || item.description)
      .map((item, index) => ({
        id: createEntityId("exp", index, `${item.company}-${item.title}`),
        company: item.company,
        title: item.title,
        startDate: item.startDate,
        endDate: item.endDate,
        location: "",
        description: item.description,
      })),
    education: draft.education
      .filter((item) => item.school || item.degree || item.description)
      .map((item, index) => ({
        id: createEntityId("edu", index, `${item.school}-${item.degree}`),
        school: item.school,
        degree: item.degree,
        fieldOfStudy: item.field,
        startDate: item.startDate,
        endDate: item.endDate,
        description: item.description,
      })),
    skills: draft.skills.filter(Boolean).map((name, index) => ({
      id: createEntityId("skill", index, name),
      name,
      level: 0,
    })),
    projects: draft.projects
      .filter((item) => item.projectName || item.description)
      .map((item, index) => ({
        id: createEntityId("proj", index, item.projectName),
        name: item.projectName,
        description: [item.role, item.technologies, item.description].filter(Boolean).join(" • "),
        url: "",
      })),
    certifications: draft.certifications
      .filter((item) => item.certificationName || item.issuer)
      .map((item, index) => ({
        id: createEntityId("cert", index, item.certificationName),
        name: item.certificationName,
        issuer: item.issuer,
        date: item.issueDate,
      })),
    languages: draft.languages
      .filter((item) => item.language || item.proficiency)
      .map((item, index) => ({
        id: createEntityId("lang", index, item.language),
        name: item.language,
        proficiency: item.proficiency,
      })),
  };
}

function buildSavePayload(draft: Draft) {
  return {
    title: draft.title,
    personalInfo: draft.personalInfo,
    summary: draft.summary,
    workExperience: draft.workExperience,
    education: draft.education,
    skills: draft.skills.filter(Boolean),
    projects: draft.projects,
    certifications: draft.certifications,
    languages: draft.languages,
  };
}

function createArrayItem(section: keyof Draft) {
  switch (section) {
    case "workExperience":
      return createWorkExperienceItem();
    case "education":
      return createEducationItem();
    case "skills":
      return "";
    case "projects":
      return createProjectItem();
    case "certifications":
      return createCertificationItem();
    case "languages":
      return createLanguageItem();
    default:
      return {};
  }
}

function getResumeName(draft: Draft) {
  return draft.personalInfo.fullName || draft.title || "Untitled Resume";
}

function getResumeRole(draft: Draft) {
  return draft.personalInfo.jobTitle || "Resume draft";
}

function previewHasContent(draft: Draft) {
  return Boolean(
    draft.personalInfo.fullName ||
    draft.personalInfo.jobTitle ||
    draft.summary ||
    draft.workExperience.some((item) => item.title || item.company || item.description) ||
    draft.education.some((item) => item.school || item.degree || item.description) ||
    draft.skills.some(Boolean) ||
    draft.projects.some((item) => item.projectName || item.description) ||
    draft.certifications.some((item) => item.certificationName || item.issuer) ||
    draft.languages.some((item) => item.language || item.proficiency),
  );
}

function BuilderPage() {
  const navigate = useNavigate();
  const search = Route.useSearch() as BuilderSearch;
  const draftId = search?.id as string | undefined;
  const mode = search?.mode === "edit" ? "edit" : "create";
  const templateId = search?.template ?? "classic";

  const [active, setActive] = useState("personalInfo");
  const [draft, setDraft] = useState<Draft>(createEmptyDraft());
  const [resumeId, setResumeId] = useState<string | undefined>(draftId);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState(SAMPLE_DATA);
  const { previewRef, handlePrint } = usePrintResume();
  // AI state
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [enhancingBullet, setEnhancingBullet] = useState<string | null>(null);

  // ── AI handlers ──────────────────────────────────────────────────────────
  const handleAutoGenerateSummary = async () => {
    setGeneratingSummary(true);
    setSummaryError(null);
    try {
      const { summary } = await generateSummaryAI({
        personalInfo: draft.personalInfo,
        workExperience: draft.workExperience,
        education: draft.education,
        skills: draft.skills.filter(Boolean),
      });
      updateSummary(summary);
    } catch (err) {
      setSummaryError(err instanceof Error ? err.message : "Failed to generate summary");
    } finally {
      setGeneratingSummary(false);
    }
  };

  const handleEnhanceBullet = async (
    section: keyof Draft,
    idx: number,
    description: string,
    title: string,
    company: string
  ) => {
    const key = `${String(section)}-${idx}`;
    setEnhancingBullet(key);
    try {
      const { enhanced } = await enhanceBulletAI({ bullet: description, jobTitle: title, company });
      updateArrayItem(section, idx, { description: enhanced });
    } catch {
      // fail silently — user's text stays unchanged
    } finally {
      setEnhancingBullet(null);
    }
  };

  const loadDraft = async () => {
    if (!draftId) {
      setDraft(createEmptyDraft());
      return;
    }

    try {
      const res = await authFetch(`/api/resumes/${draftId}`);
      if (res.status === 401) {
        navigate({ to: "/login", replace: true });
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const normalizedDraft = normalizeDraft(data);
        setDraft(normalizedDraft);
        setResumeData(toResumeData(normalizedDraft));
        setResumeId(data.id || data.resumeId || data.key || draftId);
      } else {
        setDraft(createEmptyDraft());
        setResumeData(SAMPLE_DATA);
      }
    } catch (error) {
      logError("Failed to fetch draft", {
        message: error instanceof Error ? error.message : String(error),
        draftId,
      });
      setDraft(createEmptyDraft());
      setResumeData(SAMPLE_DATA);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { loadDraft(); }, [draftId, navigate]);

  const activeSectionConfig = SECTIONS_CONFIG.find((s) => s.id === active)!;
  const sectionData = draft[active as keyof Draft];

  const effectiveResumeId = resumeId || draftId;

  const handleSaveDraft = async () => {
    setSaveStatus("saving");
    setSaveError(null);

    try {
      const payload = buildSavePayload(draft);

      if (!effectiveResumeId) {
        const createResponse = await authFetch("/api/resumes", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (createResponse.status === 401) {
          navigate({ to: "/login", replace: true });
          return;
        }

        if (!createResponse.ok) {
          throw new Error("Failed to create a draft");
        }

        const created = await createResponse.json();
        const createdId = created.id || created.resumeId || created.key;
        const normalizedCreated = normalizeDraft(created);
        setResumeId(createdId);
        setDraft(normalizedCreated);
        setResumeData(toResumeData(normalizedCreated));
        setSaveStatus("saved");
        navigate({ to: "/app/builder", search: { id: createdId, mode: "edit" } });
        return;
      }

      const response = await authFetch(`/api/resumes/${effectiveResumeId}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 401) {
        navigate({ to: "/login", replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to save draft");
      }

      const updated = await response.json().catch(() => null);
      if (updated) {
        const normalizedUpdated = normalizeDraft(updated);
        setDraft(normalizedUpdated);
        setResumeData(toResumeData(normalizedUpdated));
      }
      setSaveStatus("saved");
      if (mode === "create") {
        navigate({ to: "/app/builder", search: { id: effectiveResumeId, mode: "edit" } });
      }
    } catch (error) {
      logError("Failed to save draft", {
        message: error instanceof Error ? error.message : String(error),
        resumeId: effectiveResumeId,
      });
      setSaveStatus("error");
      setSaveError(error instanceof Error ? error.message : "Unable to save draft");
    }
  };

  const handleAddItem = () => {
    if (!activeSectionConfig.isArray) return;
    if (!isArraySection(active as keyof Draft)) return;
    const key = active as ArraySection;
    setDraft((prev) => ({
      ...prev,
      [key]: [...(prev[key] as unknown[]), createArrayItem(key)],
    }));
  };

  const updatePersonalInfo = (field: string, value: string) => {
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            personalInfo: {
              ...prev.personalInfo,
              [field]: value,
            },
          }
        : prev,
    );

    setResumeData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  const updateSummary = (value: string) => {
    setDraft((prev) => (prev ? { ...prev, summary: value } : prev));
    setResumeData((prev) => ({ ...prev, summary: value }));
  };

  const updateArrayItem = (section: keyof Draft, index: number, patch: Record<string, string>) => {
    if (!isArraySection(section)) return;

    setDraft((prev) => {
      const nextItems = [...(prev[section] as unknown[])];
      nextItems[index] = { ...(nextItems[index] as Record<string, string>), ...patch } as typeof nextItems[number];
      return { ...prev, [section]: nextItems };
    });

    setResumeData((prev) => {
      if (section === "workExperience") {
        const nextExperience = [...prev.experience];
        const current = nextExperience[index] || {
          id: createEntityId("exp", index, patch.company || "new"),
          company: "",
          title: "",
          startDate: "",
          endDate: "",
          location: "",
          description: "",
        };

        nextExperience[index] = {
          ...current,
          title: patch.title ?? current.title,
          company: patch.company ?? current.company,
          startDate: patch.startDate ?? current.startDate,
          endDate: patch.endDate ?? current.endDate,
          location: patch.location ?? current.location,
          description: patch.description ?? current.description,
        };

        return { ...prev, experience: nextExperience };
      }

      if (section === "education") {
        const nextEducation = [...prev.education];
        const current = nextEducation[index] || {
          id: createEntityId("edu", index, patch.school || "new"),
          school: "",
          degree: "",
          fieldOfStudy: "",
          startDate: "",
          endDate: "",
          description: "",
        };

        nextEducation[index] = {
          ...current,
          school: patch.school ?? current.school,
          degree: patch.degree ?? current.degree,
          fieldOfStudy: patch.fieldOfStudy ?? current.fieldOfStudy,
          startDate: patch.startDate ?? current.startDate,
          endDate: patch.endDate ?? current.endDate,
          description: patch.description ?? current.description,
        };

        return { ...prev, education: nextEducation };
      }

      if (section === "projects") {
        const nextProjects = [...prev.projects];
        const current = nextProjects[index] || {
          id: createEntityId("proj", index, patch.projectName || "new"),
          name: "",
          description: "",
          url: "",
        };

        nextProjects[index] = {
          ...current,
          name: patch.projectName ?? current.name,
          description: patch.description ?? current.description,
          url: patch.url ?? current.url,
        };

        return { ...prev, projects: nextProjects };
      }

      if (section === "certifications") {
        const nextCertifications = [...prev.certifications];
        const current = nextCertifications[index] || {
          id: createEntityId("cert", index, patch.certificationName || "new"),
          name: "",
          issuer: "",
          date: "",
        };

        nextCertifications[index] = {
          ...current,
          name: patch.certificationName ?? current.name,
          issuer: patch.issuer ?? current.issuer,
          date: patch.issueDate ?? current.date,
        };

        return { ...prev, certifications: nextCertifications };
      }

      if (section === "languages") {
        const nextLanguages = [...prev.languages];
        const current = nextLanguages[index] || {
          id: createEntityId("lang", index, patch.language || "new"),
          name: "",
          proficiency: "",
        };

        nextLanguages[index] = {
          ...current,
          name: patch.language ?? current.name,
          proficiency: patch.proficiency ?? current.proficiency,
        };

        return { ...prev, languages: nextLanguages };
      }

      if (section === "skills") {
        const nextSkills = [...prev.skills];
        const current = nextSkills[index] || {
          id: createEntityId("skill", index, "new"),
          name: "",
          level: 0,
        };

        nextSkills[index] = {
          ...(typeof current === "string" ? { id: createEntityId("skill", index, "new"), name: "", level: 0 } : current),
          name: valueOrEmpty(patch.name ?? patch.skill ?? (typeof current === "string" ? current : current.name)),
        };

        return { ...prev, skills: nextSkills };
      }

      return prev;
    });
  };

  const updateSkillItem = (index: number, value: string) => {
    setDraft((prev) => {
      const nextItems = [...prev.skills];
      nextItems[index] = value;
      return { ...prev, skills: nextItems };
    });

    setResumeData((prev) => {
      const nextSkills = [...prev.skills];
      const current = nextSkills[index] || {
        id: createEntityId("skill", index, value || "new"),
        name: "",
        level: 0,
      };

      nextSkills[index] = {
        ...current,
        name: value,
      };

      return { ...prev, skills: nextSkills };
    });
  };

  const removeArrayItem = (section: keyof Draft, index: number) => {
    if (!isArraySection(section)) return;

    setDraft((prev) => {
      const nextItems = prev[section].filter((_, itemIndex) => itemIndex !== index);

      return {
        ...prev,
        [section]: nextItems.length > 0 ? nextItems : [createArrayItem(section)],
      };
    });

    setResumeData((prev) => {
      if (section === "workExperience") {
        const nextExperience = prev.experience.filter((_, itemIndex) => itemIndex !== index);
        return { ...prev, experience: nextExperience.length > 0 ? nextExperience : SAMPLE_DATA.experience };
      }

      if (section === "education") {
        const nextEducation = prev.education.filter((_, itemIndex) => itemIndex !== index);
        return { ...prev, education: nextEducation.length > 0 ? nextEducation : SAMPLE_DATA.education };
      }

      if (section === "skills") {
        const nextSkills = prev.skills.filter((_, itemIndex) => itemIndex !== index);
        return { ...prev, skills: nextSkills.length > 0 ? nextSkills : SAMPLE_DATA.skills };
      }

      if (section === "projects") {
        const nextProjects = prev.projects.filter((_, itemIndex) => itemIndex !== index);
        return { ...prev, projects: nextProjects.length > 0 ? nextProjects : SAMPLE_DATA.projects };
      }

      if (section === "certifications") {
        const nextCertifications = prev.certifications.filter((_, itemIndex) => itemIndex !== index);
        return {
          ...prev,
          certifications:
            nextCertifications.length > 0 ? nextCertifications : SAMPLE_DATA.certifications,
        };
      }

      if (section === "languages") {
        const nextLanguages = prev.languages.filter((_, itemIndex) => itemIndex !== index);
        return { ...prev, languages: nextLanguages.length > 0 ? nextLanguages : SAMPLE_DATA.languages };
      }

      return prev;
    });
  };

  const saveStatusLabel =
    saveStatus === "saving"
      ? "Saving..."
      : saveStatus === "saved"
        ? "Saved Successfully"
        : saveStatus === "error"
          ? "Failed To Save"
          : mode === "create"
            ? "Draft"
            : "Ready";

  const saveStatusTone =
    saveStatus === "saving"
      ? "text-amber-600 bg-amber-50 border-amber-200"
      : saveStatus === "saved"
        ? "text-emerald-700 bg-emerald-50 border-emerald-200"
        : saveStatus === "error"
          ? "text-red-700 bg-red-50 border-red-200"
          : "text-muted-foreground bg-muted border-border";

  const preview = resumeData;

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Section nav */}
      <aside className="w-72 shrink-0 border-r border-border bg-card overflow-y-auto p-5 hidden md:block">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Editor Sections
          </h3>
        </div>
        <div className="space-y-1.5">
          {SECTIONS_CONFIG.map((s) => {
            const isActive = active === s.id;
            const data = draft[s.id as keyof Draft];
            const hasData = s.isArray
              ? Array.isArray(data) && data.length > 0
              : Object.keys(data || {}).length > 0 || (typeof data === "string" && data.length > 0);

            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all group ${
                  isActive ? "bg-primary/10 ring-1 ring-primary/20" : "hover:bg-muted"
                }`}
              >
                <GripVertical className="size-3.5 text-muted-foreground/40 group-hover:text-muted-foreground" />
                <s.icon
                  className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                />
                <span className={`flex-1 text-sm font-medium ${isActive ? "text-primary" : ""}`}>
                  {s.label}
                </span>
                {s.isArray && Array.isArray(data) && data.length > 0 && (
                  <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                    {data.length}
                  </span>
                )}
                {hasData && !s.isArray && <span className="size-1.5 rounded-full bg-emerald-500" />}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Editor */}
      <section className="flex-1 min-w-0 overflow-y-auto bg-muted/30 p-8 lg:p-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                {mode === "edit" ? "Editing" : "Creating"}
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight mt-1">
                {activeSectionConfig.label}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`hidden sm:inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${saveStatusTone}`}
              >
                {saveStatusLabel}
              </span>
              {activeSectionConfig.isArray && (
                <button
                  onClick={handleAddItem}
                  className="text-xs font-semibold text-primary inline-flex items-center gap-1 hover:bg-primary/10 px-2 py-1.5 rounded-md transition-colors"
                >
                  <Plus className="size-3.5" /> Add item
                </button>
              )}
              <button
                onClick={handleSaveDraft}
                disabled={saveStatus === "saving"}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark disabled:opacity-70 transition-all"
              >
                {saveStatus === "saving" ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4" />
                )}
                {mode === "create"
                  ? saveStatus === "saving"
                    ? "Saving Draft"
                    : "Save Draft"
                  : saveStatus === "saving"
                    ? "Saving Changes"
                    : "Save Changes"}
              </button>
            </div>
          </div>

          {saveError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {saveError}
            </div>
          )}

          {activeSectionConfig.isArray ? (
            <div className="space-y-4">
              {(Array.isArray(sectionData) ? sectionData : []).map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-2xl shadow-soft overflow-hidden"
                >
                  <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/10">
                    <div className="flex items-center gap-3">
                      <GripVertical className="size-4 text-muted-foreground/40 cursor-grab" />
                      <p className="text-sm font-bold">Item {idx + 1}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeArrayItem(active as keyof Draft, idx)}
                        className="text-muted-foreground hover:text-destructive p-1 rounded-md transition-colors"
                      >
                        <Trash2 className="size-4" />
                      </button>
                      <ChevronDown className="size-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="p-6">
                    {active === "workExperience" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field
                          label="Job Title"
                          placeholder="Product Designer"
                          value={(item as WorkExperienceItem).title}
                          onChange={(value) => updateArrayItem(active, idx, { title: value })}
                        />
                        <Field
                          label="Company"
                          placeholder="Acme Inc"
                          value={(item as WorkExperienceItem).company}
                          onChange={(value) => updateArrayItem(active, idx, { company: value })}
                        />
                        <Field
                          label="Start Date"
                          placeholder="Jan 2022"
                          value={(item as WorkExperienceItem).startDate}
                          onChange={(value) => updateArrayItem(active, idx, { startDate: value })}
                        />
                        <Field
                          label="End Date"
                          placeholder="Present"
                          value={(item as WorkExperienceItem).endDate}
                          onChange={(value) => updateArrayItem(active, idx, { endDate: value })}
                        />
                        <div className="md:col-span-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Description
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                handleEnhanceBullet(
                                  active as keyof Draft,
                                  idx,
                                  (item as WorkExperienceItem).description,
                                  (item as WorkExperienceItem).title,
                                  (item as WorkExperienceItem).company
                                )
                              }
                              disabled={!!(enhancingBullet) || !(item as WorkExperienceItem).description?.trim()}
                              className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/10 hover:bg-primary/20 disabled:opacity-40 disabled:cursor-not-allowed px-2 py-0.5 rounded transition-colors"
                            >
                              {enhancingBullet === `${active}-${idx}` ? (
                                <Loader2 className="size-2.5 animate-spin" />
                              ) : (
                                <Sparkles className="size-2.5" />
                              )}
                              {enhancingBullet === `${active}-${idx}` ? "Enhancing..." : "✨ Enhance"}
                            </button>
                          </div>
                          <textarea
                            placeholder="Describe what you accomplished in this role..."
                            value={(item as WorkExperienceItem).description}
                            onChange={(event) =>
                              updateArrayItem(active, idx, { description: event.target.value })
                            }
                            rows={4}
                            className="w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50 resize-none"
                          />
                        </div>
                      </div>
                    )}

                    {active === "education" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field
                          label="School"
                          placeholder="University of Design"
                          value={(item as EducationItem).school}
                          onChange={(value) => updateArrayItem(active, idx, { school: value })}
                        />
                        <Field
                          label="Degree"
                          placeholder="B.Des. Interaction Design"
                          value={(item as EducationItem).degree}
                          onChange={(value) => updateArrayItem(active, idx, { degree: value })}
                        />
                        <Field
                          label="Field of Study"
                          placeholder="Visual Communication"
                          value={(item as EducationItem).field}
                          onChange={(value) => updateArrayItem(active, idx, { field: value })}
                        />
                        <Field
                          label="Start Date"
                          placeholder="2019"
                          value={(item as EducationItem).startDate}
                          onChange={(value) => updateArrayItem(active, idx, { startDate: value })}
                        />
                        <Field
                          label="End Date"
                          placeholder="2023"
                          value={(item as EducationItem).endDate}
                          onChange={(value) => updateArrayItem(active, idx, { endDate: value })}
                        />
                        <div className="md:col-span-2">
                          <TextareaField
                            label="Description"
                            placeholder="Describe achievements, focus, honors, or thesis..."
                            value={(item as EducationItem).description}
                            onChange={(value) =>
                              updateArrayItem(active, idx, { description: value })
                            }
                            rows={4}
                          />
                        </div>
                      </div>
                    )}

                    {active === "skills" && (
                      <Field
                        label="Skill"
                        placeholder="e.g. React"
                        value={typeof item === "string" ? item : ""}
                        onChange={(value) => updateSkillItem(idx, value)}
                      />
                    )}

                    {active === "projects" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field
                          label="Project Name"
                          placeholder="Design System Redesign"
                          value={(item as ProjectItem).projectName}
                          onChange={(value) => updateArrayItem(active, idx, { projectName: value })}
                        />
                        <Field
                          label="Role"
                          placeholder="Lead Designer"
                          value={(item as ProjectItem).role}
                          onChange={(value) => updateArrayItem(active, idx, { role: value })}
                        />
                        <Field
                          label="Technologies"
                          placeholder="React, Figma, Tailwind"
                          value={(item as ProjectItem).technologies}
                          onChange={(value) =>
                            updateArrayItem(active, idx, { technologies: value })
                          }
                        />
                        <div className="md:col-span-2">
                          <TextareaField
                            label="Description"
                            placeholder="Summarize the project impact..."
                            value={(item as ProjectItem).description}
                            onChange={(value) =>
                              updateArrayItem(active, idx, { description: value })
                            }
                            rows={4}
                          />
                        </div>
                      </div>
                    )}

                    {active === "certifications" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field
                          label="Certification Name"
                          placeholder="Google UX Design Certificate"
                          value={(item as CertificationItem).certificationName}
                          onChange={(value) =>
                            updateArrayItem(active, idx, { certificationName: value })
                          }
                        />
                        <Field
                          label="Issuer"
                          placeholder="Google"
                          value={(item as CertificationItem).issuer}
                          onChange={(value) => updateArrayItem(active, idx, { issuer: value })}
                        />
                        <Field
                          label="Issue Date"
                          placeholder="2024"
                          value={(item as CertificationItem).issueDate}
                          onChange={(value) => updateArrayItem(active, idx, { issueDate: value })}
                        />
                        <Field
                          label="Credential ID"
                          placeholder="1234-ABCD"
                          value={(item as CertificationItem).credentialId}
                          onChange={(value) =>
                            updateArrayItem(active, idx, { credentialId: value })
                          }
                        />
                      </div>
                    )}

                    {active === "languages" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field
                          label="Language"
                          placeholder="English"
                          value={(item as LanguageItem).language}
                          onChange={(value) => updateArrayItem(active, idx, { language: value })}
                        />
                        <Field
                          label="Proficiency"
                          placeholder="Native / Fluent / Intermediate"
                          value={(item as LanguageItem).proficiency}
                          onChange={(value) => updateArrayItem(active, idx, { proficiency: value })}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <button
                onClick={handleAddItem}
                className="w-full rounded-2xl border-2 border-dashed border-border bg-card/30 py-8 text-sm font-medium text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all"
              >
                + Add another {activeSectionConfig.label.toLowerCase()}
              </button>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl shadow-soft p-6">
              {active === "personalInfo" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field
                    label="Full Name"
                    placeholder="e.g. John Doe"
                    value={draft.personalInfo?.fullName || ""}
                    onChange={(value) => updatePersonalInfo("fullName", value)}
                  />
                  <Field
                    label="Job Title"
                    placeholder="e.g. Software Engineer"
                    value={draft.personalInfo?.jobTitle || ""}
                    onChange={(value) => updatePersonalInfo("jobTitle", value)}
                  />
                  <Field
                    label="Email"
                    placeholder="e.g. john@example.com"
                    value={draft.personalInfo?.email || ""}
                    onChange={(value) => updatePersonalInfo("email", value)}
                  />
                  <Field
                    label="Phone"
                    placeholder="e.g. +1 555 123 4567"
                    value={draft.personalInfo?.phone || ""}
                    onChange={(value) => updatePersonalInfo("phone", value)}
                  />
                  <Field
                    label="Location"
                    placeholder="e.g. New York, NY"
                    value={draft.personalInfo?.location || ""}
                    onChange={(value) => updatePersonalInfo("location", value)}
                  />
                  <Field
                    label="Website / Link"
                    placeholder="e.g. linkedin.com/in/johndoe"
                    value={draft.personalInfo?.website || ""}
                    onChange={(value) => updatePersonalInfo("website", value)}
                  />
                </div>
              ) : active === "summary" ? (
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Professional Summary
                    </label>
                    <button
                      onClick={handleAutoGenerateSummary}
                      disabled={generatingSummary}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary/15 disabled:opacity-50 disabled:cursor-not-allowed px-2 py-1 rounded-md transition-colors"
                    >
                      {generatingSummary ? (
                        <Loader2 className="size-3 animate-spin" />
                      ) : (
                        <Sparkles className="size-3" />
                      )}
                      {generatingSummary ? "Generating..." : "Auto-generate"}
                    </button>
                  </div>
                  {summaryError && (
                    <p className="text-xs text-red-600 mb-2">{summaryError}</p>
                  )}
                  <textarea
                    placeholder="Write a brief summary of your professional background..."
                    value={draft.summary || ""}
                    onChange={(event) => updateSummary(event.target.value)}
                    className="w-full rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm leading-relaxed resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    rows={6}
                  />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Start filling out your {activeSectionConfig.label.toLowerCase()} here.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Live preview */}
      <aside className="hidden xl:flex w-[480px] shrink-0 flex-col border-l border-border bg-muted/40">
        <div className="h-12 flex items-center justify-between px-5 border-b border-border bg-card">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Live Preview
          </span>
          <div className="flex items-center gap-1">
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center">
              <ZoomOut className="size-3.5" />
            </button>
            <span className="text-[11px] font-mono text-muted-foreground px-2">100%</span>
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center">
              <ZoomIn className="size-3.5" />
            </button>
            <div className="w-px h-4 bg-border mx-1" />
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center">
              <Palette className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex justify-center">
          <div className="w-full overflow-auto rounded-2xl bg-slate-100/70 p-4 shadow-inner">
            <div className="mx-auto w-[794px] origin-top scale-[0.58] md:scale-[0.62] xl:scale-[0.67]">
              {previewHasContent(draft) ? (
                <PreviewPanel templateId={templateId} data={preview} previewRef={previewRef} />
              ) : (
                <div className="flex h-[1123px] items-center justify-center rounded-none bg-white text-slate-400 shadow-elevated">
                  <div className="text-center">
                    <FileText className="mx-auto mb-3 size-12 text-slate-200" />
                    <p className="text-sm font-medium">Draft Preview</p>
                    <p className="mt-1 text-xs text-slate-300">
                      Start editing sections to see live updates.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border bg-card">
          <button
            onClick={handlePrint}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all"
          >
            <Download className="size-4" /> Download PDF
          </button>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
      />
    </div>
  );
}

function TextareaField({
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        className="mt-1.5 w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50 resize-none"
      />
    </div>
  );
}
