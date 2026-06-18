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

const NAVY = "#1a1a2e";
const GOLD  = "#f6c90e";

const S: Record<string, React.CSSProperties> = {
  /* Root — A4 */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    display: "flex",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflow: "hidden",
  },

  /* ── Left band ────────────────────────────────────────────────── */
  band: {
    width: "230px",
    minWidth: "230px",
    minHeight: "1123px",
    background: NAVY,
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },

  /* Top accent block */
  accent: {
    background: GOLD,
    padding: "28px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxSizing: "border-box",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: NAVY,
    border: `3px solid ${NAVY}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "12px",
    flexShrink: 0,
  },
  avatarText: {
    fontSize: "26px",
    fontWeight: 700,
    color: GOLD,
    lineHeight: 1,
    letterSpacing: "1px",
  },
  accentName: {
    margin: "0px",
    fontSize: "15px",
    fontWeight: 700,
    color: NAVY,
    textAlign: "center",
    lineHeight: "20px",
  },
  accentTitle: {
    margin: "4px 0px 0px",
    fontSize: "11px",
    fontWeight: 400,
    color: NAVY,
    opacity: 0.7,
    textAlign: "center",
    lineHeight: "15px",
  },

  /* Band body */
  bandBody: {
    padding: "20px 18px",
    flex: 1,
  },
  bandSection: {
    marginBottom: "18px",
  },
  bandSectionTitle: {
    margin: "0px 0px 8px",
    paddingBottom: "5px",
    borderBottom: "1px solid rgba(246,201,14,0.3)",
    fontSize: "9px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: GOLD,
    lineHeight: "12px",
  },
  bandText: {
    margin: "0px 0px 5px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "rgba(255,255,255,0.75)",
  },
  bandLabel: {
    margin: "0px",
    fontSize: "9px",
    lineHeight: "13px",
    color: "rgba(255,255,255,0.45)",
    marginBottom: "2px",
  },

  /* Skill bars */
  skillRow: {
    marginBottom: "8px",
  },
  skillName: {
    margin: "0px 0px 3px",
    fontSize: "11px",
    lineHeight: "14px",
    color: "rgba(255,255,255,0.85)",
    fontWeight: 400,
  },
  skillBarBg: {
    height: "5px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "3px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "5px",
    background: GOLD,
    borderRadius: "3px",
  },

  /* Language pills */
  pillWrap: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "5px",
  },
  pill: {
    background: "rgba(246,201,14,0.15)",
    color: GOLD,
    border: "1px solid rgba(246,201,14,0.3)",
    fontSize: "10px",
    lineHeight: "13px",
    fontWeight: 500,
    padding: "3px 8px",
    borderRadius: "3px",
  },

  /* ── Main column ─────────────────────────────────────────────── */
  main: {
    flex: 1,
    padding: "32px 28px",
    background: "#ffffff",
    boxSizing: "border-box",
    overflow: "hidden",
  },
  section: {
    marginBottom: "22px",
  },
  sectionTitle: {
    display: "inline-block",
    margin: "0px 0px 12px",
    paddingBottom: "3px",
    borderBottom: `3px solid ${GOLD}`,
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: NAVY,
    lineHeight: "14px",
  },
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },

  /* Experience — left gold border */
  item: {
    borderLeft: `2px solid ${GOLD}`,
    paddingLeft: "10px",
    marginBottom: "14px",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: "10px",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 800,
    color: NAVY,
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

  /* Compact items (projects, education, certs) */
  compactItem: {
    marginBottom: "10px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 700,
    color: NAVY,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "#6b7280",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const CreativeTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      {/* ── Left band ──────────────────────────────────────────── */}
      <aside style={S.band}>
        {/* Top accent block */}
        <div style={S.accent}>
          <div style={S.avatar}>
            <span style={S.avatarText}>{initials(personal?.fullName)}</span>
          </div>
          <h1 style={S.accentName}>{personal?.fullName ?? "Your Name"}</h1>
          <p style={S.accentTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        </div>

        {/* Band body */}
        <div style={S.bandBody}>
          {/* Contact */}
          <div style={S.bandSection}>
            <h2 style={S.bandSectionTitle}>Contact</h2>
            {personal?.email && (
              <div style={{ marginBottom: "7px" }}>
                <p style={S.bandLabel}>Email</p>
                <p style={{ ...S.bandText, marginBottom: "0px", wordBreak: "break-all" }}>
                  {personal.email}
                </p>
              </div>
            )}
            {personal?.phone && (
              <div style={{ marginBottom: "7px" }}>
                <p style={S.bandLabel}>Phone</p>
                <p style={{ ...S.bandText, marginBottom: "0px" }}>{personal.phone}</p>
              </div>
            )}
            {personal?.location && (
              <div style={{ marginBottom: "7px" }}>
                <p style={S.bandLabel}>Location</p>
                <p style={{ ...S.bandText, marginBottom: "0px" }}>{personal.location}</p>
              </div>
            )}
            {personal?.website && (
              <div style={{ marginBottom: "7px" }}>
                <p style={S.bandLabel}>Website</p>
                <p style={{ ...S.bandText, marginBottom: "0px", wordBreak: "break-all" }}>
                  {personal.website}
                </p>
              </div>
            )}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div style={S.bandSection}>
              <h2 style={S.bandSectionTitle}>Skills</h2>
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
            </div>
          )}

          {/* Education (band) */}
          {education.length > 0 && (
            <div style={S.bandSection}>
              <h2 style={S.bandSectionTitle}>Education</h2>
              {education.map((item) => (
                <div key={item.id} style={{ marginBottom: "10px" }}>
                  <p style={{ ...S.bandText, fontWeight: 700, marginBottom: "1px" }}>
                    {item.school || "School"}
                  </p>
                  <p style={{ ...S.bandText, marginBottom: "1px" }}>
                    {parts([item.degree, item.fieldOfStudy]) || "Degree"}
                  </p>
                  <p style={{ ...S.bandLabel, marginBottom: "0px" }}>
                    {range(item.startDate, item.endDate)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Languages — pills */}
          {languages.length > 0 && (
            <div style={S.bandSection}>
              <h2 style={S.bandSectionTitle}>Languages</h2>
              <div style={S.pillWrap}>
                {languages.map((lang) => (
                  <span key={lang.id} style={S.pill}>
                    {lang.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications (band) */}
          {certifications.length > 0 && (
            <div style={S.bandSection}>
              <h2 style={S.bandSectionTitle}>Certifications</h2>
              {certifications.map((item) => (
                <div key={item.id} style={{ marginBottom: "8px" }}>
                  <p style={{ ...S.bandText, fontWeight: 700, marginBottom: "1px" }}>
                    {item.name}
                  </p>
                  <p style={{ ...S.bandLabel, marginBottom: "0px" }}>
                    {parts([item.issuer, item.date])}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* ── Main column ────────────────────────────────────────── */}
      <main style={S.main}>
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
            {experience.map((exp) => (
              <div key={exp.id} style={S.item}>
                <div style={S.itemHeader}>
                  <div>
                    <p style={S.itemTitle}>{exp.title || "Role Title"}</p>
                    <p style={S.itemCompany}>
                      {parts([exp.company, exp.location]) || "Company"}
                    </p>
                  </div>
                  <p style={S.date}>{range(exp.startDate, exp.endDate)}</p>
                </div>
                <p style={S.description}>{exp.description}</p>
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
      </main>
    </article>
  );
};

export default CreativeTemplate;
