import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Check, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { TEMPLATE_CATALOG, type TemplateId } from "@/components/templates";
import { TemplateThumbnail } from "@/components/TemplateThumbnail";

export const Route = createFileRoute("/app/templates")({
  head: () => ({ meta: [{ title: "Templates — Lumina" }] }),
  component: TemplatesPage,
});

const categories = ["All", "Minimal", "Modern", "Creative", "Executive", "Tech", "Academic"];
const templates = TEMPLATE_CATALOG;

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
          <div
            key={t.id}
            className="group rounded-2xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1"
          >
            <div className="aspect-[3/4] bg-muted/40 relative overflow-hidden">
              {t.pro && (
                <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest bg-gradient-brand text-white px-2 py-1 rounded-full">
                  <Crown className="size-3" /> Pro
                </span>
              )}
              <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500 origin-center">
                <TemplateThumbnail id={t.id} accentColor={t.accent} />
              </div>
            </div>
            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold">{t.name}</p>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {t.category}
                </span>
              </div>
              <p className="mb-3 text-[11px] leading-5 text-muted-foreground">{t.description}</p>
              <Link
                to="/app/builder"
                search={{ template: t.id as TemplateId, mode: "create" }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 text-primary px-3 py-2 text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Check className="size-3.5" /> Use template
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
