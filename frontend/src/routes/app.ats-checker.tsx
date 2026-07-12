import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Database,
  FileText,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  checkATSScoreAI,
  checkATSScoreUploadAI,
  type ATSResult,
} from "@/lib/ai";
import { authFetch } from "@/lib/auth";

export const Route = createFileRoute("/app/ats-checker")({
  head: () => ({ meta: [{ title: "ATS Checker - Lumina" }] }),
  component: ATSPage,
});

type GradeColor = { ring: string; text: string };
type ResumeSource = "platform" | "upload";

function gradeColors(score: number): GradeColor {
  if (score >= 80) return { ring: "var(--primary)", text: "text-emerald-600" };
  if (score >= 60) return { ring: "var(--secondary)", text: "text-amber-600" };
  return { ring: "#ef4444", text: "text-red-600" };
}

function getResumesFromPayload(payload: unknown) {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === "object") {
    const shaped = payload as { resumes?: unknown; drafts?: unknown };
    if (Array.isArray(shaped.resumes)) return shaped.resumes;
    if (Array.isArray(shaped.drafts)) return shaped.drafts;
  }
  return [];
}

function ATSPage() {
  const [result, setResult] = useState<ATSResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [jd, setJd] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [source, setSource] = useState<ResumeSource>("platform");
  const [file, setFile] = useState<File | null>(null);
  const [checkedName, setCheckedName] = useState<string | null>(null);

  const runCheck = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      if (source === "upload") {
        if (!file)
          throw new Error(
            "Upload a resume file before checking the ATS score.",
          );

        const ats = await checkATSScoreUploadAI({
          file,
          jobDescription: jd.trim() || undefined,
        });
        setCheckedName(ats.fileName || file.name);
        setResult(ats);
        return;
      }

      const listRes = await authFetch("/api/resumes?limit=1");
      const payload = listRes.ok ? await listRes.json() : null;
      const latest = getResumesFromPayload(payload)[0] ?? null;

      if (!latest) {
        throw new Error(
          "Create or save a resume first, or switch to Upload resume.",
        );
      }

      const ats = await checkATSScoreAI({
        resumeData: latest,
        jobDescription: jd.trim() || undefined,
      });

      const name =
        latest && typeof latest === "object"
          ? (latest as { title?: string; name?: string }).title ||
            (latest as { name?: string }).name
          : null;
      setCheckedName(name || "Latest platform resume");
      setResult(ats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ATS check failed");
    } finally {
      setLoading(false);
    }
  }, [file, jd, source]);

  const score = result?.score ?? 0;
  const colors = gradeColors(score);
  const checks = result?.checks ?? [];
  const displayChecks = showAll ? checks : checks.slice(0, 5);

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Audit"
        title="ATS Score Checker"
        description="Upload any resume or use your platform resume, then check how applicant tracking systems read it."
        actions={
          <button
            id="run-ats-check"
            onClick={runCheck}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark disabled:opacity-60 transition-all"
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <ShieldCheck className="size-4" />
            )}
            {loading ? "Checking..." : "Check ATS Score"}
          </button>
        }
      />

      <div className="mb-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-border bg-card p-5 shadow-soft">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Resume source
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setSource("platform");
                setResult(null);
                setCheckedName(null);
              }}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-all ${source === "platform" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/30 hover:bg-muted"}`}
            >
              <Database className="size-4" />
              Platform resume
            </button>
            <button
              type="button"
              onClick={() => {
                setSource("upload");
                setResult(null);
                setCheckedName(null);
              }}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-all ${source === "upload" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/30 hover:bg-muted"}`}
            >
              <UploadCloud className="size-4" />
              Upload resume
            </button>
          </div>

          {source === "upload" ? (
            <div className="mt-4">
              <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 px-4 py-6 text-center hover:border-primary/60 hover:bg-primary/5 transition-all">
                <UploadCloud className="mb-2 size-7 text-primary" />
                <span className="text-sm font-semibold">
                  Upload PDF, DOCX, TXT, or MD
                </span>
                <span className="mt-1 text-xs text-muted-foreground">
                  Max 6 MB
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown"
                  className="hidden"
                  onChange={(event) => {
                    setFile(event.target.files?.[0] ?? null);
                    setResult(null);
                    setCheckedName(null);
                  }}
                />
              </label>
              {file && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2 text-sm">
                  <span className="truncate font-medium">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setResult(null);
                      setCheckedName(null);
                    }}
                    className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Remove uploaded resume"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">
                    Use your latest saved platform resume
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Save your resume in the builder, then run the ATS check
                    here.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-border bg-card p-5 shadow-soft">
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Job description (optional)
          </label>
          <textarea
            rows={source === "upload" ? 8 : 7}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the job description here for keyword-matched ATS analysis..."
            className="w-full rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm outline-none transition-all resize-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!result && !loading && (
        <div className="rounded-lg border-2 border-dashed border-border bg-card/30 p-16 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShieldCheck className="size-7" />
          </div>
          <p className="text-base font-semibold">No analysis yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a platform resume or upload a file, then click "Check ATS
            Score".
          </p>
        </div>
      )}

      {loading && (
        <div className="rounded-lg border border-border bg-card p-20 text-center">
          <Loader2 className="mx-auto mb-4 size-10 animate-spin text-primary" />
          <p className="text-sm font-semibold text-muted-foreground">
            AI is auditing your resume...
          </p>
        </div>
      )}

      {result && !loading && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-8 text-center shadow-soft">
            <ShieldCheck className="mx-auto mb-3 size-6 text-primary" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              Overall ATS Score
            </p>
            {checkedName && (
              <p className="mt-2 truncate text-xs text-muted-foreground">
                {checkedName}
              </p>
            )}
            <div className="relative mx-auto my-6 size-44">
              <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="var(--muted)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke={colors.ring}
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${(score / 100) * 264} 264`}
                  style={{ transition: "stroke-dasharray 0.8s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold tracking-tight">
                  {score}
                </span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
            </div>
            <p className={`text-sm font-bold ${colors.text}`}>{result.grade}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {result.percentile}
            </p>

            <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-border pt-4">
              <Sparkles className="size-3 text-muted-foreground" />
              <span className="font-mono text-[10px] text-muted-foreground">
                {result.tokensUsed.toLocaleString()} tokens used
              </span>
            </div>

            {result.missingKeywords.length > 0 && (
              <div className="mt-4 border-t border-border pt-4 text-left">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Missing keywords
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {result.missingKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md border border-amber-200/50 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-700"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-lg border border-border bg-card p-6 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-bold">Audit results</h3>
                <button
                  onClick={runCheck}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <RefreshCw className="size-3" /> Re-run
                </button>
              </div>
              <div className="space-y-3">
                {displayChecks.map((c, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg bg-muted/30 p-3"
                  >
                    <div
                      className={`flex size-6 shrink-0 items-center justify-center rounded-md ${c.ok ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}`}
                    >
                      {c.ok ? (
                        <Check className="size-3.5" />
                      ) : (
                        <AlertTriangle className="size-3.5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{c.label}</p>
                      {c.note && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {c.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {checks.length > 5 && (
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="mt-4 flex w-full items-center justify-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  {showAll ? (
                    <>
                      <ChevronUp className="size-3.5" /> Show less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-3.5" /> Show all{" "}
                      {checks.length} checks
                    </>
                  )}
                </button>
              )}
            </div>

            {result.improvements.length > 0 && (
              <div className="rounded-lg border border-border bg-card p-6 shadow-soft">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold">
                  <Sparkles className="size-4 text-primary" /> Suggested
                  improvements
                </h3>
                <ul className="space-y-2">
                  {result.improvements.map((imp, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <FileText className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
