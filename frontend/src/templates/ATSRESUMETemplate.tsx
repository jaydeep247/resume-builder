import type React from "react";
import type { PersonalInfo, TemplateProps } from "../types/resume";

const ACCENT = "#0f172a";
const MUTED = "#475569";
const SOFT = "#e2e8f0";
const PAGE_WIDTH = "794px";
const PAGE_MIN_HEIGHT = "1123px";

const S: Record<string, React.CSSProperties> = {
  root: {
    width: PAGE_WIDTH,
    minHeight: PAGE_MIN_HEIGHT,
    boxSizing: "border-box",
    background: "#ffffff",
    color: ACCENT,
    padding: "36px",
    fontFamily: "Arial, Helvetica, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  header: {
    marginBottom: "28px",
    paddingBottom: "18px",
    borderBottom: `2px solid ${ACCENT}`,
  },
  name: {
    margin: 0,
    fontSize: "32px",
    lineHeight: 1.05,
    fontWeight: 800,
    letterSpacing: "-0.5px",
  },
  role: {
    margin: "8px 0 0",
    fontSize: "15px",
    lineHeight: 1.4,
    fontWeight: 700,
    color: ACCENT,
  },
  contact: {
    marginTop: "10px",
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    fontSize: "11px",
    color: MUTED,
  },
  contactItem: {
    paddingRight: "10px",
    borderRight: `1px solid ${SOFT}`,
  },
  contactItemLast: {
    paddingRight: 0,
    borderRight: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1.35fr 0.85fr",
    gap: "24px",
    alignItems: "start",
  },
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  section: {
    border: `1px solid ${SOFT}`,
    borderRadius: "14px",
    padding: "16px",
    breakInside: "avoid",
  },
  sectionTitle: {
    margin: "0 0 12px",
    fontSize: "11px",
    lineHeight: 1.2,
    fontWeight: 800,
    letterSpacing: "1.8px",
    textTransform: "uppercase",
    color: MUTED,
  },
  summary: {
    margin: 0,
    fontSize: "12px",
    lineHeight: 1.8,
    color: "#1e293b",
  },
  entry: {
    paddingBottom: "12px",
    marginBottom: "12px",
    borderBottom: `1px solid ${SOFT}`,
  },
  entryLast: {
    paddingBottom: 0,
    marginBottom: 0,
    borderBottom: "none",
  },
  entryTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "baseline",
  },
  entryTitle: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.4,
    fontWeight: 700,
    color: ACCENT,
  },
  entryMeta: {
    margin: "2px 0 0",
    fontSize: "11px",
    lineHeight: 1.4,
    color: MUTED,
  },
  entryRange: {
    margin: 0,
    fontSize: "11px",
    lineHeight: 1.4,
    color: MUTED,
    whiteSpace: "nowrap",
  },
  entryBody: {
    margin: "8px 0 0",
    fontSize: "11.5px",
    lineHeight: 1.7,
    color: "#334155",
  },
  skillsWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  skill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 10px",
    borderRadius: "999px",
    background: "#f8fafc",
    border: `1px solid ${SOFT}`,
    fontSize: "11px",
    lineHeight: 1,
    fontWeight: 700,
    color: ACCENT,
  },
  skillBar: {
    width: "58px",
    height: "6px",
    borderRadius: "999px",
    background: "#e2e8f0",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "100%",
    borderRadius: "999px",
    background: ACCENT,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  projectTitle: {
    margin: 0,
    fontSize: "12.5px",
    lineHeight: 1.4,
    fontWeight: 700,
    color: ACCENT,
  },
  projectMeta: {
    margin: "2px 0 0",
    fontSize: "11px",
    lineHeight: 1.4,
    color: MUTED,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px 10px",
    borderRadius: "999px",
    background: "#f8fafc",
    border: `1px solid ${SOFT}`,
    fontSize: "11px",
    lineHeight: 1,
    fontWeight: 700,
    color: ACCENT,
  },
  footer: {
    position: "absolute",
    left: "36px",
    right: "36px",
    bottom: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    fontSize: "10px",
    lineHeight: 1.4,
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    color: "#94a3b8",
  },
  footerRule: {
    flex: 1,
    height: "1px",
    background: SOFT,
  },
};

function clampLevel(level?: number) {
  return Math.min(100, Math.max(0, level ?? 80));
}

function formatRange(startDate: string, endDate: string) {
  if (startDate && endDate) {
    return `${startDate} - ${endDate}`;
  }

  if (startDate) {
    return startDate;
  }

  return endDate;
}

function joinParts(parts: Array<string | undefined | null>) {
  return parts.filter((part): part is string => Boolean(part && part.trim())).join(" • ");
}

function formatContact(personal: PersonalInfo) {
  return joinParts([personal?.email, personal?.phone, personal?.location, personal?.website]);
}

const ATSRESUMETemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personal = {} as PersonalInfo,
    summary = "",
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
  } = data;

  const visibleExperience = experience.filter((item) => item.id);
  const visibleEducation = education.filter((item) => item.id);
  const visibleSkills = skills.filter((item) => item.id);
  const visibleProjects = projects.filter((item) => item.id);
  const visibleCertifications = certifications.filter((item) => item.id);
  const visibleLanguages = languages.filter((item) => item.id);

  return (
    <article style={S.root}>
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.role}>{personal?.jobTitle ?? "Job Title"}</p>
        <div style={S.contact}>
          {personal?.email && <span style={S.contactItem}>{personal.email}</span>}
          {personal?.phone && <span style={S.contactItem}>{personal.phone}</span>}
          {personal?.location && <span style={S.contactItem}>{personal.location}</span>}
          {personal?.website && <span style={S.contactItemLast}>{personal.website}</span>}
          {!formatContact(personal) && <span style={S.contactItemLast}>email • phone • location • website</span>}
        </div>
      </header>

      <div style={S.grid}>
        <div style={S.stack}>
          {summary && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Summary</h2>
              <p style={S.summary}>{summary}</p>
            </section>
          )}

          {visibleExperience.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Experience</h2>
              <div style={S.list}>
                {visibleExperience.map((item, index) => (
                  <div
                    key={item.id}
                    style={index === visibleExperience.length - 1 ? S.entryLast : S.entry}
                  >
                    <div style={S.entryTop}>
                      <div>
                        <p style={S.entryTitle}>{item.title ?? "Role"}</p>
                        <p style={S.entryMeta}>
                          {joinParts([item.company, item.location])}
                        </p>
                      </div>
                      <p style={S.entryRange}>{formatRange(item.startDate, item.endDate)}</p>
                    </div>
                    {item.description && <p style={S.entryBody}>{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibleProjects.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Projects</h2>
              <div style={S.list}>
                {visibleProjects.map((item, index) => (
                  <div
                    key={item.id}
                    style={index === visibleProjects.length - 1 ? S.entryLast : S.entry}
                  >
                    <p style={S.projectTitle}>{item.name ?? "Project"}</p>
                    {item.url && <p style={S.projectMeta}>{item.url}</p>}
                    {item.description && <p style={S.entryBody}>{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibleEducation.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Education</h2>
              <div style={S.list}>
                {visibleEducation.map((item, index) => (
                  <div
                    key={item.id}
                    style={index === visibleEducation.length - 1 ? S.entryLast : S.entry}
                  >
                    <div style={S.entryTop}>
                      <div>
                        <p style={S.entryTitle}>{item.school ?? "School"}</p>
                        <p style={S.entryMeta}>{joinParts([item.degree, item.fieldOfStudy])}</p>
                      </div>
                      <p style={S.entryRange}>{formatRange(item.startDate, item.endDate)}</p>
                    </div>
                    {item.description && <p style={S.entryBody}>{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div style={S.stack}>
          {visibleSkills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Skills</h2>
              <div style={S.skillsWrap}>
                {visibleSkills.map((sk) => {
                  const level = clampLevel(sk.level);

                  return (
                    <div key={sk.id} style={S.skill}>
                      <span>{sk.name ?? "Skill"}</span>
                      <span style={S.skillBar} aria-hidden="true">
                        <span style={{ ...S.skillBarFill, width: `${level}%` }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {visibleCertifications.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Certifications</h2>
              <div style={S.list}>
                {visibleCertifications.map((item, index) => (
                  <div
                    key={item.id}
                    style={index === visibleCertifications.length - 1 ? S.entryLast : S.entry}
                  >
                    <p style={S.projectTitle}>{item.name ?? "Certification"}</p>
                    <p style={S.projectMeta}>{joinParts([item.issuer, item.date])}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibleLanguages.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Languages</h2>
              <div style={S.list}>
                {visibleLanguages.map((item, index) => (
                  <div
                    key={item.id}
                    style={index === visibleLanguages.length - 1 ? S.entryLast : S.entry}
                  >
                    <p style={S.projectTitle}>{item.name ?? "Language"}</p>
                    <p style={S.projectMeta}>{item.proficiency ?? "Proficiency"}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section style={S.section}>
            <h2 style={S.sectionTitle}>Profile</h2>
            <div style={S.skillsWrap}>
              <span style={S.badge}>Classic</span>
              <span style={S.badge}>Tech</span>
              <span style={S.badge}>ATS friendly</span>
            </div>
          </section>
        </div>
      </div>

      <footer style={S.footer}>
        <span>Lumina template</span>
        <span style={S.footerRule} />
        <span>Classic / Tech</span>
      </footer>
    </article>
  );
};

export default ATSRESUMETemplate;
