import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

/* ─── Helpers ─────────────────────────────────────────────────────── */

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" – ");

const initials = (name?: string) =>
  (name ?? "YN")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

const skillLevel = (level?: number) => Math.min(100, Math.max(0, level ?? 80));

/* ─── Inline styles (pixel-perfect spec) ─────────────────────────── */

const S: Record<string, React.CSSProperties> = {
  /* Root wrapper — A4 proportioned */
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    display: "flex",
    background: "#ffffff",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflow: "hidden",
  },

  /* ── Sidebar ─────────────────────────────────────────────────── */
  sidebar: {
    width: "210px",
    minWidth: "210px",
    minHeight: "1123px",
    background: "#1f2937",
    boxSizing: "border-box",
    padding: "28px 18px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  avatar: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "#818cf8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
    flexShrink: 0,
  },
  avatarText: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1,
    letterSpacing: "1px",
  },
  sidebarName: {
    margin: "0px",
    fontSize: "14px",
    fontWeight: 800,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: "18px",
  },
  sidebarTitle: {
    margin: "3px 0px 0px",
    fontSize: "11px",
    fontWeight: 400,
    color: "#a5b4fc",
    textAlign: "center",
    lineHeight: "15px",
  },
  sidebarSection: {
    width: "100%",
    marginTop: "18px",
  },
  sidebarSectionTitle: {
    margin: "0px 0px 8px",
    paddingBottom: "6px",
    borderBottom: "1px solid rgba(129,140,248,0.3)",
    fontSize: "9px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: "#818cf8",
    lineHeight: "12px",
  },
  contactRow: {
    marginBottom: "6px",
  },
  contactLabel: {
    margin: "0px",
    fontSize: "10px",
    fontWeight: 400,
    color: "#9ca3af",
    lineHeight: "13px",
  },
  contactValue: {
    margin: "0px",
    fontSize: "11px",
    fontWeight: 400,
    color: "#d1d5db",
    lineHeight: "15px",
    wordBreak: "break-all" as const,
  },
  skillRow: {
    marginBottom: "8px",
  },
  skillName: {
    margin: "0px 0px 3px",
    fontSize: "11px",
    fontWeight: 400,
    color: "#e5e7eb",
    lineHeight: "14px",
  },
  skillBarBg: {
    height: "4px",
    background: "#374151",
    borderRadius: "2px",
    overflow: "hidden",
  },
  skillBarFill: {
    height: "4px",
    background: "#818cf8",
    borderRadius: "2px",
  },
  sidebarParagraph: {
    margin: "0px 0px 4px",
    fontSize: "11px",
    fontWeight: 400,
    color: "#d1d5db",
    lineHeight: "15px",
  },

  /* ── Main column ─────────────────────────────────────────────── */
  main: {
    flex: 1,
    padding: "28px",
    boxSizing: "border-box",
    overflow: "hidden",
  },
  section: {
    marginBottom: "20px",
  },
  sectionTitle: {
    margin: "0px 0px 10px",
    paddingBottom: "5px",
    borderBottom: "2px solid #818cf8",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    textTransform: "uppercase" as const,
    color: "#1f2937",
    lineHeight: "14px",
  },
  paragraph: {
    margin: "0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },
  item: {
    marginBottom: "14px",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "baseline",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "17px",
    fontWeight: 800,
    color: "#111827",
  },
  itemCompany: {
    margin: "1px 0px 0px",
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
  },
  description: {
    margin: "5px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  compactItem: {
    marginBottom: "10px",
  },
};

/* ─── Component ───────────────────────────────────────────────────── */

const SidebarTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      {/* ── Sidebar ────────────────────────────────────────────── */}
      <aside style={S.sidebar}>
        {/* Avatar */}
        <div style={S.avatar}>
          <span style={S.avatarText}>
            {initials(personal?.fullName)}
          </span>
        </div>

        {/* Identity */}
        <h1 style={S.sidebarName}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.sidebarTitle}>{personal?.jobTitle ?? "Professional Title"}</p>

        {/* Contact */}
        <div style={S.sidebarSection}>
          <h2 style={S.sidebarSectionTitle}>Contact</h2>
          {personal?.email && (
            <div style={S.contactRow}>
              <p style={S.contactLabel}>Email</p>
              <p style={S.contactValue}>{personal.email}</p>
            </div>
          )}
          {personal?.phone && (
            <div style={S.contactRow}>
              <p style={S.contactLabel}>Phone</p>
              <p style={S.contactValue}>{personal.phone}</p>
            </div>
          )}
          {personal?.location && (
            <div style={S.contactRow}>
              <p style={S.contactLabel}>Location</p>
              <p style={S.contactValue}>{personal.location}</p>
            </div>
          )}
          {personal?.website && (
            <div style={S.contactRow}>
              <p style={S.contactLabel}>Website</p>
              <p style={S.contactValue}>{personal.website}</p>
            </div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div style={S.sidebarSection}>
            <h2 style={S.sidebarSectionTitle}>Skills</h2>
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

        {/* Languages */}
        {languages.length > 0 && (
          <div style={S.sidebarSection}>
            <h2 style={S.sidebarSectionTitle}>Languages</h2>
            {languages.map((lang) => (
              <p key={lang.id} style={S.sidebarParagraph}>
                {lang.name} — {lang.proficiency}
              </p>
            ))}
          </div>
        )}

        {/* Certifications (sidebar) */}
        {certifications.length > 0 && (
          <div style={S.sidebarSection}>
            <h2 style={S.sidebarSectionTitle}>Certifications</h2>
            {certifications.map((item) => (
              <div key={item.id} style={{ marginBottom: "6px" }}>
                <p style={{ ...S.contactValue, fontWeight: 700 }}>
                  {item.name}
                </p>
                <p style={S.contactLabel}>
                  {[item.issuer, item.date].filter(Boolean).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        )}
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
            {experience.map((item) => (
              <div key={item.id} style={S.item}>
                <div style={S.itemHeader}>
                  <div>
                    <p style={S.itemTitle}>{item.title || "Role Title"}</p>
                    <p style={S.itemCompany}>
                      {[item.company, item.location].filter(Boolean).join(" · ") || "Company"}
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
                <p style={S.itemTitle}>{item.name || "Project"}</p>
                <p style={{ ...S.itemCompany, fontStyle: "normal" }}>{item.url}</p>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section style={S.section}>
            <h2 style={S.sectionTitle}>Education</h2>
            {education.map((item) => (
              <div key={item.id} style={S.compactItem}>
                <div style={S.itemHeader}>
                  <div>
                    <p style={S.itemTitle}>{item.school || "School"}</p>
                    <p style={S.itemCompany}>
                      {[item.degree, item.fieldOfStudy].filter(Boolean).join(", ") || "Degree"}
                    </p>
                  </div>
                  <p style={S.date}>{range(item.startDate, item.endDate)}</p>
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

export default SidebarTemplate;
