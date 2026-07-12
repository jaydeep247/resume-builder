import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail, Sparkles, Download, Loader2, RefreshCw, Copy, Check
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { generateCoverLetterAI } from "@/lib/ai";
import { authFetch } from "@/lib/auth";

export const Route = createFileRoute("/app/cover-letter")({
  head: () => ({ meta: [{ title: "Cover Letter — Lumina" }] }),
  component: CoverLetterPage,
});

type Tone = "formal" | "friendly" | "bold";

function CoverLetterPage() {
  const [targetRole, setTargetRole]       = useState("");
  const [targetCompany, setTargetCompany] = useState("");
  const [hiringManager, setHiringManager] = useState("");
  const [tone, setTone]                   = useState<Tone>("friendly");
  const [letter, setLetter]               = useState<string | null>(null);
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState<string | null>(null);
  const [copied, setCopied]               = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  const handleGenerate = async () => {
    if (!targetRole.trim() || !targetCompany.trim()) {
      setError("Please enter both a target role and company name.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      // Load user's most recent resume for context
      const listRes  = await authFetch("/api/resumes?limit=1");
      const resumes  = listRes.ok ? await listRes.json() : [];
      const latest   = Array.isArray(resumes) ? resumes[0] : null;

      const personalInfo   = latest?.personalInfo   ?? {};
      const workExperience = latest?.workExperience ?? [];

      const { letter: generated } = await generateCoverLetterAI({
        personalInfo,
        workExperience,
        targetRole: targetRole.trim(),
        targetCompany: targetCompany.trim(),
        hiringManager: hiringManager.trim() || undefined,
        tone,
      });

      setLetter(generated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate cover letter");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!letter) return;
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!letter) return;
    const blob = new Blob([letter], { type: "text/plain" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `cover-letter-${targetCompany.replace(/\s+/g, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const paragraphs = letter ? letter.split(/\n\n+/).filter(Boolean) : null;

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Compose"
        title="AI Cover Letter"
        description="Generate a personalized cover letter in your voice in under 30 seconds."
        actions={
          letter && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-muted transition-colors"
              >
                {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all"
              >
                <Download className="size-4" /> Export
              </button>
            </div>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Mail className="size-4 text-primary" /> Target role
            </h3>
            <div className="space-y-3">
              <Field
                id="cl-company"
                label="Company"
                placeholder="e.g. Stripe"
                value={targetCompany}
                onChange={setTargetCompany}
              />
              <Field
                id="cl-role"
                label="Role"
                placeholder="e.g. Senior Product Designer"
                value={targetRole}
                onChange={setTargetRole}
              />
              <Field
                id="cl-hiring-manager"
                label="Hiring manager (optional)"
                placeholder="e.g. Dr. Sarah Chen"
                value={hiringManager}
                onChange={setHiringManager}
              />

              {/* Tone picker */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1.5">
                  Tone
                </label>
                <div className="flex gap-1.5">
                  {(["formal", "friendly", "bold"] as Tone[]).map((t) => (
                    <button
                      key={t}
                      id={`tone-${t}`}
                      onClick={() => setTone(t)}
                      className={`flex-1 text-xs font-semibold py-2 rounded-lg border capitalize transition-colors ${
                        tone === t
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border bg-card hover:bg-muted"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <p className="mt-3 text-xs text-red-600">{error}</p>
            )}

            <button
              id="generate-cover-letter"
              onClick={handleGenerate}
              disabled={loading}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background px-4 py-2.5 text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              {loading ? "Generating…" : "Generate letter"}
            </button>

            {letter && (
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="mt-2 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCw className="size-3" /> Regenerate
              </button>
            )}
          </div>
        </div>

        {/* Letter preview */}
        <div className="lg:col-span-3 rounded-2xl border border-border bg-white text-slate-900 p-10 shadow-soft min-h-[600px]">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <Loader2 className="size-10 animate-spin text-primary mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-500">AI is composing your letter…</p>
              </div>
            </div>
          ) : paragraphs ? (
            <>
              <p className="text-xs text-slate-500">{today}</p>
              {hiringManager && (
                <p className="mt-6 text-sm">
                  {hiringManager}<br />{targetCompany}
                </p>
              )}
              <p className="mt-6 text-sm font-semibold">
                Dear {hiringManager ? hiringManager.split(" ").at(-1) : "Hiring Manager"},
              </p>
              {paragraphs.map((para, i) => (
                <p key={i} className="mt-4 text-sm leading-relaxed text-slate-700">{para}</p>
              ))}
              <p className="mt-6 text-sm">Warm regards,<br /><span className="font-semibold">[Your Name]</span></p>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              <div className="text-center">
                <Mail className="size-12 text-slate-200 mx-auto mb-3" />
                <p className="text-sm font-medium">Your cover letter will appear here</p>
                <p className="text-xs text-slate-300 mt-1">Fill in the fields and click Generate</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  id, label, placeholder, value, onChange,
}: {
  id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
      />
    </div>
  );
}
