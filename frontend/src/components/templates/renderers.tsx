import React from "react";
import type {
  PersonalInfo,
  ResumeData,
  SkillItem,
} from "@/types/resume";

type TemplateProps = { data: ResumeData };

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" - ");

const parts = (items: Array<string | undefined>) => items.filter(Boolean).join(" | ");

const skillLevel = (sk: SkillItem) => Math.min(100, Math.max(0, sk.level ?? 80));

const S: Record<string, React.CSSProperties> = {
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    color: "#152033",
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "42px",
    overflow: "hidden",
  },
  rootWarm: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#fffdf8",
    color: "#182033",
    fontFamily: "Georgia, Times New Roman, serif",
    padding: "42px",
    overflow: "hidden",
  },
  rootDark: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#111827",
    color: "#f8fafc",
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "34px",
    overflow: "hidden",
  },
  header: {
    borderBottom: "2px solid #111827",
    paddingBottom: "18px",
    marginBottom: "24px",
  },
  centeredHeader: {
    textAlign: "center",
    borderBottom: "1px solid #cbd5e1",
    paddingBottom: "20px",
    marginBottom: "24px",
  },
  name: {
    margin: "0px",
    fontSize: "34px",
    lineHeight: "38px",
    fontWeight: 800,
    letterSpacing: "0px",
  },
  nameLarge: {
    margin: "0px",
    fontSize: "40px",
    lineHeight: "44px",
    fontWeight: 800,
    letterSpacing: "0px",
  },
  title: {
    margin: "6px 0px 0px",
    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 700,
    color: "#2563eb",
  },
  meta: {
    margin: "10px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: "#475569",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 250px",
    gap: "28px",
  },
  evenGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  section: {
    marginBottom: "20px",
  },
  card: {
    border: "1px solid #e2e8f0",
    background: "#ffffff",
    padding: "16px",
    marginBottom: "18px",
  },
  darkCard: {
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    padding: "16px",
    marginBottom: "18px",
  },
  sectionTitle: {
    margin: "0px 0px 10px",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 800,
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#0f172a",
  },
  darkSectionTitle: {
    margin: "0px 0px 10px",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 800,
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#e0f2fe",
  },
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#334155",
  },
  darkParagraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#dbeafe",
  },
  item: {
    marginBottom: "14px",
  },
  itemTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "14px",
    lineHeight: "18px",
    fontWeight: 800,
    color: "#0f172a",
  },
  darkItemTitle: {
    margin: "0px",
    fontSize: "14px",
    lineHeight: "18px",
    fontWeight: 800,
    color: "#ffffff",
  },
  itemSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "16px",
    fontWeight: 700,
    color: "#475569",
  },
  date: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "16px",
    color: "#64748b",
    whiteSpace: "nowrap",
  },
  pillWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "7px",
  },
  pill: {
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    padding: "5px 8px",
    fontSize: "10px",
    lineHeight: "12px",
    fontWeight: 700,
    color: "#334155",
  },
  skillRow: {
    marginBottom: "10px",
  },
  skillLabel: {
    display: "flex",
    justifyContent: "space-between",
    gap: "8px",
    marginBottom: "4px",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 700,
    color: "#334155",
  },
  bar: {
    height: "5px",
    background: "#e2e8f0",
  },
  barFill: {
    height: "5px",
    background: "#2563eb",
  },
  sidebar: {
    background: "#0f172a",
    color: "#ffffff",
    padding: "28px",
  },
  sidebarRoot: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    color: "#152033",
    fontFamily: "Arial, Helvetica, sans-serif",
    display: "grid",
    gridTemplateColumns: "250px 1fr",
    overflow: "hidden",
  },
  sidebarMain: {
    padding: "38px",
  },
  accentRule: {
    width: "56px",
    height: "4px",
    background: "#14b8a6",
    margin: "14px 0px 0px",
  },
};

