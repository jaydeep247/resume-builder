import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

const skillLevel = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

/* ─── Design tokens ────────────────────────────────────────────────── */

const RED   = "#ef4444";
const SOFT  = "#fca5a5";   // lighter red for connectors / borders
const PALE  = "#fee2e2";   // skill bar bg

const S: Record<string, React.CSSProperties> = {
  /* Root — A4 */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#111111",
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    background: "#ffffff",
    padding: "32px 48px 20px",
    borderBottom: `3px solid ${RED}`,
    boxSizing: "border-box",
  },
  name: {
    margin: "0px",
    fontSize: "28px",
    lineHeight: "34px",
    fontWeight: 700,
    color: "#111111",
  },
  jobTitle: {
    margin: "5px 0px 10px",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 500,
    color: RED,
  },
  contactsWrap: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "4px 16px",
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "11px",
    lineHeight: "16px",
    color: "#4b5563",
    fontWeight: 400,
  },
  bullet: {
    color: RED,
    fontSize: "8px",
    lineHeight: 1,
    flexShrink: 0,
  },

  /* ── Body grid — 42 / 58 ─────────────────────────────────────── */
  body: {
    display: "flex",
    padding: "24px 48px",
    gap: "32px",
    boxSizing: "border-box",
    alignItems: "flex-start",
  },
  leftCol: {
    width: "42%",
    flexShrink: 0,
    boxSizing: "border-box",
  },
  rightCol: {
    flex: 1,
    minWidth: 0,
  },

  /* ── Shared section chrome ───────────────────────────────────── */
  section: {
    marginBottom: "20px",
  },
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "4px",
    fontSize: "10px",
    lineHeight: "14px",
    fontWeight: 700,
    letterSpacing: "1.2px",
    textTransform: "uppercase" as const,
    color: "#111111",
    borderBottom: `2px solid ${RED}`,
    display: "inline-block",
  },

  /* Summary */
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* ── Skill bars ───────────────────────────────────────────────── */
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
    background: PALE,
    borderRadius: "3px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "5px",
    background: RED,
    borderRadius: "3px",
  },

  /* ── Education — left red border ─────────────────────────────── */
  eduItem: {
    borderLeft: `3px solid ${SOFT}`,
    paddingLeft: "8px",
    marginBottom: "12px",
  },
  eduHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: "8px",
  },
  eduSchool: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: "#111111",
  },
  eduDate: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "16px",
    color: "#9ca3af",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  },
  eduDegree: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "#6b7280",
  },
  eduDesc: {
    margin: "3px 0px 0px",
    fontSize: "11px",
    lineHeight: "17px",
    color: "#374151",
  },

  /* ── Languages ───────────────────────────────────────────────── */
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

  /* ── Certifications ──────────────────────────────────────────── */
  certItem: {
    marginBottom: "9px",
  },
  certName: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 600,
    color: "#111111",
  },
  certMeta: {
    margin: "1px 0px 0px",
    fontSize: "10px",
    lineHeight: "14px",
    color: "#9ca3af",
  },

  /* ── Timeline (right col Experience) ─────────────────────────── */
  timelineList: {
    paddingLeft: "0px",
    margin: "0px",
  },
  timelineItem: {
    display: "flex",
    gap: "12px",
    position: "relative" as const,
    marginBottom: "8px",
  },
  dotCol: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    flexShrink: 0,
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: RED,
    marginTop: "4px",
    flexShrink: 0,
    zIndex: 1,
    position: "relative" as const,
  },
  connector: {
    width: "2px",
    background: SOFT,
    flex: 1,
    marginTop: "2px",
    marginBottom: "-8px",
  },
  timelineContent: {
    flex: 1,
    paddingBottom: "16px",
  },
  expTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 700,
    color: "#111111",
  },
  expMeta: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "#6b7280",
  },
  expDate: {
    display: "inline-block",
    marginTop: "2px",
    fontSize: "10px",
    lineHeight: "14px",
    color: RED,
    fontWeight: 500,
  },
  expDesc: {
    margin: "5px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* Projects */
  projItem: {
    marginBottom: "14px",
  },
  projTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 700,
    color: "#111111",
  },
  projUrl: {
    margin: "1px 0px 0px",
    fontSize: "10px",
    color: "#9ca3af",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const PulseTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const contactItems = [
    personal?.email,
    personal?.phone,
    personal?.location,
    personal?.website,
  ].filter(Boolean) as string[];

  return (
    <article style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        <div style={S.contactsWrap}>
          {contactItems.map((c, i) => (
            <span key={i} style={S.contactItem}>
              <span style={S.bullet}>●</span>
              {c}
            </span>
          ))}
        </div>
      </header>

      {/* ── Body ───────────────────────────────────────────────── */}
      <div style={S.body}>
        {/* ── LEFT COL ─────────────────────────────────────────── */}
        <div style={S.leftCol}>
          {/* Summary / About */}
          {summary.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>About</h2>
              <p style={S.paragraph}>{summary}</p>
            </section>
          )}

          {/* Skills with bars */}
          {skills.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Skills</h2>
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

          {/* Education — left pink border */}
          {education.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Education</h2>
              {education.map((item) => (
                <div key={item.id} style={S.eduItem}>
                  <div style={S.eduHeader}>
                    <p style={S.eduSchool}>{item.school || "School"}</p>
                    <p style={S.eduDate}>{range(item.startDate, item.endDate)}</p>
                  </div>
                  <p style={S.eduDegree}>
                    {parts([item.degree, item.fieldOfStudy]) || "Degree"}
                  </p>
                  {item.description && (
                    <p style={S.eduDesc}>{item.description}</p>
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
                <div key={item.id} style={S.langRow}>
                  <span>{item.name}</span>
                  <span style={S.langLevel}>{item.proficiency}</span>
                </div>
              ))}
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Certifications</h2>
              {certifications.map((item) => (
                <div key={item.id} style={S.certItem}>
                  <p style={S.certName}>{item.name || "Certification"}</p>
                  <p style={S.certMeta}>{parts([item.issuer, item.date])}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* ── RIGHT COL — Timeline ─────────────────────────────── */}
        <div style={S.rightCol}>
          {/* Experience timeline */}
          {experience.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Experience</h2>
              <div style={S.timelineList}>
                {experience.map((item, idx) => {
                  const isLast = idx === experience.length - 1;
                  return (
                    <div key={item.id} style={S.timelineItem}>
                      {/* Dot + vertical connector */}
                      <div style={S.dotCol}>
                        <div style={S.dot} />
                        {!isLast && <div style={S.connector} />}
                      </div>
                      {/* Content */}
                      <div style={S.timelineContent}>
                        <p style={S.expTitle}>{item.title || "Role Title"}</p>
                        <p style={S.expMeta}>
                          {parts([item.company, item.location]) || "Company"}
                        </p>
                        {(item.startDate || item.endDate) && (
                          <span style={S.expDate}>
                            {range(item.startDate, item.endDate)}
                          </span>
                        )}
                        <p style={S.expDesc}>{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section style={S.section}>
              <h2 style={S.sectionTitle}>Projects</h2>
              {projects.map((item) => (
                <div key={item.id} style={S.projItem}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <p style={S.projTitle}>{item.name || "Project"}</p>
                    {item.url && <p style={S.projUrl}>{item.url}</p>}
                  </div>
                  <p style={S.expDesc}>{item.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </article>
  );
};

export default PulseTemplate;
