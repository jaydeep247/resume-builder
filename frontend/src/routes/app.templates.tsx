import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Check, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/templates")({
  head: () => ({ meta: [{ title: "Templates — Lumina" }] }),
  component: TemplatesPage,
});

const categories = ["All", "Minimal", "Modern", "Creative", "Executive", "Tech", "Academic"];
const templates = [
  { name: "Apex", category: "Modern", pro: false, accent: "var(--primary)" },
  { name: "Monolith", category: "Minimal", pro: false, accent: "var(--foreground)" },
  { name: "Aurora", category: "Creative", pro: true, accent: "var(--secondary)" },
  { name: "Quantum", category: "Tech", pro: false, accent: "var(--accent)" },
  { name: "Executive", category: "Executive", pro: true, accent: "var(--foreground)" },
  { name: "Atlas", category: "Modern", pro: false, accent: "var(--primary)" },
  { name: "Prism", category: "Creative", pro: true, accent: "var(--secondary)" },
  { name: "Scholar", category: "Academic", pro: false, accent: "var(--accent)" },
];

function TemplatesPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Gallery"
        title="Pick your template"
        description="Every template is hand-tuned for ATS parsing and visual hierarchy. Switch any time without losing content."
      />

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c, i) => (
            <button
              key={c}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                i === 0
                  ? "bg-foreground text-background"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 h-9 px-3 rounded-lg bg-card border border-border w-full md:w-64">
          <Search className="size-4 text-muted-foreground" />
          <input
            placeholder="Search templates..."
            className="bg-transparent text-sm w-full outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {templates.map((t) => (
          <div key={t.name} className="group rounded-2xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1">
            <div className="aspect-[3/4] bg-muted/40 p-5 relative overflow-hidden">
              {t.pro && (
                <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest bg-gradient-brand text-white px-2 py-1 rounded-full">
                  <Crown className="size-3" /> Pro
                </span>
              )}
              <div className="absolute inset-5 bg-white rounded-md shadow-soft p-4 group-hover:scale-105 transition-transform duration-500">
                <div className="h-2 w-2/3 mb-1.5 rounded" style={{ background: t.accent }} />
                <div className="h-1 w-1/2 bg-slate-300 rounded" />
                <div className="mt-4 h-px w-full" style={{ background: t.accent, opacity: 0.4 }} />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="col-span-1 space-y-1">
                    <div className="h-1 w-full bg-slate-200 rounded" />
                    <div className="h-1 w-2/3 bg-slate-100 rounded" />
                    <div className="h-1.5 w-12 rounded mt-2" style={{ background: t.accent }} />
                    <div className="h-1 w-full bg-slate-100 rounded" />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <div className="h-1.5 w-16 rounded" style={{ background: t.accent, opacity: 0.7 }} />
                    <div className="h-1 w-full bg-slate-200 rounded" />
                    <div className="h-1 w-full bg-slate-100 rounded" />
                    <div className="h-1 w-3/4 bg-slate-100 rounded" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold">{t.name}</p>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {t.category}
                </span>
              </div>
              <Link to="/app/builder" className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 text-primary px-3 py-2 text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                <Check className="size-3.5" /> Use template
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
