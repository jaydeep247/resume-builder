import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

/* ─── Design tokens ────────────────────────────────────────────────── */

const FONT = "'Georgia','Times New Roman',serif";

const S: Record<string, React.CSSProperties> = {
  /* Root — A4 */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    fontFamily: FONT,
    color: "#1a1a1a",
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    padding: "52px 60px 24px",
    boxSizing: "border-box",
  },
  name: {
    margin: "0px",
    fontSize: "30px",
    lineHeight: "36px",
    fontWeight: 400,
    color: "#1a1a1a",
    fontFamily: FONT,
    letterSpacing: "0px",
  },
  jobTitle: {
    margin: "6px 0px 0px",
    fontSize: "14px",
    lineHeight: "20px",
    fontStyle: "italic",
    color: "#555555",
    fontFamily: FONT,
    fontWeight: 400,
  },
  contact: {
    margin: "10px 0px 0px",
    fontSize: "12px",
    lineHeight: "17px",
    color: "#aaaaaa",
    fontFamily: FONT,
    fontWeight: 400,
  },

  /* ── Divider ─────────────────────────────────────────────────── */
  divider: {
    borderTop: "0.5px solid #1a1a1a",
    borderBottom: "none",
    borderLeft: "none",
    borderRight: "none",
    margin: "0px 60px 24px",
  },

  /* ── Body ────────────────────────────────────────────────────── */
  body: {
    padding: "0px 60px 48px",
    boxSizing: "border-box",
  },
  section: {
    marginBottom: "22px",
  },

  /* Section title + hairline */
  sectionTitle: {
    margin: "0px 0px 8px",
    paddingBottom: "6px",
    borderBottom: "0.5px solid #d1d5db",
    fontSize: "10px",
    lineHeight: "13px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: "#1a1a1a",
    fontFamily: FONT,
  },

  /* ── Summary ─────────────────────────────────────────────────── */
  paragraph: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "21px",
    color: "#333333",
    fontFamily: FONT,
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
    lineHeight: "18px",
    fontWeight: 700,
    color: "#1a1a1a",
    fontFamily: FONT,
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontStyle: "italic",
    color: "#555555",
    fontFamily: FONT,
    fontWeight: 400,
  },
  date: {
    margin: "0px",
    fontSize: "11px",
    lineHeight: "18px",
    color: "#aaaaaa",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
    fontFamily: FONT,
  },
  description: {
    margin: "6px 0px 0px",
    fontSize: "13px",
    lineHeight: "21px",
    color: "#444444",
    fontFamily: FONT,
  },

  /* ── Skills — inline text separated by · ─────────────────────── */
  skillsText: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "21px",
    color: "#444444",
    fontFamily: FONT,
  },

  /* ── Bottom 2-col row (Education + Languages) ─────────────────── */
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
  },

  /* Education / compact items */
  compactItem: {
    marginBottom: "12px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 700,
    color: "#1a1a1a",
    fontFamily: FONT,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontStyle: "italic",
    color: "#555555",
    fontFamily: FONT,
    fontWeight: 400,
  },
  compactDate: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "16px",
    color: "#aaaaaa",
    fontFamily: FONT,
  },
  compactDesc: {
    margin: "4px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#555555",
    fontFamily: FONT,
  },

  /* Language row */
  langRow: {
    marginBottom: "6px",
    fontSize: "13px",
    lineHeight: "18px",
    color: "#444444",
    fontFamily: FONT,
  },
  langLevel: {
    color: "#888888",
    fontStyle: "italic",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const MinimalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const contactParts = parts([
    personal?.email,
    personal?.phone,
    personal?.location,
    personal?.website,
  ]);

  return (
    <article style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        {contactParts && <p style={S.contact}>{contactParts}</p>}
      </header>

      {/* ── Full-width hairline divider ─────────────────────────── */}
      <hr style={S.divider} />

      {/* ── Body ───────────────────────────────────────────────── */}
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
                  <p style={S.date}>{range(item.startDate, item.endDate)}</p>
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
                  {item.url && <p style={S.date}>{item.url}</p>}
                </div>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Skills — inline text separated by · */}
        {skills.length > 0 && (
          <section style={S.section}>
            <h2 style={S.sectionTitle}>Skills</h2>
            <p style={S.skillsText}>
              {skills.map((sk) => sk.name).join(" · ")}
            </p>
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section style={S.section}>
            <h2 style={S.sectionTitle}>Certifications</h2>
            {certifications.map((item) => (
              <div key={item.id} style={S.compactItem}>
                <div style={S.itemHeader}>
                  <p style={S.compactTitle}>{item.name || "Certification"}</p>
                  {item.date && <p style={S.date}>{item.date}</p>}
                </div>
                {item.issuer && <p style={S.compactSub}>{item.issuer}</p>}
              </div>
            ))}
          </section>
        )}

        {/* Education + Languages — 2-col row */}
        {(education.length > 0 || languages.length > 0) && (
          <div style={S.twoCol}>
            {/* Education */}
            {education.length > 0 && (
              <section style={S.section}>
                <h2 style={S.sectionTitle}>Education</h2>
                {education.map((item) => (
                  <div key={item.id} style={S.compactItem}>
                    <div style={S.itemHeader}>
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

            {/* Languages */}
            {languages.length > 0 && (
              <section style={S.section}>
                <h2 style={S.sectionTitle}>Languages</h2>
                {languages.map((item) => (
                  <p key={item.id} style={S.langRow}>
                    {item.name}
                    {item.proficiency && (
                      <span style={S.langLevel}> — {item.proficiency}</span>
                    )}
                  </p>
                ))}
              </section>
            )}
          </div>
        )}
      </main>
    </article>
  );
};

export default MinimalTemplate;
