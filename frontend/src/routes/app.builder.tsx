import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Languages,
  Plus,
  GripVertical,
  ChevronDown,
  Sparkles,
  Download,
  ZoomIn,
  ZoomOut,
  Palette,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/app/builder")({
  head: () => ({ meta: [{ title: "Resume Builder — Lumina" }] }),
  component: BuilderPage,
});

const sections = [
  { id: "personal", label: "Personal Info", icon: User, done: true },
  { id: "summary", label: "Summary", icon: Sparkles, done: true },
  { id: "experience", label: "Work Experience", icon: Briefcase, done: true, count: 3 },
  { id: "education", label: "Education", icon: GraduationCap, count: 2 },
  { id: "skills", label: "Skills", icon: Wrench, count: 14 },
  { id: "projects", label: "Projects", icon: FolderGit2, count: 4 },
  { id: "certs", label: "Certifications", icon: Award },
  { id: "languages", label: "Languages", icon: Languages },
];

function BuilderPage() {
  const [active, setActive] = useState("experience");

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Section nav */}
      <aside className="w-72 shrink-0 border-r border-border bg-card overflow-y-auto p-5 hidden md:block">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Editor Sections
          </h3>
          <button className="size-6 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground">
            <Plus className="size-3.5" />
          </button>
        </div>
        <div className="space-y-1.5">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all group ${
                  isActive
                    ? "bg-primary/10 ring-1 ring-primary/20"
                    : "hover:bg-muted"
                }`}
              >
                <GripVertical className="size-3.5 text-muted-foreground/40 group-hover:text-muted-foreground" />
                <s.icon className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`flex-1 text-sm font-medium ${isActive ? "text-primary" : ""}`}>
                  {s.label}
                </span>
                {s.count && (
                  <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                    {s.count}
                  </span>
                )}
                {s.done && !s.count && (
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="size-4 text-primary" />
            <span className="text-xs font-bold">ATS Score</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-primary">94</span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
          <div className="h-1.5 mt-2 rounded-full bg-background overflow-hidden">
            <div className="h-full w-[94%] bg-gradient-brand" />
          </div>
          <p className="text-[11px] text-muted-foreground mt-2">Excellent. 2 minor suggestions.</p>
        </div>
      </aside>

      {/* Editor */}
      <section className="flex-1 min-w-0 overflow-y-auto bg-muted/30">
        <div className="max-w-2xl mx-auto p-8 lg:p-12 space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-primary">Editing</p>
              <h1 className="text-2xl font-extrabold tracking-tight mt-1">Work Experience</h1>
            </div>
            <button className="text-xs font-semibold text-primary inline-flex items-center gap-1">
              <Plus className="size-3.5" /> Add item
            </button>
          </div>

          {/* Card 1 */}
          <div className="bg-card border border-border rounded-2xl shadow-soft overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <GripVertical className="size-4 text-muted-foreground/40 cursor-grab" />
                <div>
                  <p className="text-sm font-bold">Senior Product Designer</p>
                  <p className="text-xs text-muted-foreground">Metasphere Digital · 2021 — Present</p>
                </div>
              </div>
              <ChevronDown className="size-4 text-muted-foreground" />
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Title" value="Senior Product Designer" />
                <Field label="Company" value="Metasphere Digital" />
                <Field label="Start" value="Jan 2021" />
                <Field label="End" value="Present" />
              </div>
              <div>
                <div className="flex justify-between items-end mb-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Description
                  </label>
                  <button className="inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary/15 px-2 py-1 rounded-md transition-colors">
                    <Sparkles className="size-3" /> AI Improve
                  </button>
                </div>
                <textarea
                  rows={4}
                  defaultValue="Led the design system migration for 40+ engineering teams, increasing shipping velocity by 30% and reducing visual debt across 12 product surfaces."
                  className="w-full rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm leading-relaxed resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Card 2 collapsed */}
          <div className="bg-card border border-border rounded-2xl shadow-soft">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <GripVertical className="size-4 text-muted-foreground/40 cursor-grab" />
                <div>
                  <p className="text-sm font-bold">Visual Designer</p>
                  <p className="text-xs text-muted-foreground">Hyperline · 2018 — 2021</p>
                </div>
              </div>
              <ChevronDown className="size-4 text-muted-foreground rotate-[-90deg]" />
            </div>
          </div>

          {/* Empty add */}
          <button className="w-full rounded-2xl border-2 border-dashed border-border bg-card/30 py-8 text-sm font-medium text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all">
            + Add experience item
            <span className="block text-[10px] mt-1 text-muted-foreground/60">Drag & drop to reorder</span>
          </button>
        </div>
      </section>

      {/* Live preview */}
      <aside className="hidden xl:flex w-[480px] shrink-0 flex-col border-l border-border bg-muted/40">
        <div className="h-12 flex items-center justify-between px-5 border-b border-border bg-card">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Live Preview
          </span>
          <div className="flex items-center gap-1">
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center"><ZoomOut className="size-3.5" /></button>
            <span className="text-[11px] font-mono text-muted-foreground px-2">100%</span>
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center"><ZoomIn className="size-3.5" /></button>
            <div className="w-px h-4 bg-border mx-1" />
            <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center"><Palette className="size-3.5" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex justify-center">
          <div className="w-full aspect-[1/1.414] bg-white text-slate-900 shadow-elevated rounded-sm p-8">
            <div className="border-b-2 border-slate-900 pb-4 mb-6">
              <h2 className="text-xl font-extrabold tracking-tight">Jordan Alexander</h2>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1 font-mono">
                London · jordan@email.com · linkedin.com/in/jordan
              </p>
            </div>
            <section className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-2">Summary</h3>
              <p className="text-[10px] leading-relaxed text-slate-700">
                Senior designer with 8+ years building enterprise SaaS. Specialized in design systems and accessibility.
              </p>
            </section>
            <section className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-3">Experience</h3>
              <div className="mb-3">
                <div className="flex justify-between">
                  <span className="text-[11px] font-bold">Senior Product Designer</span>
                  <span className="text-[9px] text-slate-500 italic">2021 — Present</span>
                </div>
                <p className="text-[10px] text-slate-500">Metasphere Digital</p>
                <p className="text-[10px] text-slate-700 leading-snug mt-1">
                  Led design system migration for 40+ teams. Increased velocity 30%.
                </p>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-[11px] font-bold">Visual Designer</span>
                  <span className="text-[9px] text-slate-500 italic">2018 — 2021</span>
                </div>
                <p className="text-[10px] text-slate-500">Hyperline</p>
              </div>
            </section>
            <section>
              <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-2">Skills</h3>
              <div className="flex flex-wrap gap-1">
                {["Figma", "Design Systems", "React", "Tailwind", "Accessibility", "Prototyping"].map((s) => (
                  <span key={s} className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded">{s}</span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="p-4 border-t border-border bg-card">
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all">
            <Download className="size-4" /> Download PDF
          </button>
        </div>
      </aside>

      {/* Floating AI assistant */}
      <div className="fixed bottom-6 right-6 z-40 hidden lg:block">
        <button className="group h-12 rounded-full bg-foreground text-background shadow-elevated px-4 inline-flex items-center gap-2.5 hover:scale-105 transition-transform">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-semibold">Ask AI assistant</span>
        </button>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        defaultValue={value}
        className="mt-1.5 w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
      />
    </div>
  );
}
