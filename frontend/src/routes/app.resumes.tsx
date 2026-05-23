import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Plus, MoreHorizontal, FileText, Download, Copy } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { authFetch } from "@/lib/auth";
import { error as logError } from "@/lib/logger";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/app/resumes")({
  head: () => ({ meta: [{ title: "My Resumes — Lumina" }] }),
  component: ResumesPage,
});

type ResumeRecord = {
  key: string;
  sections?: {
    title?: string;
    personalInfo?: {
      fullName?: string;
      jobTitle?: string;
    };
  };
  updatedAt?: string;
  createdAt?: string;
};

const fallbackResumes = [
  { key: "demo-1", name: "Senior Product Designer", role: "Stripe", updated: "2m ago", score: 94, color: "from-primary/20 to-secondary/10" },
  { key: "demo-2", name: "Staff Engineer", role: "Vercel", updated: "1h ago", score: 88, color: "from-secondary/20 to-accent/10" },
  { key: "demo-3", name: "Design Lead", role: "Figma", updated: "Yesterday", score: 91, color: "from-accent/20 to-primary/10" },
  { key: "demo-4", name: "Product Manager", role: "Linear", updated: "3 days ago", score: 76, color: "from-primary/15 to-secondary/15" },
  { key: "demo-5", name: "UX Researcher", role: "Notion", updated: "1 week ago", score: 82, color: "from-secondary/15 to-accent/15" },
];

function ResumesPage() {
  const navigate = useNavigate();
  const [drafts, setDrafts] = useState<ResumeRecord[]>([]);

  const handleCreateDraft = async () => {
    try {
      const res = await authFetch("/api/resumes", {
        method: "POST",
      });

      if (res.status === 401) {
        navigate({ to: "/login", replace: true });
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to create draft");
      }

      const draft = await res.json();
      const id = draft.id || draft.resumeId || draft.key;
      navigate({ to: "/app/builder", search: { id, mode: "create" } });
    } catch (error) {
      logError("Failed to create draft", {
        message: error instanceof Error ? error.message : String(error),
      });
    }
  };

  useEffect(() => {
    const loadDrafts = async () => {
      try {
        const response = await authFetch("/api/resumes");

        if (response.status === 401) {
          navigate({ to: "/login", replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load drafts");
        }

        const payload = await response.json();
        setDrafts(Array.isArray(payload?.resumes) ? payload.resumes : Array.isArray(payload?.drafts) ? payload.drafts : []);
      } catch (error) {
        logError("Failed to load drafts", {
          message: error instanceof Error ? error.message : String(error),
        });
      }
    };

    loadDrafts();
  }, [navigate]);

  const cards = drafts.length
    ? drafts.map((draft, index) => {
        const sections = draft.sections ?? {};
        const name = sections.title || sections.personalInfo?.fullName || "Untitled Resume";
        const role = sections.personalInfo?.jobTitle || "Resume draft";
        const score = 75 + (index % 5) * 3;

        return {
          key: draft.key,
          name,
          role,
          updated: draft.updatedAt ? new Date(draft.updatedAt).toLocaleDateString() : "Recently updated",
          score,
          color: ["from-primary/20 to-secondary/10", "from-secondary/20 to-accent/10", "from-accent/20 to-primary/10"][index % 3],
        };
      })
    : fallbackResumes;

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Library"
        title="My Resumes"
        description="All your versions in one place. Duplicate, rename, or export instantly."
        actions={
          <button onClick={handleCreateDraft} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all">
            <Plus className="size-4" /> New resume
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* New card */}
        <button onClick={handleCreateDraft} className="group rounded-2xl border-2 border-dashed border-border bg-card/30 aspect-[3/4] flex flex-col items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all text-left">
          <div className="size-12 rounded-2xl bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-3 transition-colors">
            <Plus className="size-5" />
          </div>
          <p className="text-sm font-semibold">Create new resume</p>
          <p className="text-[11px] mt-1">Start from a template or blank</p>
        </button>

        {cards.map((r) => (
          <div key={r.key} className="group rounded-2xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1">
            <div className={`aspect-[3/4] relative bg-gradient-to-br ${r.color} p-5 flex flex-col`}>
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/60 bg-card/80 backdrop-blur px-2 py-1 rounded-md">
                  ATS {r.score}
                </span>
                <button className="size-7 rounded-md bg-card/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>

              {/* Mini preview */}
              <div className="mt-auto bg-white rounded-md shadow-soft p-3 transform group-hover:scale-105 transition-transform">
                <div className="h-2 w-2/3 bg-slate-900 rounded mb-1.5" />
                <div className="h-1 w-1/2 bg-slate-300 rounded mb-3" />
                <div className="space-y-1">
                  <div className="h-1 w-full bg-slate-200 rounded" />
                  <div className="h-1 w-full bg-slate-100 rounded" />
                  <div className="h-1 w-3/4 bg-slate-100 rounded" />
                </div>
                <div className="mt-2 h-1.5 w-12 bg-slate-900 rounded" />
                <div className="mt-1 space-y-1">
                  <div className="h-1 w-full bg-slate-100 rounded" />
                  <div className="h-1 w-2/3 bg-slate-100 rounded" />
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-bold truncate">{r.name}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-muted-foreground truncate">Targeting · {r.role}</p>
                <p className="text-[11px] text-muted-foreground">{r.updated}</p>
              </div>
              <div className="mt-3 flex gap-1.5">
                <Link to="/app/builder" search={r.key.startsWith("demo-") ? undefined : { id: r.key, mode: "edit" }} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 text-primary px-2 py-1.5 text-[11px] font-bold hover:bg-primary/15 transition-colors">
                  <FileText className="size-3" /> Edit
                </Link>
                <button className="size-7 rounded-lg border border-border hover:bg-muted flex items-center justify-center">
                  <Copy className="size-3" />
                </button>
                <button className="size-7 rounded-lg border border-border hover:bg-muted flex items-center justify-center">
                  <Download className="size-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
