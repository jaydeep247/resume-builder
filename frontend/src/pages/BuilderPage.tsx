import React, { useMemo, useState } from "react";
import PreviewPanel from "@/components/PreviewPanel";
import { usePrintResume } from "@/hooks/usePrintResume";
import { SAMPLE_DATA, type ResumeData, type TemplateId } from "@/types/resume";

type BuilderMode = "create" | "edit";

const templateIds: TemplateId[] = [
  "classic",
  "sidebar",
  "modern",
  "minimal",
  "creative",
  "executive",
  "nova",
  "pulse",
  "prism",
  "slate",
  "ember",
  "zenith",
];

const sections = [
  "Personal Info",
  "Summary",
  "Experience",
  "Education",
  "Skills",
  "Projects",
  "Certifications",
  "Languages",
];

const S: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#f8fafc",
    color: "#0f172a",
    fontFamily: "Inter, Arial, sans-serif",
  },
  left: {
    width: "240px",
    borderRight: "1px solid #e2e8f0",
    background: "#ffffff",
    padding: "20px",
    boxSizing: "border-box",
  },
  center: {
    flex: 1,
    minWidth: "0px",
    padding: "24px",
    boxSizing: "border-box",
  },
  right: {
    width: "390px",
    borderLeft: "1px solid #e2e8f0",
    background: "#eef2f7",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    margin: "0px",
    fontSize: "24px",
    lineHeight: "30px",
    fontWeight: 800,
  },
  badge: {
    border: "1px solid #cbd5e1",
    borderRadius: "999px",
    padding: "6px 10px",
    fontSize: "11px",
    lineHeight: "13px",
    fontWeight: 800,
    color: "#475569",
    background: "#ffffff",
  },
  save: {
    height: "38px",
    border: "0px",
    borderRadius: "8px",
    padding: "0px 16px",
    background: "#0f172a",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 800,
    cursor: "pointer",
  },
  eyebrow: {
    margin: "0px 0px 14px",
    fontSize: "11px",
    lineHeight: "14px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#64748b",
    fontWeight: 900,
  },
  sectionButton: {
    width: "100%",
    minHeight: "38px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#334155",
    textAlign: "left",
    padding: "0px 12px",
    marginBottom: "8px",
    fontSize: "13px",
    fontWeight: 800,
    cursor: "grab",
  },
  sectionButtonActive: {
    width: "100%",
    minHeight: "38px",
    border: "1px solid #0f172a",
    borderRadius: "8px",
    background: "#0f172a",
    color: "#ffffff",
    textAlign: "left",
    padding: "0px 12px",
    marginBottom: "8px",
    fontSize: "13px",
    fontWeight: 800,
    cursor: "grab",
  },
  panel: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "22px",
    boxSizing: "border-box",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "11px",
    lineHeight: "14px",
    fontWeight: 900,
    color: "#64748b",
    textTransform: "uppercase",
  },
  input: {
    height: "38px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "0px 11px",
    fontSize: "14px",
    outline: "none",
    background: "#ffffff",
  },
  textarea: {
    minHeight: "140px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "11px",
    fontSize: "14px",
    lineHeight: "20px",
    outline: "none",
    resize: "vertical",
    background: "#ffffff",
  },
  muted: {
    margin: "0px",
    fontSize: "13px",
    lineHeight: "20px",
    color: "#64748b",
  },
  previewTop: {
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0px 14px",
    borderBottom: "1px solid #e2e8f0",
    background: "#ffffff",
    boxSizing: "border-box",
  },
  previewBody: {
    flex: 1,
    overflow: "auto",
    padding: "16px",
    boxSizing: "border-box",
  },
  printBar: {
    padding: "14px",
    borderTop: "1px solid #e2e8f0",
    background: "#ffffff",
    boxSizing: "border-box",
  },
  printButton: {
    width: "100%",
    height: "40px",
    border: "0px",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 900,
    cursor: "pointer",
  },
};

