import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

const skillLevel = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

/* ─── Styles ──────────────────────────────────────────────────────── */

const S: Record<string, React.CSSProperties> = {
  /* Root — A4 */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#111827",
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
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
    fontWeight: 800,
    color: "#ffffff",
    letterSpacing: "0px",
  },
  jobTitle: {
    margin: "5px 0px 0px",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
    color: "rgba(255,255,255,0.85)",
  },
  headerRight: {
    textAlign: "right",
    flexShrink: 0,
  },
  contactLine: {
    margin: "0px 0px 4px",
    fontSize: "12px",
    lineHeight: "16px",
    color: "rgba(255,255,255,0.8)",
    fontWeight: 400,
  },

  /* ── Body grid ───────────────────────────────────────────────── */
  body: {
    display: "flex",
    padding: "28px 48px",
    gap: "32px",
    boxSizing: "border-box",
    alignItems: "flex-start",
  },
  leftCol: {
    width: "55%",
    flexShrink: 0,
    borderRight: "1px solid #e5e7eb",
    paddingRight: "32px",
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
    borderBottom: "1.5px solid #667eea",
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: "#667eea",
  },
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* ── Experience items ─────────────────────────────────────────── */
  item: {
    marginBottom: "15px",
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
    fontWeight: 800,
    color: "#111827",
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 400,
    fontStyle: "italic",
    color: "#4b5563",
  },
  date: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "16px",
    color: "#6b7280",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  },
  description: {
    margin: "5px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* ── Skill bars ───────────────────────────────────────────────── */
  skillRow: {
    marginBottom: "8px",
  },
  skillLabel: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "4px",
    fontSize: "11px",
    lineHeight: "14px",
    color: "#374151",
    fontWeight: 600,
  },
  skillBarBg: {
    height: "5px",
    background: "#e5e7eb",
    borderRadius: "3px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "5px",
    background: "linear-gradient(90deg,#667eea,#764ba2)",
    borderRadius: "3px",
  },

  /* ── Right-col compact items ─────────────────────────────────── */
  compactItem: {
    marginBottom: "11px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 800,
    color: "#111827",
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    fontWeight: 400,
    color: "#4b5563",
  },
  langRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "5px",
    fontSize: "12px",
    lineHeight: "16px",
    color: "#374151",
  },
  langLevel: {
    fontSize: "11px",
    color: "#6b7280",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
          {personal?.email && <p style={S.contactLine}>{personal.email}</p>}
          {personal?.phone && <p style={S.contactLine}>{personal.phone}</p>}
          {personal?.location && <p style={S.contactLine}>{personal.location}</p>}
          {personal?.website && <p style={S.contactLine}>{personal.website}</p>}
        </div>
      </header>

      {/* ── Body ───────────────────────────────────────────────── */}
      <div style={S.body}>
        {/* Left col: Summary + Experience + Projects */}
        <div style={S.leftCol}>
          {summary.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Summary</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}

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
                    <p style={S.date}>{range(item.startDate, item.endDate)}</p>
                  </div>
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Projects</h2>
              {projects.map((item) => (
                <div key={item.id} style={S.item}>
                  <p style={S.itemTitle}>{item.name || "Project"}</p>
                  {item.url && (
                    <p style={{ ...S.itemCompany, fontStyle: "normal" }}>{item.url}</p>
                  )}
                  <p style={S.description}>{item.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right col: Skills + Education + Certs + Languages */}
        <div style={S.rightCol}>
          {skills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Skills</h2>
              {skills.map((sk) => {
                const level = skillLevel(sk.level);
                return (
                  <div key={sk.id} style={S.skillRow}>
                    <div style={S.skillLabel}>
                      <span>{sk.name}</span>
                    </div>
                    <div style={S.skillBarBg}>
                      <div style={{ ...S.skillBarFill, width: `${level}%` }} />
                    </div>
                  </div>
                );
              })}
            </section>
          )}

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
                    <p style={{ ...S.description, fontSize: "11px", lineHeight: "17px" }}>
                      {item.description}
                    </p>
                  )}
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

export default ModernTemplate;
