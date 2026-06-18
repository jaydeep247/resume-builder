import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

const skillLevel = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

const initials = (name?: string) =>
  (name ?? "YN")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ─── Design tokens ────────────────────────────────────────────────── */

const GRAD_H  = "linear-gradient(90deg,#7c3aed 0%,#2563eb 100%)";
const GRAD_D  = "linear-gradient(135deg,#7c3aed,#2563eb)";

const S: Record<string, React.CSSProperties> = {
  /* Root — A4, flex-col so footer can sit at bottom */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#111827",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },

  /* ── Top gradient band ───────────────────────────────────────── */
  topBand: {
    height: "8px",
    background: GRAD_H,
    flexShrink: 0,
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    padding: "28px 48px 20px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    boxSizing: "border-box",
    flexShrink: 0,
  },
  monogram: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: GRAD_D,
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "-20px",   /* overlaps the top band */
    flexShrink: 0,
    letterSpacing: "1px",
    lineHeight: 1,
  },
  headerMid: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    margin: "0px",
    fontSize: "24px",
    lineHeight: "30px",
    fontWeight: 700,
    color: "#111111",
    letterSpacing: "-0.2px",
  },
  jobTitle: {
    margin: "4px 0px 0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 500,
    color: "#7c3aed",
  },
  headerRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "3px",
    flexShrink: 0,
  },
  contactLine: {
    margin: "0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "#6b7280",
    fontWeight: 400,
  },

  /* ── Divider ─────────────────────────────────────────────────── */
  divider: {
    border: "none",
    borderTop: "0.5px solid #e5e7eb",
    margin: "0px 48px",
    flexShrink: 0,
  },

  /* ── Body — 2 cols ───────────────────────────────────────────── */
  body: {
    display: "flex",
    padding: "20px 48px",
    gap: "32px",
    boxSizing: "border-box",
    alignItems: "flex-start",
    flex: 1,
  },
  leftCol: {
    width: "55%",
    flexShrink: 0,
    boxSizing: "border-box",
  },
  rightCol: {
    flex: 1,
    minWidth: 0,
  },

  /* ── Sections ────────────────────────────────────────────────── */
  section: {
    marginBottom: "20px",
  },
  /* Gradient text trick — requires WebkitBackgroundClip + WebkitTextFillColor */
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "5px",
    borderBottom: "1.5px solid rgba(124,58,237,0.4)",
    fontSize: "10px",
    lineHeight: "13px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase" as const,
    background: GRAD_H,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    /* Fallback for environments that don't support it */
    color: "#7c3aed",
    display: "inline-block",
  } as React.CSSProperties,
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* ── Experience / item rows ──────────────────────────────────── */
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
    fontWeight: 700,
    color: "#111827",
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontStyle: "italic",
    color: "#4b5563",
    fontWeight: 400,
  },
  date: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "16px",
    color: "#9ca3af",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  },
  description: {
    margin: "5px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* ── Skill bars — gradient fill ──────────────────────────────── */
  skillRow: {
    marginBottom: "8px",
  },
  skillName: {
    margin: "0px 0px 3px",
    fontSize: "11px",
    lineHeight: "14px",
    color: "#374151",
    fontWeight: 500,
  },
  skillBarBg: {
    height: "5px",
    background: "#ede9fe",
    borderRadius: "3px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "5px",
    background: GRAD_H,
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
    fontWeight: 700,
    color: "#111827",
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    fontStyle: "italic",
    color: "#4b5563",
    fontWeight: 400,
  },
  compactDate: {
    margin: "2px 0px 0px",
    fontSize: "10px",
    lineHeight: "14px",
    color: "#9ca3af",
  },
  compactDesc: {
    margin: "4px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: "#374151",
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
    color: "#9ca3af",
  },

  /* ── Footer gradient strip ───────────────────────────────────── */
  footer: {
    height: "6px",
    background: GRAD_H,
    flexShrink: 0,
    marginTop: "auto",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const ZenithTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      {/* ── Top gradient band ───────────────────────────────────── */}
      <div style={S.topBand} />

      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        {/* Monogram circle — overlaps top band via negative marginTop */}
        <div style={S.monogram}>
          {initials(personal?.fullName)}
        </div>

        {/* Name + title */}
        <div style={S.headerMid}>
          <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
          <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        </div>

        {/* Contact block */}
        <div style={S.headerRight}>
          {personal?.email    && <p style={S.contactLine}>{personal.email}</p>}
          {personal?.phone    && <p style={S.contactLine}>{personal.phone}</p>}
          {personal?.location && <p style={S.contactLine}>{personal.location}</p>}
          {personal?.website  && <p style={S.contactLine}>{personal.website}</p>}
        </div>
      </header>

      {/* ── Hairline divider ────────────────────────────────────── */}
      <hr style={S.divider} />

      {/* ── Body — 2 cols ──────────────────────────────────────── */}
      <div style={S.body}>
        {/* Left: Summary + Experience + Projects */}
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

        {/* Right: Skills + Education + Certs + Languages */}
        <div style={S.rightCol}>
          {skills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Core Skills</h2>
              {skills.map((sk) => {
                const level = skillLevel(sk.level);
                return (
                  <div key={sk.id} style={S.skillRow}>
                    <p style={S.skillName}>{sk.name}</p>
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
                    <p style={S.compactDesc}>{item.description}</p>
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

      {/* ── Footer gradient strip ────────────────────────────────── */}
      <div style={S.footer} />
    </article>
  );
};

export default ZenithTemplate;
