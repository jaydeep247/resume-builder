import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Wand2, FileSearch, ShieldCheck, MessageSquareText, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/ai-tools")({
  head: () => ({ meta: [{ title: "AI Tools — Lumina" }] }),
  component: AIToolsPage,
});

const tools = [
  { icon: Wand2, name: "Resume Optimizer", desc: "Rewrite full resume to match a specific role and seniority level.", tag: "Most used" },
  { icon: Sparkles, name: "Bullet Enhancer", desc: "Turn flat bullets into impact-driven, metric-rich statements.", tag: null },
  { icon: ShieldCheck, name: "ATS Score Checker", desc: "Audit your resume against 12+ tracking systems instantly.", tag: null },
  { icon: FileSearch, name: "Job Description Matcher", desc: "Paste a JD, get keyword gaps and a tailored rewrite.", tag: "New" },
  { icon: MessageSquareText, name: "Summary Generator", desc: "Craft a punchy 3-line summary from your experience.", tag: null },
  { icon: Sparkles, name: "Cover Letter Composer", desc: "Generate a personalized cover letter in your voice.", tag: null },
];

function AIToolsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="AI Suite"
        title="Your AI writing co-pilot"
        description="Grammarly-style suggestions, JD matching, and a floating assistant for every section."
      />

      {/* Featured prompt box */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-6 lg:p-8 mb-8 shadow-soft">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest mb-3">
              <Sparkles className="size-3" /> AI Optimizer
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Paste a job description, get a tailored resume
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-xl">
              Lumina compares your resume to the JD, highlights gaps, and rewrites bullets in your voice.
            </p>
          </div>
          <div className="w-full lg:w-[420px]">
            <textarea
              rows={5}
              placeholder="Paste a job description here..."
              className="w-full rounded-xl bg-card border border-border px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
            />
            <button className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all">
              Run optimization <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((t) => (
          <button key={t.name} className="text-left rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 group">
            <div className="flex items-start justify-between mb-4">
              <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-gradient-brand group-hover:text-white transition-all">
                <t.icon className="size-5" />
              </div>
              {t.tag && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {t.tag}
                </span>
              )}
            </div>
            <h3 className="text-base font-bold mb-1.5">{t.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
            <p className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:gap-2 transition-all">
              Launch tool <ArrowRight className="size-3.5" />
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
