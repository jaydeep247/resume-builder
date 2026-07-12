import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Wand2, Loader2, Check, Copy, ChevronDown, ChevronUp,
  ArrowRight, Sparkles, Target
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { optimizeResumeAI, type OptimizeResult } from "@/lib/ai";
import { authFetch } from "@/lib/auth";

// @ts-ignore - The generator will update the types shortly
export const Route = createFileRoute("/app/optimizer")({
  head: () => ({ meta: [{ title: "Resume Optimizer — Lumina" }] }),
  component: OptimizerPage,
});

const SENIORITY_OPTIONS = ["intern", "junior", "mid-level", "senior", "lead", "staff", "principal", "executive"] as const;
type Seniority = typeof SENIORITY_OPTIONS[number];

function OptimizerPage() {
  const [jd, setJd]             = useState("");
  const [seniority, setSeniority] = useState<Seniority>("senior");
  const [loading, setLoading]   = useState(false);
  const [result, setResult]     = useState<OptimizeResult | null>(null);
  const [error, setError]       = useState<string | null>(null);
  const [openBullet, setOpenBullet] = useState<number | null>(null);
  const [copied, setCopied]     = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!jd.trim() || jd.trim().length < 50) {
      setError("Please paste a job description (at least 50 characters).");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const listRes = await authFetch("/api/resumes?limit=1");
      const resumes = listRes.ok ? await listRes.json() : [];
      const latest  = Array.isArray(resumes) ? resumes[0] : null;

      const opt = await optimizeResumeAI({
        resumeData: latest ?? {},
        jobDescription: jd,
        seniority,
      });
      setResult(opt);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Optimization failed");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const scoreDelta = result ? result.optimizedScore - result.overallScore : 0;

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Optimize"
        title="Resume Optimizer"
        description="Paste a job description and get a fully rewritten resume tailored to the role."
      />

      {/* Input panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">
            Job Description
          </label>
          <textarea
            id="optimizer-jd"
            rows={8}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the full job description here — the more detail, the better the optimization…"
            className="w-full rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
          />
          {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-3">
              Target Seniority
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SENIORITY_OPTIONS.map((s) => (
                <button
                  key={s}
                  id={`seniority-${s}`}
                  onClick={() => setSeniority(s)}
                  className={`text-xs font-semibold py-2 px-3 rounded-lg border capitalize transition-colors ${
                    seniority === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            id="run-optimizer"
            onClick={handleOptimize}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark disabled:opacity-60 transition-all"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
            {loading ? "Optimizing…" : "Optimize Resume"}
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-border bg-card p-20 text-center">
          <Loader2 className="size-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-base font-semibold">AI is optimizing your resume…</p>
          <p className="text-sm text-muted-foreground mt-1">This may take 10-20 seconds</p>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-6">
          {/* Score banner */}
          <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-6 shadow-soft flex flex-col sm:flex-row gap-6 items-center">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Before</p>
                <p className="text-4xl font-extrabold mt-1">{result.overallScore}</p>
              </div>
              <ArrowRight className="size-5 text-muted-foreground" />
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">After</p>
                <p className="text-4xl font-extrabold mt-1 text-primary">{result.optimizedScore}</p>
              </div>
              {scoreDelta > 0 && (
                <span className="text-sm font-bold text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full">
                  +{scoreDelta} points
                </span>
              )}
            </div>
            <div className="flex-1 text-sm text-muted-foreground">{result.optimizationSummary}</div>
          </div>

          {/* Keywords integrated */}
          {result.keywordsIntegrated.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 mb-3">
                <Target className="size-4 text-primary" />
                <h3 className="text-sm font-bold">Keywords integrated</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.keywordsIntegrated.map((kw) => (
                  <span key={kw} className="text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full font-medium">{kw}</span>
                ))}
              </div>
            </div>
          )}

          {/* Optimized summary */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="size-4 text-primary" /> Optimized Summary
              </h3>
              <button onClick={() => copyText(result.optimizedSummary, "summary")} className="text-muted-foreground hover:text-primary transition-colors">
                {copied === "summary" ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
              </button>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{result.optimizedSummary}</p>
          </div>

          {/* Optimized experience bullets */}
          {result.optimizedExperience.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="text-sm font-bold mb-4">Optimized Experience Bullets</h3>
              <div className="space-y-3">
                {result.optimizedExperience.map((exp, i) => (
                  <div key={i} className="rounded-xl border border-border overflow-hidden">
                    <button
                      onClick={() => setOpenBullet(openBullet === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/20 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold">{exp.company}</span>
                        <div className="flex flex-wrap gap-1">
                          {exp.keywordsAdded.map((kw) => (
                            <span key={kw} className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">{kw}</span>
                          ))}
                        </div>
                      </div>
                      {openBullet === i ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
                    </button>

                    {openBullet === i && (
                      <div className="px-5 py-4 space-y-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Before</p>
                          <p className="text-sm text-muted-foreground line-through">{exp.originalDescription}</p>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">After</p>
                            <button onClick={() => copyText(exp.optimizedDescription, `exp-${i}`)} className="text-muted-foreground hover:text-primary transition-colors">
                              {copied === `exp-${i}` ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                            </button>
                          </div>
                          <p className="text-sm font-medium">{exp.optimizedDescription}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested skills */}
          {result.suggestedSkillsToAdd.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="text-sm font-bold mb-3">Add these skills to your profile</h3>
              <div className="flex flex-wrap gap-1.5">
                {result.suggestedSkillsToAdd.map((s) => (
                  <span key={s} className="text-xs bg-secondary/10 text-secondary-foreground border border-border px-2.5 py-1 rounded-full font-medium">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
