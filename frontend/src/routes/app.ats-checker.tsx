import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Upload, AlertTriangle, Check, FileText } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/ats-checker")({
  head: () => ({ meta: [{ title: "ATS Checker — Lumina" }] }),
  component: ATSPage,
});

function ATSPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Audit"
        title="ATS Score Checker"
        description="See how applicant tracking systems read your resume and get fixes line by line."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score gauge */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft text-center">
          <ShieldCheck className="size-6 mx-auto mb-3 text-primary" />
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Overall ATS Score
          </p>
          <div className="relative my-6 size-44 mx-auto">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle cx="50" cy="50" r="42" stroke="var(--muted)" strokeWidth="8" fill="none" />
              <circle
                cx="50" cy="50" r="42"
                stroke="url(#g)" strokeWidth="8" fill="none" strokeLinecap="round"
                strokeDasharray={`${(94 / 100) * 264} 264`}
              />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold tracking-tight">94</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>
          <p className="text-sm font-semibold text-emerald-600">Excellent</p>
          <p className="text-[11px] text-muted-foreground mt-1">Top 4% of resumes</p>
        </div>

        {/* Checks */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-bold mb-5">Audit results</h3>
          <div className="space-y-3">
            {[
              { ok: true, label: "Standard section headings", note: "Education, Experience, Skills detected." },
              { ok: true, label: "Machine-readable fonts", note: "Inter @ 11pt." },
              { ok: true, label: "No tables or images blocking parser" },
              { ok: false, label: "Missing 2 industry keywords", note: "Add: Kubernetes, Stakeholder Management." },
              { ok: false, label: "Date format inconsistency", note: '"Jan 2021" vs "2018 - 2021" — normalize.' },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30">
                <div className={`size-6 shrink-0 rounded-md flex items-center justify-center ${c.ok ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}`}>
                  {c.ok ? <Check className="size-3.5" /> : <AlertTriangle className="size-3.5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold">{c.label}</p>
                  {c.note && <p className="text-xs text-muted-foreground mt-0.5">{c.note}</p>}
                </div>
                {!c.ok && (
                  <button className="text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary/15 px-2.5 py-1 rounded-md">
                    Fix
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload */}
      <div className="mt-6 rounded-2xl border-2 border-dashed border-border bg-card/30 p-10 text-center hover:border-primary/40 transition-colors">
        <div className="size-12 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center mb-3">
          <Upload className="size-5" />
        </div>
        <p className="text-sm font-semibold">Upload another resume to audit</p>
        <p className="text-xs text-muted-foreground mt-1">PDF or DOCX · up to 10 MB</p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold hover:bg-muted transition-colors">
          <FileText className="size-3.5" /> Choose file
        </button>
      </div>
    </div>
  );
}
