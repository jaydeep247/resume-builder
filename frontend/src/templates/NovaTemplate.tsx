import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

/* ─── Design tokens ────────────────────────────────────────────────── */

const PURPLE  = "#a78bfa";   // neon purple accent
const INDIGO  = "#6366f1";   // date color
const RULE    = "#1e1b4b";   // subtle dark rule
const TEXT    = "#e2e8f0";   // body text
const MUTED   = "#94a3b8";   // secondary text
const DIM     = "#cbd5e1";   // description text

const S: Record<string, React.CSSProperties> = {
  /* Root — dark page */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#0f0f1a",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: TEXT,
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    padding: "40px 48px 28px",
    boxSizing: "border-box",
  },
  name: {
    margin: "0px",
    fontSize: "30px",
    lineHeight: "36px",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "-0.5px",
  },
  jobTitle: {
    margin: "6px 0px 14px",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
    color: PURPLE,
  },
  contact: {
    margin: "0px 0px 20px",
    fontSize: "12px",
    lineHeight: "17px",
    color: MUTED,
    fontWeight: 400,
  },
  hairline: {
    border: "none",
    borderTop: `1px solid ${RULE}`,
    margin: "0px",
  },

  /* ── Body — single column ────────────────────────────────────── */
  body: {
    padding: "24px 48px",
    boxSizing: "border-box",
  },
  section: {
    marginBottom: "24px",
  },

  /* Section title — flex with leading label + trailing rule */
  sectionTitleWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px",
  },
  sectionTitleSpan: {
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1.2px",
    textTransform: "uppercase" as const,
    color: PURPLE,
    whiteSpace: "nowrap" as const,
    lineHeight: "14px",
    flexShrink: 0,
  },
  sectionTitleLine: {
    flex: 1,
    borderTop: `1px solid ${RULE}`,
  },

  /* ── Paragraph / summary ─────────────────────────────────────── */
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "1.65",
    color: DIM,
  },

  /* ── Experience items ─────────────────────────────────────────── */
  item: {
    marginBottom: "16px",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: "12px",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 700,
    color: TEXT,
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 400,
    color: MUTED,
  },
  itemDate: {
    margin: "0px",
    fontSize: "11px",
    lineHeight: "16px",
    color: INDIGO,
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
    fontWeight: 500,
  },
  description: {
    margin: "6px 0px 0px",
    fontSize: "12px",
    lineHeight: "1.65",
    color: DIM,
  },

  /* ── Skill pills — glowing purple ───────────────────────────── */
  pillWrap: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "6px",
  },
  pill: {
    background: "rgba(167,139,250,0.1)",
    color: PURPLE,
    border: "1px solid rgba(167,139,250,0.3)",
    borderRadius: "4px",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 500,
    padding: "3px 9px",
  },

  /* ── Two-col grid (Education + Certs/Languages) ──────────────── */
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
  },

  /* Education items */
  eduItem: {
    marginBottom: "14px",
  },
  eduDegree: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: TEXT,
  },
  eduSchool: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: MUTED,
    fontWeight: 400,
  },
  eduDate: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: INDIGO,
    fontWeight: 500,
  },
  eduDesc: {
    margin: "4px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: DIM,
  },

  /* Compact items (Certs, Languages) */
  compactItem: {
    marginBottom: "10px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: TEXT,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: MUTED,
  },
  langRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
    fontSize: "12px",
    lineHeight: "16px",
    color: TEXT,
  },
  langLevel: {
    fontSize: "11px",
    color: MUTED,
  },
};

/* ─── Section title component ──────────────────────────────────────── */

const SectionHeading: React.FC<{ label: string }> = ({ label }) => (
  <div style={S.sectionTitleWrap}>
    <span style={S.sectionTitleSpan}>{label}</span>
    <div style={S.sectionTitleLine} />
  </div>
);

/* ─── Component ───────────────────────────────────────────────────── */

const NovaTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    .join("  ·  ");

  return (
    <article style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        {contactStr && <p style={S.contact}>{contactStr}</p>}
        <hr style={S.hairline} />
      </header>

      {/* ── Body ───────────────────────────────────────────────── */}
      <main style={S.body}>
        {/* Summary */}
        {summary.length > 0 && (
          <section style={S.section}>
            <SectionHeading label="Profile" />
            <p style={S.paragraph}>{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section style={S.section}>
            <SectionHeading label="Experience" />
            {experience.map((item) => (
              <div key={item.id} style={S.item}>
                <div style={S.itemHeader}>
                  <div>
                    <p style={S.itemTitle}>{item.title || "Role Title"}</p>
                    <p style={S.itemCompany}>
                      {parts([item.company, item.location]) || "Company"}
                    </p>
                  </div>
                  <p style={S.itemDate}>{range(item.startDate, item.endDate)}</p>
                </div>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section style={S.section}>
            <SectionHeading label="Projects" />
            {projects.map((item) => (
              <div key={item.id} style={S.item}>
                <div style={S.itemHeader}>
                  <p style={S.itemTitle}>{item.name || "Project"}</p>
                  {item.url && <p style={S.itemDate}>{item.url}</p>}
                </div>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={S.section}>
            <SectionHeading label="Skills" />
            <div style={S.pillWrap}>
              {skills.map((sk) => (
                <span key={sk.id} style={S.pill}>{sk.name}</span>
              ))}
            </div>
          </section>
        )}

        {/* Education + (Certs / Languages) — 2-col */}
        {(education.length > 0 || certifications.length > 0 || languages.length > 0) && (
          <div style={S.twoCol}>
            {/* Education */}
            {education.length > 0 && (
              <section style={S.section}>
                <SectionHeading label="Education" />
                {education.map((item) => (
                  <div key={item.id} style={S.eduItem}>
                    <p style={S.eduDegree}>
                      {parts([item.degree, item.fieldOfStudy]) || "Degree"}
                    </p>
                    <p style={S.eduSchool}>{item.school || "School"}</p>
                    <p style={S.eduDate}>{range(item.startDate, item.endDate)}</p>
                    {item.description && (
                      <p style={S.eduDesc}>{item.description}</p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* Certifications + Languages */}
            <div>
              {certifications.length > 0 && (
                <section style={S.section}>
                  <SectionHeading label="Certifications" />
                  {certifications.map((item) => (
                    <div key={item.id} style={S.compactItem}>
                      <p style={S.compactTitle}>{item.name || "Certification"}</p>
                      <p style={S.compactSub}>{parts([item.issuer, item.date])}</p>
                    </div>
                  ))}
                </section>
              )}

              {languages.length > 0 && (
                <section style={S.section}>
                  <SectionHeading label="Languages" />
                  {languages.map((item) => (
                    <div key={item.id} style={S.langRow}>
                      <span>{item.name}</span>
                      <span style={S.langLevel}>{item.proficiency}</span>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </div>
        )}
      </main>
    </article>
  );
};

export default NovaTemplate;
