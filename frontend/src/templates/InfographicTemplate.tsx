import React from "react";
import type { PersonalInfo, ResumeData, LanguageItem } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

function getInitials(name: string): string {
  return (
    name
      .split(" ")
      .map((w: string) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const joinParts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

const clamp = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

const LEVEL_MAP: Record<string, number> = {
  Native: 100,
  Fluent: 85,
  Advanced: 70,
  Conversational: 50,
  Beginner: 25,
};

/* ─── Design tokens ────────────────────────────────────────────────── */

const ACCENT       = "#e53e3e";
const ACCENT2      = "#feb2b2";
const ACCENT_LIGHT = "#fff5f5";

/* ─── Styles ──────────────────────────────────────────────────────── */

const S: Record<string, React.CSSProperties> = {
  /* ── Root ─────────────────────────────────────────────────────── */
  page: {
    width: "794px",
    minHeight: "1123px",
    fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
    fontSize: "13px",
    lineHeight: "1.5",
    color: "#1a1a1a",
    background: "#ffffff",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },

  /* ── Header ───────────────────────────────────────────────────── */
  header: {
    background: ACCENT,
    padding: "28px 48px 22px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexShrink: 0,
  },
  avatar: {
    width: "68px",
    height: "68px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    border: "3px solid rgba(255,255,255,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: 700,
    color: "#ffffff",
    flexShrink: 0,
  },
  headerInfo: {
    flex: 1,
    minWidth: 0,
  },
  headerName: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#ffffff",
    margin: "0px 0px 4px",
    lineHeight: "32px",
  },
  headerTitle: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.85)",
    margin: "0px 0px 12px",
    lineHeight: "18px",
  },
  contactsRow: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "4px 18px",
  },
  contactItem: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.8)",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    lineHeight: "15px",
  },
  contactDot: {
    fontSize: "7px",
    color: "rgba(255,255,255,0.5)",
    lineHeight: 1,
    flexShrink: 0,
  },

  /* ── Body ─────────────────────────────────────────────────────── */
  body: {
    display: "flex",
    flex: 1,
  },

  /* Left column */
  colLeft: {
    width: "42%",
    flexShrink: 0,
    background: ACCENT_LIGHT,
    padding: "24px 24px 24px 32px",
    borderRight: "1px solid #fecaca",
    boxSizing: "border-box",
  },

  /* Right column */
  colRight: {
    flex: 1,
    padding: "24px 32px 24px 24px",
    boxSizing: "border-box",
  },

  /* ── Shared section title ─────────────────────────────────────── */
  sectionTitle: {
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1.2px",
    textTransform: "uppercase" as const,
    color: ACCENT,
    paddingBottom: "5px",
    borderBottom: `2px solid ${ACCENT}`,
    marginBottom: "12px",
    margin: "0px 0px 12px",
  },
  section: {
    marginBottom: "20px",
  },

  /* ── Summary ──────────────────────────────────────────────────── */
  summaryText: {
    fontSize: "12.5px",
    color: "#374151",
    lineHeight: "1.65",
    margin: "0px",
  },

  /* ── Skills ───────────────────────────────────────────────────── */
  skillRow: {
    marginBottom: "8px",
  },
  skillNameRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "3px",
  },
  skillName: {
    fontSize: "12px",
    color: "#1f2937",
    fontWeight: 500,
  },
  skillPct: {
    fontSize: "10px",
    color: "#9ca3af",
  },
  skillBarBg: {
    height: "7px",
    background: ACCENT_LIGHT,
    border: "1px solid #fecaca",
    borderRadius: "4px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "7px",
    background: ACCENT,
    borderRadius: "4px",
  },

  /* ── Languages ────────────────────────────────────────────────── */
  langItem: {
    marginBottom: "9px",
  },
  langRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "3px",
  },
  langName: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#1f2937",
  },
  langLevel: {
    fontSize: "11px",
    color: "#9ca3af",
  },
  langBarBg: {
    height: "4px",
    background: ACCENT_LIGHT,
    borderRadius: "2px",
    overflow: "hidden",
  },
  langBarFill: {
    height: "4px",
    background: ACCENT2,
    borderRadius: "2px",
  },

  /* ── Education ────────────────────────────────────────────────── */
  eduItem: {
    marginBottom: "10px",
    paddingLeft: "10px",
    borderLeft: `3px solid ${ACCENT2}`,
  },
  eduDegree: {
    fontWeight: 600,
    fontSize: "13px",
    color: "#111827",
    margin: "0px",
    lineHeight: "17px",
  },
  eduSchool: {
    fontSize: "12px",
    color: "#4b5563",
    margin: "2px 0px 0px",
    lineHeight: "16px",
  },
  eduDate: {
    fontSize: "11px",
    color: "#9ca3af",
    margin: "2px 0px 0px",
    lineHeight: "15px",
  },

  /* ── Certifications (left col) ───────────────────────────────── */
  certItem: {
    marginBottom: "8px",
  },
  certName: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#111827",
    margin: "0px",
    lineHeight: "16px",
  },
  certMeta: {
    fontSize: "11px",
    color: "#9ca3af",
    margin: "1px 0px 0px",
    lineHeight: "15px",
  },

  /* ── Timeline (right col experience) ────────────────────────── */
  timelineWrap: {
    position: "relative" as const,
    paddingLeft: "20px",
  },
  timelineVLine: {
    position: "absolute" as const,
    left: "4px",
    top: "0px",
    bottom: "0px",
    width: "2px",
    background: ACCENT2,
  },
  timelineItem: {
    display: "flex",
    gap: "12px",
    marginBottom: "18px",
    position: "relative" as const,
  },
  timelineDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: ACCENT,
    border: "2px solid #ffffff",
    boxShadow: `0 0 0 2px ${ACCENT}`,
    flexShrink: 0,
    marginTop: "3px",
    position: "absolute" as const,
    left: "-24px",
  },
  timelineContent: {
    flex: 1,
  },
  jobTitle: {
    fontWeight: 700,
    fontSize: "13px",
    color: "#111827",
    margin: "0px 0px 2px",
    lineHeight: "17px",
  },
  jobMeta: {
    fontSize: "11px",
    color: "#6b7280",
    display: "flex",
    gap: "8px",
    marginBottom: "5px",
    flexWrap: "wrap" as const,
    alignItems: "center",
  },
  dateBadge: {
    background: "#fff5f5",
    color: ACCENT,
    border: `1px solid ${ACCENT2}`,
    borderRadius: "3px",
    fontSize: "10px",
    padding: "1px 6px",
    fontWeight: 500,
    lineHeight: "14px",
    whiteSpace: "nowrap" as const,
  },
  jobDesc: {
    fontSize: "12px",
    color: "#374151",
    lineHeight: "1.65",
    margin: "0px",
  },

  /* ── Projects (right col) ─────────────────────────────────────── */
  projItem: {
    marginBottom: "10px",
  },
  projName: {
    fontWeight: 600,
    fontSize: "12.5px",
    color: "#111827",
    margin: "0px 0px 2px",
    lineHeight: "17px",
  },
  projUrl: {
    fontSize: "10px",
    color: ACCENT,
    margin: "0px 0px 3px",
    lineHeight: "14px",
  },
  projDesc: {
    fontSize: "12px",
    color: "#374151",
    lineHeight: "1.55",
    margin: "0px",
  },

  /* ── Footer strip ─────────────────────────────────────────────── */
  footer: {
    background: ACCENT_LIGHT,
    borderTop: `2px solid ${ACCENT2}`,
    padding: "10px 48px",
    display: "flex",
    gap: "32px",
    alignItems: "center",
    flexShrink: 0,
  },
  footerStat: {
    fontSize: "11px",
    color: "#4b5563",
    margin: "0px",
    lineHeight: "15px",
  },
  footerLabel: {
    fontSize: "9px",
    color: "#9ca3af",
    textTransform: "uppercase" as const,
    letterSpacing: "0.8px",
    margin: "0px 0px 2px",
    lineHeight: "12px",
  },
  footerNote: {
    marginLeft: "auto",
    fontSize: "10px",
    color: "#9ca3af",
    fontStyle: "italic",
    lineHeight: "14px",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const InfographicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    <article style={S.page}>

      {/* ══ HEADER ══════════════════════════════════════════════ */}
      <header style={S.header}>
        {/* Avatar initials */}
        <div style={S.avatar}>
          {getInitials(personal?.fullName ?? "")}
        </div>

        {/* Name + title + contacts */}
        <div style={S.headerInfo}>
          <p style={S.headerName}>{personal?.fullName ?? "Your Name"}</p>
          <p style={S.headerTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
          <div style={S.contactsRow}>
            {contactItems.map((c, i) => (
              <span key={i} style={S.contactItem}>
                <span style={S.contactDot}>●</span>
                {c}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ══ BODY ════════════════════════════════════════════════ */}
      <div style={S.body}>

        {/* ── LEFT COLUMN ─────────────────────────────────────── */}
        <aside style={S.colLeft}>

          {/* About / Summary */}
          {summary.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>About Me</h2>
              <p style={S.summaryText}>{summary}</p>
            </div>
          )}

          {/* Skills with progress bars */}
          {skills.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Skills</h2>
              {skills.map((sk) => {
                const level = clamp(sk.level);
                return (
                  <div key={sk.id} style={S.skillRow}>
                    <div style={S.skillNameRow}>
                      <span style={S.skillName}>{sk.name}</span>
                      <span style={S.skillPct}>{level}%</span>
                    </div>
                    <div style={S.skillBarBg}>
                      <div style={{ ...S.skillBarFill, width: `${level}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Languages</h2>
              {languages.map((lang: LanguageItem) => {
                const barWidth = LEVEL_MAP[lang.proficiency] ?? 60;
                return (
                  <div key={lang.id} style={S.langItem}>
                    <div style={S.langRow}>
                      <span style={S.langName}>{lang.name}</span>
                      <span style={S.langLevel}>{lang.proficiency}</span>
                    </div>
                    <div style={S.langBarBg}>
                      <div style={{ ...S.langBarFill, width: `${barWidth}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Education</h2>
              {education.map((item) => (
                <div key={item.id} style={S.eduItem}>
                  <p style={S.eduDegree}>
                    {[item.degree, item.fieldOfStudy].filter(Boolean).join(", ") || "Degree"}
                  </p>
                  <p style={S.eduSchool}>{item.school || "School"}</p>
                  <p style={S.eduDate}>{range(item.startDate, item.endDate)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Certifications</h2>
              {certifications.map((item) => (
                <div key={item.id} style={S.certItem}>
                  <p style={S.certName}>{item.name}</p>
                  <p style={S.certMeta}>
                    {joinParts([item.issuer, item.date])}
                  </p>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* ── RIGHT COLUMN ────────────────────────────────────── */}
        <main style={S.colRight}>

          {/* Experience — vertical timeline */}
          {experience.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Experience</h2>
              <div style={S.timelineWrap}>
                {/* Continuous vertical line */}
                <div style={S.timelineVLine} />

                {experience.map((item) => (
                  <div key={item.id} style={S.timelineItem}>
                    {/* Dot on the vertical line */}
                    <div style={S.timelineDot} />

                    {/* Job content */}
                    <div style={S.timelineContent}>
                      <p style={S.jobTitle}>{item.title || "Role Title"}</p>
                      <div style={S.jobMeta}>
                        <span>
                          {joinParts([item.company, item.location]) || "Company"}
                        </span>
                        {(item.startDate || item.endDate) && (
                          <span style={S.dateBadge}>
                            {range(item.startDate, item.endDate)}
                          </span>
                        )}
                      </div>
                      <p style={S.jobDesc}>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div style={S.section}>
              <h2 style={S.sectionTitle}>Projects</h2>
              {projects.map((item) => (
                <div key={item.id} style={S.projItem}>
                  <p style={S.projName}>{item.name || "Project"}</p>
                  {item.url && <p style={S.projUrl}>{item.url}</p>}
                  <p style={S.projDesc}>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ══ FOOTER STRIP ════════════════════════════════════════ */}
      <footer style={S.footer}>
        <div>
          <p style={S.footerLabel}>Experience</p>
          <p style={S.footerStat}>{experience.length} role{experience.length !== 1 ? "s" : ""}</p>
        </div>
        <div>
          <p style={S.footerLabel}>Skills</p>
          <p style={S.footerStat}>{skills.length} skill{skills.length !== 1 ? "s" : ""}</p>
        </div>
        {certifications.length > 0 && (
          <div>
            <p style={S.footerLabel}>Certifications</p>
            <p style={S.footerStat}>{certifications.length} cert{certifications.length !== 1 ? "s" : ""}</p>
          </div>
        )}
        <p style={S.footerNote}>
          Switch to an ATS-safe template for automated screening
        </p>
      </footer>

    </article>
  );
};

export default InfographicTemplate;
