import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles, Wand2, FileSearch, ShieldCheck, MessageSquareText,
  ArrowRight, Loader2, Check, Copy, ChevronDown, ChevronUp, Mail
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  matchJobDescriptionAI,
  type JobMatchResult,
} from "@/lib/ai";
import { authFetch } from "@/lib/auth";

export const Route = createFileRoute("/app/ai-tools")({
  head: () => ({ meta: [{ title: "AI Tools — Lumina" }] }),
  component: AIToolsPage,
});

const tools = [
  { icon: Wand2,             name: "Resume Optimizer",        desc: "Rewrite full resume to match a specific role and seniority level.",     tag: "Most used", href: "/app/optimizer" },
  { icon: Sparkles,          name: "Bullet Enhancer",         desc: "Turn flat bullets into impact-driven, metric-rich statements.",          tag: null,        href: "/app/builder"  },
  { icon: ShieldCheck,       name: "ATS Score Checker",       desc: "Audit your resume against 12+ tracking systems instantly.",              tag: null,        href: "/app/ats-checker" },
  { icon: FileSearch,        name: "Job Description Matcher", desc: "Paste a JD, get keyword gaps and a tailored rewrite.",                  tag: "New",       href: null            },
  { icon: MessageSquareText, name: "Summary Generator",       desc: "Craft a punchy 3-line summary from your experience.",                   tag: null,        href: "/app/builder"  },
  { icon: Mail,              name: "Cover Letter Composer",   desc: "Generate a personalized cover letter in your voice.",                   tag: null,        href: "/app/cover-letter" },
];

function AIToolsPage() {
  const navigate = useNavigate();
  const [jd, setJd]           = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState<JobMatchResult | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [showBullets, setShowBullets] = useState(false);
  const [copied, setCopied]   = useState<string | null>(null);

  const handleMatch = async () => {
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

      const match = await matchJobDescriptionAI({
        resumeData: latest ?? {},
        jobDescription: jd,
      });
      setResult(match);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Job match failed");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const matchScore  = result?.matchScore ?? 0;
  const matchColor  = matchScore >= 75 ? "text-emerald-600" : matchScore >= 50 ? "text-amber-600" : "text-red-600";
  const barColor    = matchScore >= 75 ? "bg-emerald-500" : matchScore >= 50 ? "bg-amber-400" : "bg-red-500";

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="AI Suite"
        title="Your AI writing co-pilot"
        description="Grammarly-style suggestions, JD matching, and a floating assistant for every section."
      />

      {/* Featured — Job Description Matcher */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-6 lg:p-8 mb-8 shadow-soft">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest mb-3">
              <Sparkles className="size-3" /> AI Job Matcher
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
              id="jd-textarea"
              rows={5}
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste a job description here…"
              className="w-full rounded-xl bg-card border border-border px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
            />
            {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
            <button
              id="run-job-match"
              onClick={handleMatch}
              disabled={loading}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark disabled:opacity-60 transition-all"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
              {loading ? "Analyzing…" : "Run optimization"}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && !loading && (
          <div className="mt-8 border-t border-border pt-8 space-y-6">
            {/* Score row */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Match Score</p>
                <div className="flex items-baseline gap-2">
                  <span className={`text-4xl font-extrabold ${matchColor}`}>{matchScore}</span>
                  <span className="text-muted-foreground text-sm">/ 100</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${matchColor} bg-muted`}>{result.matchGrade}</span>
                </div>
                <div className="h-2 mt-3 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full rounded-full ${barColor} transition-all duration-700`} style={{ width: `${matchScore}%` }} />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{result.summary}</p>
              </div>

              {/* Keywords */}
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">✅ Matched</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.matchedKeywords.map((kw) => (
                      <span key={kw} className="text-[10px] bg-emerald-500/10 text-emerald-700 border border-emerald-200/50 px-2 py-0.5 rounded-full">{kw}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">❌ Missing</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingKeywords.map((kw) => (
                      <span key={kw} className="text-[10px] bg-red-500/10 text-red-600 border border-red-200/50 px-2 py-0.5 rounded-full">{kw}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Rewritten bullets */}
            {result.rewrittenBullets.length > 0 && (
              <div>
                <button
                  onClick={() => setShowBullets(!showBullets)}
                  className="flex items-center gap-2 text-sm font-bold text-primary mb-3"
                >
                  {showBullets ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                  {showBullets ? "Hide" : "Show"} {result.rewrittenBullets.length} rewritten bullets
                </button>
                {showBullets && (
                  <div className="space-y-4">
                    {result.rewrittenBullets.map((b, i) => (
                      <div key={i} className="rounded-xl bg-muted/30 border border-border p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-primary">{b.section} — {b.company}</span>
                          <div className="flex flex-wrap gap-1">
                            {b.keywordsAdded.map((kw) => (
                              <span key={kw} className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">{kw}</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground line-through mb-2">{b.original}</p>
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-medium flex-1">{b.rewritten}</p>
                          <button onClick={() => copyText(b.rewritten, `b-${i}`)} className="shrink-0 text-muted-foreground hover:text-primary transition-colors">
                            {copied === `b-${i}` ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Suggested skills */}
            {result.suggestedSkills.length > 0 && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Add to your Skills section</p>
                <div className="flex flex-wrap gap-1.5">
                  {result.suggestedSkills.map((s) => (
                    <span key={s} className="text-xs bg-secondary/10 text-secondary-foreground border border-border px-2.5 py-1 rounded-full font-medium">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tool cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((t) => {
          const card = (
            <div className="text-left rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 group cursor-pointer">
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
            </div>
          );

          return t.href ? (
            <Link key={t.name} to={t.href as any}>{card}</Link>
          ) : (
            <div key={t.name} onClick={() => document.getElementById("jd-textarea")?.focus()}>
              {card}
            </div>
          );
        })}
      </div>
    </div>
  );
}
