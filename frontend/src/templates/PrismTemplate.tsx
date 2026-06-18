import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

const skillLevel = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

/* ─── Design tokens ────────────────────────────────────────────────── */

const INDIGO = "#4f46e5";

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

  /* ── Header wrapper — clipped diagonal ───────────────────────── */
  headerWrapper: {
    position: "relative",
    height: "140px",
    overflow: "hidden",
    background: INDIGO,
  },
  /* Diagonal white cut — sits at bottom of header, clips upward */
  diagonalCut: {
    position: "absolute",
    bottom: "-1px",
    left: 0,
    right: 0,
    height: "40px",
    background: "#ffffff",
    clipPath: "polygon(0 40px, 100% 0, 100% 40px)",
  },
  name: {
    position: "absolute",
    top: "28px",
    left: "48px",
    margin: "0px",
    fontSize: "26px",
    lineHeight: "32px",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "-0.2px",
  },
  jobTitle: {
    position: "absolute",
    top: "60px",
    left: "48px",
    margin: "0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 400,
    color: "rgba(255,255,255,0.85)",
  },
  contacts: {
    position: "absolute",
    top: "86px",
    left: "48px",
    display: "flex",
    gap: "16px",
    fontSize: "11px",
    lineHeight: "15px",
    color: "rgba(255,255,255,0.75)",
    fontWeight: 400,
  },

  /* ── Body — 2 cols ───────────────────────────────────────────── */
  body: {
    display: "flex",
    padding: "16px 48px 40px",
    gap: "32px",
    boxSizing: "border-box",
    alignItems: "flex-start",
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
    marginBottom: "22px",
  },
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "5px",
    borderBottom: `1.5px solid ${INDIGO}`,
    fontSize: "10px",
    lineHeight: "13px",
    fontWeight: 700,
    letterSpacing: "1.2px",
    textTransform: "uppercase" as const,
    color: INDIGO,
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
    background: "#e0e7ff",
    borderRadius: "3px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "5px",
    background: INDIGO,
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
    color: "#4b5563",
    fontStyle: "italic",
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
};

/* ─── Component ───────────────────────────────────────────────────── */

const PrismTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      {/* ── Header — indigo with diagonal white cut ─────────────── */}
      <div style={S.headerWrapper}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        <div style={S.contacts}>
          {contactItems.map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        {/* Diagonal cut — must be last so it renders above content */}
        <div style={S.diagonalCut} />
      </div>

      {/* ── Body — 2 cols ──────────────────────────────────────── */}
      <div style={S.body}>
        {/* Left: Summary + Experience + Projects */}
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
    </article>
  );
};

export default PrismTemplate;
