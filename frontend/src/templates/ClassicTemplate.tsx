import React from "react";
import type { PersonalInfo, ResumeData } from "@/types/resume";

const joinParts = (items: Array<string | undefined>) => items.filter(Boolean).join(" · ");

const range = (startDate?: string, endDate?: string) =>
  [startDate, endDate].filter(Boolean).join(" - ");

const S: Record<string, React.CSSProperties> = {
  root: {
    width: "794px",
    minHeight: "1123px",
    boxSizing: "border-box",
    background: "#ffffff",
    color: "#111827",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflow: "hidden",
  },
  header: {
    height: "52px",
    background: "#2563eb",
    padding: "0px 48px",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "24px",
  },
  name: {
    margin: "0px",
    fontSize: "26px",
    lineHeight: "32px",
    fontWeight: 800,
    color: "#ffffff",
  },
  jobTitle: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "18px",
    fontWeight: 700,
    color: "#bfdbfe",
    textAlign: "right",
  },
  contact: {
    padding: "12px 48px 11px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "11px",
    lineHeight: "15px",
    color: "#6b7280",
    boxSizing: "border-box",
  },
  body: {
    padding: "32px 48px",
    boxSizing: "border-box",
  },
  section: {
    marginBottom: "22px",
  },
  sectionTitle: {
    margin: "0px 0px 12px",
    paddingBottom: "5px",
    borderBottom: "1.5px solid #2563eb",
    fontSize: "10px",
    lineHeight: "13px",
    fontWeight: 800,
    letterSpacing: "1px",
    textTransform: "uppercase",
    color: "#2563eb",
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
    gap: "16px",
    alignItems: "baseline",
  },
  itemTitle: {
    margin: "0px",
    fontSize: "14px",
    lineHeight: "18px",
    fontWeight: 800,
    color: "#111827",
  },
  itemMeta: {
    margin: "2px 0px 0px",
    fontSize: "11px",
    lineHeight: "15px",
    fontWeight: 700,
    color: "#4b5563",
  },
  date: {
    margin: "0px",
    fontSize: "10px",
    lineHeight: "15px",
    color: "#6b7280",
    whiteSpace: "nowrap",
  },
  description: {
    margin: "6px 0px 0px",
    fontSize: "12px",
    lineHeight: "19px",
    color: "#374151",
  },
  pills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "7px",
  },
  pill: {
    background: "#eff6ff",
    color: "#1d4ed8",
    border: "1px solid #bfdbfe",
    fontSize: "11px",
    lineHeight: "14px",
    padding: "3px 9px",
    borderRadius: "4px",
    fontWeight: 700,
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    marginTop: "2px",
  },
  compactItem: {
    marginBottom: "10px",
  },
};

const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      <header style={S.header}>
        <h1 style={S.name}>{personal?.fullName ?? "Your Name"}</h1>
        <p style={S.jobTitle}>{personal?.jobTitle ?? "Professional Title"}</p>
      </header>

      <div style={S.contact}>
        {joinParts([personal?.email, personal?.phone, personal?.location, personal?.website])}
      </div>

      <main style={S.body}>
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
                    <p style={S.itemMeta}>
                      {joinParts([item.company, item.location]) || "Company"}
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
                <p style={S.itemMeta}>{item.url}</p>
                <p style={S.description}>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section style={S.section}>
            <h2 style={S.sectionTitle}>Skills</h2>
            <div style={S.pills}>
              {skills.map((sk) => {
                Math.min(100, Math.max(0, sk.level ?? 80));

                return (
                  <span key={sk.id} style={S.pill}>
                    {sk.name}
                  </span>
                );
              })}
            </div>
          </section>
        )}

        <div style={S.bottomGrid}>
          <div>
            {education.length > 0 && (
              <section style={S.section}>
                <h2 style={S.sectionTitle}>Education</h2>
                {education.map((item) => (
                  <div key={item.id} style={S.compactItem}>
                    <div style={S.itemHeader}>
                      <div>
                        <p style={S.itemTitle}>{item.school || "School"}</p>
                        <p style={S.itemMeta}>
                          {joinParts([item.degree, item.fieldOfStudy]) || "Degree"}
                        </p>
                      </div>
                      <p style={S.date}>{range(item.startDate, item.endDate)}</p>
                    </div>
                    <p style={S.description}>{item.description}</p>
                  </div>
                ))}
              </section>
            )}
          </div>

          <div>
            {certifications.length > 0 && (
              <section style={S.section}>
                <h2 style={S.sectionTitle}>Certifications</h2>
                {certifications.map((item) => (
                  <div key={item.id} style={S.compactItem}>
                    <p style={S.itemTitle}>{item.name || "Certification"}</p>
                    <p style={S.itemMeta}>{joinParts([item.issuer, item.date])}</p>
                  </div>
                ))}
              </section>
            )}

            {languages.length > 0 && (
              <section style={S.section}>
                <h2 style={S.sectionTitle}>Languages</h2>
                {languages.map((item) => (
                  <p key={item.id} style={S.paragraph}>
                    <strong>{item.name}</strong> {item.proficiency}
                  </p>
                ))}
              </section>
            )}
          </div>
        </div>
      </main>
    </article>
  );
};

export default ClassicTemplate;