function useSearchParams(): URLSearchParams {
  return useMemo(() => new URLSearchParams(window.location.search), []);
}

function isTemplateId(value: string | null): value is TemplateId {
  return templateIds.includes(value as TemplateId);
}

function getMode(value: string | null): BuilderMode {
  return value === "edit" ? "edit" : "create";
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label style={S.field}>
      <span style={S.label}>{label}</span>
      <input style={S.input} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export default function BuilderPage() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");
  const templateId = isTemplateId(templateParam) ? templateParam : "classic";
  const mode = getMode(searchParams.get("mode"));
  const id = searchParams.get("id");

  const [resumeData, setResumeData] = useState<ResumeData>(SAMPLE_DATA);
  const [selectedTemplateId] = useState<TemplateId>(templateId ?? "classic");
  const [activeSection, setActiveSection] = useState("Personal Info");
  const { previewRef, handlePrint } = usePrintResume();

  const updatePersonal = (field: keyof ResumeData["personal"], value: string) => {
    setResumeData((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [field]: value,
      },
    }));
  };

  return (
    <main style={S.page}>
      <aside style={S.left}>
        <p style={S.eyebrow}>Editor Sections</p>
        {sections.map((section) => (
          <button
            key={section}
            type="button"
            draggable
            style={activeSection === section ? S.sectionButtonActive : S.sectionButton}
            onClick={() => setActiveSection(section)}
          >
            {section}
          </button>
        ))}
      </aside>

      <section style={S.center}>
        <div style={S.top}>
          <div>
            <h1 style={S.title}>{activeSection}</h1>
            <p style={S.muted}>Template: {selectedTemplateId}</p>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={S.badge}>{mode === "create" ? "Draft" : "Ready"}</span>
            {id && <span style={S.badge}>ID {id}</span>}
            <button type="button" style={S.save}>
              Save
            </button>
          </div>
        </div>

        <div style={S.panel}>
          {activeSection === "Personal Info" && (
            <div style={S.grid}>
              <Field
                label="Full Name"
                value={resumeData.personal.fullName}
                onChange={(value) => updatePersonal("fullName", value)}
              />
              <Field
                label="Job Title"
                value={resumeData.personal.jobTitle}
                onChange={(value) => updatePersonal("jobTitle", value)}
              />
              <Field
                label="Email"
                value={resumeData.personal.email}
                onChange={(value) => updatePersonal("email", value)}
              />
              <Field
                label="Phone"
                value={resumeData.personal.phone}
                onChange={(value) => updatePersonal("phone", value)}
              />
              <Field
                label="Location"
                value={resumeData.personal.location}
                onChange={(value) => updatePersonal("location", value)}
              />
              <Field
                label="Website"
                value={resumeData.personal.website}
                onChange={(value) => updatePersonal("website", value)}
              />
            </div>
          )}

          {activeSection === "Summary" && (
            <label style={S.field}>
              <span style={S.label}>Professional Summary</span>
              <textarea
                style={S.textarea}
                value={resumeData.summary}
                onChange={(event) =>
                  setResumeData((current) => ({ ...current, summary: event.target.value }))
                }
              />
            </label>
          )}

          {activeSection !== "Personal Info" && activeSection !== "Summary" && (
            <p style={S.muted}>
              {activeSection} editing is wired into the resume data model and ready for detailed
              repeatable fields.
            </p>
          )}
        </div>
      </section>

      <aside style={S.right}>
        <div style={S.previewTop}>
          <span style={S.eyebrow}>Live Preview</span>
          <span style={S.badge}>390px panel</span>
        </div>
        <div style={S.previewBody}>
          <PreviewPanel
            templateId={selectedTemplateId}
            data={resumeData}
            previewRef={previewRef}
          />
        </div>
        <div style={S.printBar}>
          <button type="button" style={S.printButton} onClick={handlePrint}>
            Download PDF
          </button>
        </div>
      </aside>
    </main>
  );
}
