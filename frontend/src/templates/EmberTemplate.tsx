import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const parts = (items: Array<string | undefined>) =>
  items.filter(Boolean).join(" · ");

/* ─── Design tokens ────────────────────────────────────────────────── */

const FONT      = "'Georgia','Times New Roman',serif";
const TERRA     = "#c0522b";   // terracotta accent
const INK       = "#1c1917";
const WARM_GRAY = "#78716c";
const RULE      = "#d6d3d1";
const DESC      = "#44403c";

const S: Record<string, React.CSSProperties> = {
  /* Root — warm off-white page */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#fdf6ec",
    fontFamily: FONT,
    color: INK,
    overflow: "hidden",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    padding: "44px 52px 28px",
    boxSizing: "border-box",
  },
  name: {
    margin: "0px",
    fontSize: "28px",
    lineHeight: "34px",
    fontWeight: 400,
    color: INK,
    fontFamily: FONT,
    letterSpacing: "-0.3px",
  },
  jobTitle: {
    margin: "6px 0px 14px",
    fontSize: "13px",
    lineHeight: "19px",
    fontStyle: "italic",
    fontWeight: 400,
    color: TERRA,
    fontFamily: FONT,
  },
  contact: {
    margin: "0px 0px 20px",
    fontSize: "11px",
    lineHeight: "16px",
    color: WARM_GRAY,
    fontFamily: FONT,
    fontWeight: 400,
  },
  divider: {
    border: "none",
    borderTop: `0.5px solid ${RULE}`,
    margin: "0px",
  },

  /* ── Body ────────────────────────────────────────────────────── */
  body: {
    padding: "24px 52px",
    boxSizing: "border-box",
  },
  section: {
    marginBottom: "22px",
  },

  /* Section title — 9px bold small-caps, hairline below */
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "6px",
    borderBottom: `0.5px solid ${RULE}`,
    fontSize: "9px",
    lineHeight: "13px",
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    fontVariant: "small-caps",
    color: INK,
    fontFamily: FONT,
  },

  /* Summary / generic paragraph */
  paragraph: {
    margin: "0px",
    fontSize: "12.5px",
    lineHeight: "1.7",
    color: DESC,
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
    color: INK,
    fontFamily: FONT,
  },
  itemCompany: {
    margin: "2px 0px 0px",
    fontSize: "12.5px",
    lineHeight: "17px",
    fontStyle: "italic",
    fontWeight: 400,
    color: TERRA,
    fontFamily: FONT,
  },
  date: {
    margin: "0px",
    fontSize: "11px",
    lineHeight: "18px",
    color: WARM_GRAY,
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
    fontFamily: FONT,
  },
  description: {
    margin: "6px 0px 0px",
    fontSize: "12.5px",
    lineHeight: "1.7",
    color: DESC,
    fontFamily: FONT,
  },

  /* ── Skills — editorial inline text separated by / ───────────── */
  skillsText: {
    margin: "0px",
    fontSize: "12.5px",
    lineHeight: "1.7",
    color: DESC,
    fontFamily: FONT,
  },

  /* ── Projects ─────────────────────────────────────────────────── */
  projectItem: {
    marginBottom: "14px",
  },
  projectTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 700,
    color: INK,
    fontFamily: FONT,
  },
  projectUrl: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "16px",
    color: WARM_GRAY,
    fontFamily: FONT,
  },

  /* ── Bottom 2-col: Education + sidebar items ─────────────────── */
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
  },
  compactItem: {
    marginBottom: "12px",
  },
  compactTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 700,
    color: INK,
    fontFamily: FONT,
  },
  compactSub: {
    margin: "2px 0px 0px",
    fontSize: "12.5px",
    lineHeight: "17px",
    fontStyle: "italic",
    fontWeight: 400,
    color: TERRA,
    fontFamily: FONT,
  },
  compactDate: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: WARM_GRAY,
    fontFamily: FONT,
  },
  compactDesc: {
    margin: "4px 0px 0px",
    fontSize: "12px",
    lineHeight: "1.65",
    color: DESC,
    fontFamily: FONT,
  },

  /* Languages */
  langRow: {
    marginBottom: "5px",
    fontSize: "12.5px",
    lineHeight: "18px",
    color: DESC,
    fontFamily: FONT,
  },
  langLevel: {
    color: WARM_GRAY,
    fontStyle: "italic",
  },

  /* Certifications */
  certItem: {
    marginBottom: "10px",
  },
  certName: {
    margin: "0px",
    fontSize: "12.5px",
    lineHeight: "17px",
    fontWeight: 700,
    color: INK,
    fontFamily: FONT,
  },
  certMeta: {
    margin: "1px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    color: WARM_GRAY,
    fontStyle: "italic",
    fontFamily: FONT,
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const EmberTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    .join("  /  ");

  return (
    <article style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
        {contactStr && <p style={S.contact}>{contactStr}</p>}
        <hr style={S.divider} />
      </header>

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
              <div key={item.id} style={S.projectItem}>
                <div style={S.itemHeader}>
                  <p style={S.projectTitle}>{item.name || "Project"}</p>
                  {item.url && <p style={S.date}>{item.url}</p>}
                </div>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Skills — editorial inline / separated */}
        {skills.length > 0 && (
          <section style={S.section}>
            <h2 style={S.sectionTitle}>Skills</h2>
            <p style={S.skillsText}>
              {skills.map((sk) => sk.name).join("  /  ")}
            </p>
          </section>
        )}

        {/* Bottom 2-col: Education + (Languages + Certs) */}
        {(education.length > 0 || languages.length > 0 || certifications.length > 0) && (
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

            {/* Languages + Certifications column */}
            <div>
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
          </div>
        )}
      </main>
    </article>
  );
};

export default EmberTemplate;
