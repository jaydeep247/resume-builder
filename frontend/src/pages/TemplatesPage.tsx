import React, { useMemo, useState } from "react";
import { TEMPLATE_META_LIST, type TemplateCategory } from "@/templates/registry";

const tabs: Array<"" | TemplateCategory> = [
  "",
  "Minimal",
  "Modern",
  "Creative",
  "Executive",
  "Tech",
  "Academic",
];

const S: Record<string, React.CSSProperties> = {
  page: {
    padding: "32px",
    background: "#f8fafc",
    minHeight: "100vh",
    color: "#0f172a",
    fontFamily: "Inter, Arial, sans-serif",
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    alignItems: "end",
    marginBottom: "24px",
  },
  title: {
    margin: "0px",
    fontSize: "30px",
    lineHeight: "36px",
    fontWeight: 800,
  },
  subtitle: {
    margin: "6px 0px 0px",
    fontSize: "14px",
    lineHeight: "20px",
    color: "#64748b",
  },
  search: {
    width: "260px",
    height: "38px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "0px 12px",
    fontSize: "14px",
    outline: "none",
    background: "#ffffff",
  },
  tabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "24px",
  },
  tab: {
    border: "1px solid #cbd5e1",
    borderRadius: "999px",
    background: "#ffffff",
    color: "#475569",
    padding: "8px 13px",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  tabActive: {
    border: "1px solid #0f172a",
    borderRadius: "999px",
    background: "#0f172a",
    color: "#ffffff",
    padding: "8px 13px",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0px, 1fr))",
    gap: "18px",
  },
  card: {
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#ffffff",
    overflow: "hidden",
    cursor: "pointer",
  },
  thumb: {
    height: "210px",
    background: "#f1f5f9",
    padding: "16px",
  },
  body: {
    padding: "16px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    marginBottom: "8px",
  },
  label: {
    margin: "0px",
    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 800,
  },
  badge: {
    border: "1px solid #cbd5e1",
    borderRadius: "999px",
    padding: "3px 7px",
    fontSize: "10px",
    lineHeight: "12px",
    fontWeight: 800,
    color: "#475569",
    background: "#ffffff",
  },
  description: {
    margin: "0px 0px 12px",
    fontSize: "12px",
    lineHeight: "18px",
    color: "#64748b",
  },
  badges: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    minHeight: "21px",
    marginBottom: "14px",
  },
  button: {
    width: "100%",
    height: "36px",
    border: "0px",
    borderRadius: "8px",
    background: "#0f172a",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 800,
    cursor: "pointer",
  },
  empty: {
    gridColumn: "1 / -1",
    padding: "42px",
    textAlign: "center",
    color: "#64748b",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
  },
};

function TemplateThumbnail({ accentColor }: { accentColor: string }) {
  return (
    <svg viewBox="0 0 220 280" width="100%" height="100%" role="img" aria-label="Template preview">
      <rect x="18" y="12" width="184" height="256" rx="6" fill="#ffffff" />
      <rect x="38" y="34" width="92" height="10" rx="3" fill={accentColor} />
      <rect x="38" y="52" width="62" height="5" rx="2" fill="#cbd5e1" />
      <rect x="38" y="78" width="144" height="2" rx="1" fill={accentColor} opacity="0.45" />
      <rect x="38" y="104" width="48" height="7" rx="2" fill={accentColor} opacity="0.85" />
      <rect x="38" y="122" width="144" height="5" rx="2" fill="#cbd5e1" />
      <rect x="38" y="136" width="124" height="5" rx="2" fill="#e2e8f0" />
      <rect x="38" y="158" width="48" height="7" rx="2" fill={accentColor} opacity="0.85" />
      <rect x="38" y="176" width="144" height="5" rx="2" fill="#cbd5e1" />
      <rect x="38" y="190" width="112" height="5" rx="2" fill="#e2e8f0" />
      <rect x="38" y="226" width="42" height="12" rx="6" fill={accentColor} opacity="0.22" />
      <rect x="88" y="226" width="46" height="12" rx="6" fill={accentColor} opacity="0.22" />
      <rect x="142" y="226" width="40" height="12" rx="6" fill={accentColor} opacity="0.22" />
    </svg>
  );
}

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<"" | TemplateCategory>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const navigate = (to: string) => {
    window.location.href = to;
  };

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return TEMPLATE_META_LIST.filter((template) => {
      const categoryMatch = activeCategory === "" || template.category === activeCategory;
      const searchMatch =
        normalizedQuery.length === 0 ||
        template.label.toLowerCase().includes(normalizedQuery) ||
        template.description.toLowerCase().includes(normalizedQuery);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main style={S.page}>
      <div style={S.top}>
        <div>
          <h1 style={S.title}>Pick your template</h1>
          <p style={S.subtitle}>Choose a Lumina layout and start building from live preview.</p>
        </div>
        <input
          style={S.search}
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search templates..."
        />
      </div>

      <div style={S.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab || "All"}
            type="button"
            style={activeCategory === tab ? S.tabActive : S.tab}
            onClick={() => setActiveCategory(tab)}
          >
            {tab || "All"}
          </button>
        ))}
      </div>

      <section style={S.grid}>
        {filteredTemplates.map((template) => {
          const isHighlighted = selectedId === template.id || hoveredId === template.id;

          return (
            <article
              key={template.id}
              style={{
                ...S.card,
                border: isHighlighted
                  ? `2px solid ${template.accentColor}`
                  : "1px solid #e2e8f0",
              }}
              onMouseEnter={() => setHoveredId(template.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedId(template.id)}
            >
              <div style={S.thumb}>
                <TemplateThumbnail accentColor={template.accentColor} />
              </div>
              <div style={S.body}>
                <div style={S.row}>
                  <p style={S.label}>{template.label}</p>
                  <span style={S.badge}>{template.category}</span>
                </div>
                <p style={S.description}>{template.description}</p>
                <div style={S.badges}>
                  {template.atsSafe && <span style={S.badge}>ATS Safe</span>}
                  {template.isPro && <span style={S.badge}>PRO</span>}
                </div>
                <button
                  type="button"
                  style={{ ...S.button, background: template.accentColor }}
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate(`/app/builder?template=${template.id}&mode=create`);
                  }}
                >
                  Use template
                </button>
              </div>
            </article>
          );
        })}
        {filteredTemplates.length === 0 && <div style={S.empty}>No templates found.</div>}
      </section>
    </main>
  );
}
