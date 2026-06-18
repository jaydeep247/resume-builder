import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

/* ─── Design tokens ────────────────────────────────────────────────── */

const INK   = "#1e293b";
const BLUE  = "#1e40af";
const MUTED = "#64748b";
const RULE  = "#e2e8f0";

const S: Record<string, React.CSSProperties> = {
  /* Outer page — slate background */
  page: {
    width: "794px",
    minHeight: "1123px",
    background: "#f1f5f9",
    boxSizing: "border-box",
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "0px",
    overflow: "hidden",
  },

  /* Inner card */
  card: {
    background: "#ffffff",
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    boxShadow: "0 4px 24px rgba(0,0,0,.08)",
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    padding: "36px 48px 28px",
    background: "#ffffff",
    borderBottom: `1px solid ${RULE}`,
    boxSizing: "border-box",
  },
  name: {
    margin: "0px",
    fontSize: "26px",
    lineHeight: "32px",
    fontWeight: 700,
    color: INK,
  },
  jobTitle: {
    margin: "5px 0px 0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 600,
    color: BLUE,
  },
  contact: {
    margin: "10px 0px 0px",
    fontSize: "11px",
    lineHeight: "16px",
    color: MUTED,
    fontWeight: 400,
  },

  /* ── Body ────────────────────────────────────────────────────── */
  body: {
    padding: "24px 48px",
    boxSizing: "border-box",
  },
  section: {
    marginBottom: "22px",
  },

  /* Section title — left blue rule */
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingLeft: "10px",
    borderLeft: `3px solid ${BLUE}`,
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase" as const,
    color: INK,
  },

  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "20px",
    color: "#374151",
  },

  /* ── Experience items ─────────────────────────────────────────── */
  item: {
    marginBottom: "16px",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "2px",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 700,
    color: INK,
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontStyle: "italic",
    color: MUTED,
    fontWeight: 400,
  },

  /* Date badge */
  dateBadge: {
    background: "#eff6ff",
    color: BLUE,
    border: "1px solid #bfdbfe",
    borderRadius: "3px",
    fontSize: "10px",
    lineHeight: "14px",
    padding: "2px 7px",
    fontWeight: 500,
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  },

  description: {
    margin: "6px 0px 0px",
    fontSize: "12px",
    lineHeight: "20px",
    color: "#374151",
  },

  /* ── Skill pills ─────────────────────────────────────────────── */
  pillWrap: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "6px",
  },
  pill: {
    background: "#f8fafc",
    border: `1px solid ${RULE}`,
    color: "#475569",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 500,
    padding: "4px 10px",
    borderRadius: "4px",
  },

  /* ── Compact items (Education, Certs) ─────────────────────────── */
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "28px",
  },
  compactItem: {
    marginBottom: "12px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: INK,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    fontStyle: "italic",
    color: MUTED,
    fontWeight: 400,
  },
  compactDate: {
    margin: "3px 0px 0px",
    display: "inline-block",
  },
  compactDesc: {
    margin: "4px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: "#374151",
  },

  /* Languages */
  langRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "5px",
    fontSize: "12px",
    lineHeight: "16px",
    color: INK,
  },
  langLevel: {
    fontSize: "11px",
    color: MUTED,
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const SlateTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const contactStr = [
    personal?.email,
    personal?.phone,
    personal?.location,
    personal?.website,
  ]
    .filter(Boolean)
    .join("  |  ");

  return (
    /* Page wrapper — slate bg */
    <div style={S.page}>
      {/* Inner card */}
      <div style={S.card}>
        {/* ── Header ───────────────────────────────────────────── */}
        <header style={S.header}>
          <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
          <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
          {contactStr && <p style={S.contact}>{contactStr}</p>}
        </header>

        {/* ── Body ─────────────────────────────────────────────── */}
        <main style={S.body}>
          {/* Summary */}
          {summary.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Profile</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Experience</h2>
              {experience.map((item) => (
                <div key={item.id} style={S.item}>
                  <div style={S.itemHeader}>
                    <div>
                      <p style={S.itemTitle}>{item.title || "Role Title"}</p>
                      <p style={S.itemCompany}>
                        {parts([item.company, item.location]) || "Company"}
                      </p>
                    </div>
                    {(item.startDate || item.endDate) && (
                      <span style={S.dateBadge}>
                        {range(item.startDate, item.endDate)}
                      </span>
                    )}
                  </div>
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Projects</h2>
              {projects.map((item) => (
                <div key={item.id} style={S.item}>
                  <div style={S.itemHeader}>
                    <p style={S.itemTitle}>{item.name || "Project"}</p>
                    {item.url && <span style={S.dateBadge}>{item.url}</span>}
                  </div>
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Skills</h2>
              <div style={S.pillWrap}>
                {skills.map((sk) => (
                  <span key={sk.id} style={S.pill}>{sk.name}</span>
                ))}
              </div>
            </section>
          )}

          {/* Education + Languages — 2-col */}
          {(education.length > 0 || languages.length > 0) && (
            <div style={S.twoCol}>
              {education.length > 0 && (
                <section style={S.section}>
                  <h2 style={S.sectionTitle}>Education</h2>
                  {education.map((item) => (
                    <div key={item.id} style={S.compactItem}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                        <p style={S.compactTitle}>{item.school || "School"}</p>
                        {(item.startDate || item.endDate) && (
                          <span style={{ ...S.dateBadge, ...S.compactDate }}>
                            {range(item.startDate, item.endDate)}
                          </span>
                        )}
                      </div>
                      <p style={S.compactSub}>
                        {parts([item.degree, item.fieldOfStudy]) || "Degree"}
                      </p>
                      {item.description && (
                        <p style={S.compactDesc}>{item.description}</p>
                      )}
                    </div>
                  ))}
                </section>
              )}

              <div>
                {languages.length > 0 && (
                  <section style={S.section}>
                    <h2 style={S.sectionTitle}>Languages</h2>
                    {languages.map((item) => (
                      <div key={item.id} style={S.langRow}>
                        <span>{item.name}</span>
                        <span style={S.langLevel}>{item.proficiency}</span>
                      </div>
                    ))}
                  </section>
                )}

                {certifications.length > 0 && (
                  <section style={S.section}>
                    <h2 style={S.sectionTitle}>Certifications</h2>
                    {certifications.map((item) => (
                      <div key={item.id} style={S.compactItem}>
                        <p style={S.compactTitle}>{item.name || "Certification"}</p>
                        <p style={S.compactSub}>{parts([item.issuer, item.date])}</p>
                      </div>
                    ))}
                  </section>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SlateTemplate;