function ExperienceSection({
  experience,
  title,
  dark,
}: {
  experience: ResumeData["experience"];
  title: string;
  dark?: boolean;
}) {
  return (
    <>
      {experience.length > 0 && (
        <section style={dark ? S.darkCard : S.section}>
          <h2 style={dark ? S.darkSectionTitle : S.sectionTitle}>{title}</h2>
          {experience.map((item) => (
            <div key={item.id} style={S.item}>
              <div style={S.itemTop}>
                <div>
                  <p style={dark ? S.darkItemTitle : S.itemTitle}>
                    {item.title || "Role Title"}
                  </p>
                  <p style={S.itemSub}>
                    {parts([item.company, item.location]) || "Company"}
                  </p>
                </div>
                <p style={S.date}>{range(item.startDate, item.endDate)}</p>
              </div>
              <p style={dark ? S.darkParagraph : S.paragraph}>{item.description}</p>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function EducationSection({ education }: { education: ResumeData["education"] }) {
  return (
    <>
      {education.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Education</h2>
          {education.map((item) => (
            <div key={item.id} style={S.item}>
              <div style={S.itemTop}>
                <div>
                  <p style={S.itemTitle}>{item.school || "School"}</p>
                  <p style={S.itemSub}>
                    {parts([item.degree, item.fieldOfStudy]) || "Degree"}
                  </p>
                </div>
                <p style={S.date}>{range(item.startDate, item.endDate)}</p>
              </div>
              <p style={S.paragraph}>{item.description}</p>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function SkillsSection({ skills, bars }: { skills: ResumeData["skills"]; bars?: boolean }) {
  return (
    <>
      {skills.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Skills</h2>
          {bars ? (
            <div>
              {skills.map((sk) => (
                <div key={sk.id} style={S.skillRow}>
                  <div style={S.skillLabel}>
                    <span>{sk.name}</span>
                    <span>{skillLevel(sk)}%</span>
                  </div>
                  <div style={S.bar}>
                    <div style={{ ...S.barFill, width: `${skillLevel(sk)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={S.pillWrap}>
              {skills.map((sk) => (
                <span key={sk.id} style={S.pill}>
                  {sk.name}
                </span>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}

function ProjectsSection({ projects, title = "Projects" }: { projects: ResumeData["projects"]; title?: string }) {
  return (
    <>
      {projects.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>{title}</h2>
          {projects.map((item) => (
            <div key={item.id} style={S.item}>
              <p style={S.itemTitle}>{item.name || "Project"}</p>
              <p style={S.itemSub}>{item.url}</p>
              <p style={S.paragraph}>{item.description}</p>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function CertificationsSection({ certifications }: { certifications: ResumeData["certifications"] }) {
  return (
    <>
      {certifications.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Certifications</h2>
          {certifications.map((item) => (
            <div key={item.id} style={S.item}>
              <p style={S.itemTitle}>{item.name || "Certification"}</p>
              <p style={S.itemSub}>{parts([item.issuer, item.date])}</p>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function LanguagesSection({ languages }: { languages: ResumeData["languages"] }) {
  return (
    <>
      {languages.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Languages</h2>
          {languages.map((item) => (
            <p key={item.id} style={S.paragraph}>
              <strong>{item.name}</strong> {item.proficiency}
            </p>
          ))}
        </section>
      )}
    </>
  );
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.root}>
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Professional Title"}</p>
        <p style={S.meta}>
          {parts([personal?.email, personal?.phone, personal?.location, personal?.website])}
        </p>
      </header>
      <div style={S.grid}>
        <main>
          {summary.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Summary</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}
          <ExperienceSection experience={experience} title="Experience" />
          <ProjectsSection projects={projects} />
        </main>
        <aside>
          <SkillsSection skills={skills} />
          <EducationSection education={education} />
          <CertificationsSection certifications={certifications} />
          <LanguagesSection languages={languages} />
        </aside>
      </div>
    </article>
  );
};

export const MonolithTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.root}>
      <header style={S.centeredHeader}>
        <h1 style={S.nameLarge}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Professional Title"}</p>
        <p style={S.meta}>
          {parts([personal?.email, personal?.phone, personal?.location, personal?.website])}
        </p>
      </header>
      {summary.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Profile</h2>
          <p style={S.paragraph}>{summary}</p>
        </section>
      )}
      <ExperienceSection experience={experience} title="Professional Experience" />
      <EducationSection education={education} />
      <div style={S.evenGrid}>
        <div>
          <SkillsSection skills={skills} />
          <LanguagesSection languages={languages} />
        </div>
        <div>
          <ProjectsSection projects={projects} />
          <CertificationsSection certifications={certifications} />
        </div>
      </div>
    </article>
  );
};

export const AuroraTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.sidebarRoot}>
      <aside style={S.sidebar}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Professional Title"}</p>
        <div style={S.accentRule} />
        <p style={S.darkParagraph}>{personal?.email ?? ""}</p>
        <p style={S.darkParagraph}>{personal?.phone ?? ""}</p>
        <p style={S.darkParagraph}>{personal?.location ?? ""}</p>
        <p style={S.darkParagraph}>{personal?.website ?? ""}</p>
        {skills.length > 0 && (
          <section style={S.darkCard}>
            <h2 style={S.darkSectionTitle}>Core Skills</h2>
            {skills.map((sk) => (
              <p key={sk.id} style={S.darkParagraph}>
                {sk.name} {skillLevel(sk)}%
              </p>
            ))}
          </section>
        )}
        <LanguagesSection languages={languages} />
      </aside>
      <main style={S.sidebarMain}>
        {summary.length > 0 && (
          <section style={S.card}>
            <h2 style={S.sectionTitle}>Summary</h2>
            <p style={S.paragraph}>{summary}</p>
          </section>
        )}
        <ExperienceSection experience={experience} title="Experience" />
        <ProjectsSection projects={projects} />
        <EducationSection education={education} />
        <CertificationsSection certifications={certifications} />
      </main>
    </article>
  );
};

export const QuantumTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.root}>
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Technical Professional"}</p>
        <p style={S.meta}>
          {parts([personal?.email, personal?.phone, personal?.location, personal?.website])}
        </p>
      </header>
      <div style={S.evenGrid}>
        <div>
          {summary.length > 0 && (
            <section style={S.card}>
              <h2 style={S.sectionTitle}>Technical Summary</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}
          <ExperienceSection experience={experience} title="Engineering Experience" />
          <ProjectsSection projects={projects} title="Technical Projects" />
        </div>
        <div>
          <SkillsSection skills={skills} bars />
          <EducationSection education={education} />
          <CertificationsSection certifications={certifications} />
          <LanguagesSection languages={languages} />
        </div>
      </div>
    </article>
  );
};

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.rootWarm}>
      <header style={S.centeredHeader}>
        <h1 style={S.nameLarge}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Executive Leader"}</p>
        <p style={S.meta}>
          {parts([personal?.email, personal?.phone, personal?.location, personal?.website])}
        </p>
      </header>
      {summary.length > 0 && (
        <section style={S.section}>
          <h2 style={S.sectionTitle}>Executive Summary</h2>
          <p style={S.paragraph}>{summary}</p>
        </section>
      )}
      <ExperienceSection experience={experience} title="Leadership Experience" />
      <div style={S.evenGrid}>
        <div>
          <SkillsSection skills={skills} />
          <ProjectsSection projects={projects} title="Selected Initiatives" />
        </div>
        <div>
          <EducationSection education={education} />
          <CertificationsSection certifications={certifications} />
          <LanguagesSection languages={languages} />
        </div>
      </div>
    </article>
  );
};

export const ScholarTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    summary = "",
  } = data;

  return (
    <article style={S.root}>
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.title}>{personal?.jobTitle ?? "Academic Profile"}</p>
        <p style={S.meta}>
          {parts([personal?.email, personal?.phone, personal?.location, personal?.website])}
        </p>
      </header>
      {summary.length > 0 && (
        <section style={S.card}>
          <h2 style={S.sectionTitle}>Research Summary</h2>
          <p style={S.paragraph}>{summary}</p>
        </section>
      )}
      <EducationSection education={education} />
      <ProjectsSection projects={projects} title="Research & Publications" />
      <ExperienceSection experience={experience} title="Academic Experience" />
      <div style={S.evenGrid}>
        <SkillsSection skills={skills} />
        <div>
          <CertificationsSection certifications={certifications} />
          <LanguagesSection languages={languages} />
        </div>
      </div>
    </article>
  );
};

export default MinimalTemplate;
