import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

/* ─── Design tokens ────────────────────────────────────────────────── */

const SLATE  = "#1a202c";
const BLUE   = "#63b3ed";
const BODY   = "#4a5568";

const S: Record<string, React.CSSProperties> = {
  /* Root — A4 */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: SLATE,
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    background: SLATE,
    padding: "36px 48px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "24px",
    boxSizing: "border-box",
  },
  headerLeft: {
    flex: 1,
  },
  name: {
    margin: "0px",
    fontSize: "28px",
    lineHeight: "34px",
    fontWeight: 700,
    color: "#ffffff",
  },
  jobTitle: {
    margin: "6px 0px 0px",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 500,
    color: BLUE,
  },
  headerRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    flexShrink: 0,
  },
  contactLine: {
    margin: "0px 0px 4px",
    fontSize: "12px",
    lineHeight: "16px",
    color: "#a0aec0",
    fontWeight: 400,
  },

  /* ── Accent bar ──────────────────────────────────────────────── */
  accentBar: {
    height: "4px",
    background: BLUE,
    width: "100%",
  },

  /* ── Body grid ───────────────────────────────────────────────── */
  body: {
    display: "flex",
    padding: "28px 48px",
    gap: "40px",
    boxSizing: "border-box",
    alignItems: "flex-start",
  },
  leftCol: {
    width: "57%",
    flexShrink: 0,
    boxSizing: "border-box",
  },
  rightCol: {
    flex: 1,
    minWidth: 0,
  },

  /* ── Sections ────────────────────────────────────────────────── */
  section: {
    marginBottom: "22px",
  },
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "5px",
    borderBottom: `2px solid ${BLUE}`,
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: SLATE,
  },
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "20px",
    color: BODY,
  },

  /* ── Career history items ─────────────────────────────────────── */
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
    color: SLATE,
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 400,
    fontStyle: "italic",
    color: BODY,
  },
  date: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "16px",
    color: "#a0aec0",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  },
  description: {
    margin: "5px 0px 0px",
    fontSize: "12px",
    lineHeight: "20px",
    color: BODY,
  },

  /* ── Right-col: Education ────────────────────────────────────── */
  compactItem: {
    marginBottom: "12px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: SLATE,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    fontStyle: "italic",
    color: BODY,
    fontWeight: 400,
  },
  compactDate: {
    margin: "2px 0px 0px",
    fontSize: "10px",
    lineHeight: "14px",
    color: "#a0aec0",
  },
  compactDesc: {
    margin: "4px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: BODY,
  },

  /* ── Skill pills ─────────────────────────────────────────────── */
  pillWrap: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "6px",
  },
  pill: {
    background: "#ebf8ff",
    color: "#2b6cb0",
    border: `1px solid ${BLUE}`,
    borderRadius: "3px",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 500,
    padding: "3px 9px",
  },

  /* ── Languages ───────────────────────────────────────────────── */
  langRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "5px",
    fontSize: "12px",
    lineHeight: "16px",
    color: SLATE,
  },
  langLevel: {
    fontSize: "11px",
    color: "#a0aec0",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const ExecutiveTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  return (
    <article style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        <div style={S.headerLeft}>
          <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
          <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        </div>
        <div style={S.headerRight}>
          {personal?.email    && <p style={S.contactLine}>{personal.email}</p>}
          {personal?.phone    && <p style={S.contactLine}>{personal.phone}</p>}
          {personal?.location && <p style={S.contactLine}>{personal.location}</p>}
          {personal?.website  && <p style={S.contactLine}>{personal.website}</p>}
        </div>
      </header>

      {/* ── Accent bar ─────────────────────────────────────────── */}
      <div style={S.accentBar} />

      {/* ── Body ───────────────────────────────────────────────── */}
      <div style={S.body}>
        {/* Left col: Executive Summary + Career History + Projects */}
        <div style={S.leftCol}>
          {summary.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Executive Summary</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Career History</h2>
              {experience.map((item) => (
                <div key={item.id} style={S.item}>
                  <div style={S.itemHeader}>
                    <div>
                      <p style={S.itemTitle}>{item.title || "Role Title"}</p>
                      <p style={S.itemCompany}>
                        {parts([item.company, item.location]) || "Company"}
                      </p>
                    </div>
                    <p style={S.date}>{range(item.startDate, item.endDate)}</p>
                  </div>
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Key Initiatives</h2>
              {projects.map((item) => (
                <div key={item.id} style={S.item}>
                  <div style={S.itemHeader}>
                    <p style={S.itemTitle}>{item.name || "Project"}</p>
                    {item.url && <p style={S.date}>{item.url}</p>}
                  </div>
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right col: Education + Core Competencies + Certs + Languages */}
        <div style={S.rightCol}>
          {education.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Education</h2>
              {education.map((item) => (
                <div key={item.id} style={S.compactItem}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                    <p style={S.compactTitle}>{item.school || "School"}</p>
                    <p style={S.date}>{range(item.startDate, item.endDate)}</p>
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

          {skills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Core Competencies</h2>
              <div style={S.pillWrap}>
                {skills.map((sk) => (
                  <span key={sk.id} style={S.pill}>{sk.name}</span>
                ))}
              </div>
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
        </div>
      </div>
    </article>
  );
};

export default ExecutiveTemplate;
