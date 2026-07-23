import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Plus, FileText, Download, Copy, Trash2, Pencil, Search,
  MoreHorizontal, Clock, ShieldCheck, Loader2, AlertTriangle,
  FolderOpen, X, Check,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ResumeCardThumbnail } from "@/components/ResumeCardThumbnail";
import { authFetch } from "@/lib/auth";
import { error as logError } from "@/lib/logger";
import { useEffect, useState, useRef } from "react";
import type { ResumeData } from "@/types/resume";

export const Route = createFileRoute("/app/resumes")({
  head: () => ({ meta: [{ title: "My Resumes — Lumina" }] }),
  component: ResumesPage,
});

// ─── Types ────────────────────────────────────────────────────────────────────

type ResumeRecord = {
  key: string;
  id?: string;
  resumeId?: string;
  sections?: {
    title?: string;
    personalInfo?: { fullName?: string; jobTitle?: string; email?: string; phone?: string; location?: string; website?: string };
    summary?: string;
    workExperience?: Array<{ title?: string; company?: string; startDate?: string; endDate?: string; description?: string }>;
    education?: Array<{ school?: string; degree?: string; field?: string; startDate?: string; endDate?: string; description?: string }>;
    skills?: string[];
    projects?: Array<{ projectName?: string; role?: string; technologies?: string; description?: string }>;
    certifications?: Array<{ certificationName?: string; issuer?: string; issueDate?: string }>;
    languages?: Array<{ language?: string; proficiency?: string }>;
  };
  updatedAt?: string;
  createdAt?: string;
};

// ─── Convert API record → ResumeData for template rendering ──────────────────

function normalizeToResumeData(draft: ResumeRecord): ResumeData {
  const s = draft.sections ?? {};
  const pi = s.personalInfo ?? {};
  return {
    personal: {
      fullName:  pi.fullName  ?? "",
      jobTitle:  pi.jobTitle  ?? "",
      email:     pi.email     ?? "",
      phone:     pi.phone     ?? "",
      location:  pi.location  ?? "",
      website:   pi.website   ?? "",
    },
    summary: typeof s.summary === "string" ? s.summary : "",
    experience: (s.workExperience ?? []).map((e, i) => ({
      id: `exp-${i}`,
      company:   e.company   ?? "",
      title:     e.title     ?? "",
      startDate: e.startDate ?? "",
      endDate:   e.endDate   ?? "",
      location:  "",
      description: e.description ?? "",
    })),
    education: (s.education ?? []).map((e, i) => ({
      id: `edu-${i}`,
      school:      e.school  ?? "",
      degree:      e.degree  ?? "",
      fieldOfStudy: e.field  ?? "",
      startDate:   e.startDate ?? "",
      endDate:     e.endDate   ?? "",
      description: e.description ?? "",
    })),
    skills: (Array.isArray(s.skills) ? s.skills : []).filter(Boolean).map((name, i) => ({ id: `sk-${i}`, name, level: 80 })),
    projects: (s.projects ?? []).map((p, i) => ({
      id: `proj-${i}`,
      name: p.projectName ?? "",
      description: [p.role, p.technologies, p.description].filter(Boolean).join(" · "),
      url: "",
    })),
    certifications: (s.certifications ?? []).map((c, i) => ({
      id: `cert-${i}`,
      name:   c.certificationName ?? "",
      issuer: c.issuer    ?? "",
      date:   c.issueDate ?? "",
    })),
    languages: (s.languages ?? []).map((l, i) => ({
      id: `lang-${i}`,
      name:        l.language    ?? "",
      proficiency: l.proficiency ?? "",
    })),
  };
}

// Helper: does a record have enough real content to skip SAMPLE_DATA?
function hasContent(draft: ResumeRecord): boolean {
  const s = draft.sections;
  if (!s) return false;
  return Boolean(
    s.personalInfo?.fullName ||
    s.personalInfo?.jobTitle ||
    s.summary ||
    (s.workExperience ?? []).some(e => e.title || e.company) ||
    (s.skills ?? []).some(Boolean)
  );
}


type ResumeCard = {
  key: string;
  name: string;
  role: string;
  updated: string;
  color: string;
  colorIdx: number;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const COLORS = [
  "from-blue-500/20 to-violet-500/10",
  "from-violet-500/20 to-pink-500/10",
  "from-emerald-500/20 to-cyan-500/10",
  "from-amber-500/20 to-orange-500/10",
  "from-pink-500/20 to-rose-500/10",
];

const ACCENT_DOTS = [
  "bg-blue-400",
  "bg-violet-400",
  "bg-emerald-400",
  "bg-amber-400",
  "bg-pink-400",
];

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

function toCard(draft: ResumeRecord, idx: number): ResumeCard {
  const sections = draft.sections ?? {};
  const name = sections.title || sections.personalInfo?.fullName || "Untitled Resume";
  const role = sections.personalInfo?.jobTitle || "Resume draft";
  const updated = draft.updatedAt ? timeAgo(draft.updatedAt) : "Recently";
  return {
    key: draft.key,
    name,
    role,
    updated,
    color: COLORS[idx % COLORS.length],
    colorIdx: idx % COLORS.length,
  };
}

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-muted/60 ${className}`} />;
}

// ─── Confirm dialog ───────────────────────────────────────────────────────────

function ConfirmDialog({
  title,
  message,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl shadow-elevated p-6 w-full max-w-sm mx-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="size-9 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
            <AlertTriangle className="size-4 text-red-500" />
          </div>
          <div>
            <h3 className="text-sm font-bold">{title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{message}</p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Rename inline ────────────────────────────────────────────────────────────

function RenameInput({
  initial,
  onSave,
  onCancel,
}: {
  initial: string;
  onSave: (v: string) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); ref.current?.select(); }, []);

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSave(value.trim() || initial); }}
      className="flex items-center gap-1"
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 text-sm font-bold bg-transparent border-b border-primary outline-none py-0.5 min-w-0"
        onKeyDown={(e) => e.key === "Escape" && onCancel()}
      />
      <button type="submit" className="size-6 flex items-center justify-center text-emerald-600 hover:text-emerald-700">
        <Check className="size-3.5" />
      </button>
      <button type="button" onClick={onCancel} className="size-6 flex items-center justify-center text-muted-foreground hover:text-foreground">
        <X className="size-3.5" />
      </button>
    </form>
  );
}

// ─── Dropdown menu ────────────────────────────────────────────────────────────

function CardMenu({
  resumeKey,
  onRename,
  onDuplicate,
  onDelete,
}: {
  resumeKey: string;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={(e) => { e.stopPropagation(); setOpen((p) => !p); }}
        className="size-7 rounded-md bg-card/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-card"
        title="More options"
      >
        <MoreHorizontal className="size-4" />
      </button>
      {open && (
        <div className="absolute right-0 top-8 z-20 w-40 rounded-xl border border-border bg-card shadow-elevated py-1.5 text-sm">
          <button
            onClick={() => { setOpen(false); onRename(); }}
            className="flex items-center gap-2.5 w-full px-3 py-2 hover:bg-muted transition-colors text-left"
          >
            <Pencil className="size-3.5 text-muted-foreground" /> Rename
          </button>
          <button
            onClick={() => { setOpen(false); onDuplicate(); }}
            className="flex items-center gap-2.5 w-full px-3 py-2 hover:bg-muted transition-colors text-left"
          >
            <Copy className="size-3.5 text-muted-foreground" /> Duplicate
          </button>
          <div className="h-px bg-border my-1" />
          <button
            onClick={() => { setOpen(false); onDelete(); }}
            className="flex items-center gap-2.5 w-full px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors text-left"
          >
            <Trash2 className="size-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

function ResumesPage() {
  const navigate = useNavigate();
  const [drafts, setDrafts] = useState<ResumeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [duplicating, setDuplicating] = useState<string | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [renamingKey, setRenamingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // ── Load ──────────────────────────────────────────────────────────────────

  const loadDrafts = async () => {
    try {
      const res = await authFetch("/api/resumes");
      if (res.status === 401) { navigate({ to: "/login", replace: true }); return; }
      if (!res.ok) throw new Error("Failed to load");
      const payload = await res.json();
      const list: ResumeRecord[] = Array.isArray(payload?.resumes)
        ? payload.resumes
        : Array.isArray(payload?.drafts)
        ? payload.drafts
        : [];
      setDrafts(list);
    } catch (err) {
      logError("Failed to load resumes", { message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadDrafts(); }, []);

  // ── Toast ─────────────────────────────────────────────────────────────────

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // ── Create ────────────────────────────────────────────────────────────────

  const handleCreate = async () => {
    setCreating(true);
    try {
      const res = await authFetch("/api/resumes", { method: "POST" });
      if (res.status === 401) { navigate({ to: "/login", replace: true }); return; }
      if (!res.ok) throw new Error("Failed to create");
      const draft = await res.json();
      const id = draft.id || draft.resumeId || draft.key;
      navigate({ to: "/app/builder", search: { id, mode: "create" } });
    } catch (err) {
      logError("Failed to create resume", { message: err instanceof Error ? err.message : String(err) });
    } finally {
      setCreating(false);
    }
  };

  // ── Delete ────────────────────────────────────────────────────────────────

  const handleDelete = async (key: string) => {
    setDeletingKey(key);
    setConfirmKey(null);
    try {
      const res = await authFetch(`/api/resumes/${key}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setDrafts((prev) => prev.filter((d) => d.key !== key));
      showToast("Resume deleted");
    } catch (err) {
      logError("Failed to delete resume", { message: err instanceof Error ? err.message : String(err) });
      showToast("Failed to delete resume");
    } finally {
      setDeletingKey(null);
    }
  };

  // ── Duplicate ─────────────────────────────────────────────────────────────

  const handleDuplicate = async (key: string) => {
    setDuplicating(key);
    try {
      const res = await authFetch(`/api/resumes/${key}/duplicate`, { method: "POST" });
      if (!res.ok) throw new Error("Failed to duplicate");
      const copy = await res.json();
      setDrafts((prev) => [copy, ...prev]);
      showToast("Resume duplicated");
    } catch (err) {
      logError("Failed to duplicate resume", { message: err instanceof Error ? err.message : String(err) });
      showToast("Failed to duplicate resume");
    } finally {
      setDuplicating(null);
    }
  };

  // ── Rename ────────────────────────────────────────────────────────────────

  const handleRename = async (key: string, newTitle: string) => {
    setRenamingKey(null);
    try {
      const res = await authFetch(`/api/resumes/${key}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: newTitle }),
      });
      if (!res.ok) throw new Error("Failed to rename");
      setDrafts((prev) =>
        prev.map((d) =>
          d.key === key
            ? { ...d, sections: { ...d.sections, title: newTitle } }
            : d
        )
      );
      showToast("Resume renamed");
    } catch (err) {
      logError("Failed to rename resume", { message: err instanceof Error ? err.message : String(err) });
    }
  };

  // ── Filter ────────────────────────────────────────────────────────────────

  const cards = drafts
    .map((d, i) => toCard(d, i))
    .filter((c) =>
      !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase())
    );

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto min-h-screen">

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-card border border-border rounded-xl shadow-elevated px-4 py-3 text-sm font-medium animate-in slide-in-from-bottom-2">
          <Check className="size-4 text-emerald-500" /> {toast}
        </div>
      )}

      {/* Confirm dialog */}
      {confirmKey && (
        <ConfirmDialog
          title="Delete resume?"
          message="This action cannot be undone. The resume will be permanently removed."
          onConfirm={() => handleDelete(confirmKey)}
          onCancel={() => setConfirmKey(null)}
        />
      )}

      <PageHeader
        eyebrow="Library"
        title="My Resumes"
        description="All your versions in one place. Edit, duplicate, rename, or delete anytime."
        actions={
          <button
            onClick={handleCreate}
            disabled={creating}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all disabled:opacity-60"
          >
            {creating ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            New resume
          </button>
        }
      />

      {/* Search bar */}
      {drafts.length > 0 && (
        <div className="relative mb-6 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search resumes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="size-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

        {/* New card */}
        <button
          onClick={handleCreate}
          disabled={creating}
          className="group rounded-2xl border-2 border-dashed border-border bg-card/30 aspect-[3/4] flex flex-col items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all disabled:opacity-50"
        >
          <div className="size-14 rounded-2xl bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-3 transition-colors">
            {creating ? <Loader2 className="size-6 animate-spin" /> : <Plus className="size-6" />}
          </div>
          <p className="text-sm font-semibold">Create new resume</p>
          <p className="text-[11px] mt-1 opacity-70">Start from a template or blank</p>
        </button>

        {/* Loading skeletons */}
        {loading &&
          [1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden">
              <Skeleton className="aspect-[3/4]" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <div className="flex gap-1.5 mt-3">
                  <Skeleton className="h-7 flex-1 rounded-lg" />
                  <Skeleton className="h-7 w-7 rounded-lg" />
                  <Skeleton className="h-7 w-7 rounded-lg" />
                </div>
              </div>
            </div>
          ))}

        {/* Empty state */}
        {!loading && drafts.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
            <div className="size-20 rounded-3xl bg-muted flex items-center justify-center mb-5">
              <FolderOpen className="size-9 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold">No resumes yet</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              Create your first resume and start building your career story.
            </p>
            <button
              onClick={handleCreate}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all"
            >
              <Plus className="size-4" /> Create your first resume
            </button>
          </div>
        )}

        {/* No search results */}
        {!loading && drafts.length > 0 && cards.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <Search className="size-10 text-muted-foreground mb-3" />
            <p className="text-sm font-semibold">No resumes match "{search}"</p>
            <button onClick={() => setSearch("")} className="mt-2 text-xs text-primary hover:underline">Clear search</button>
          </div>
        )}

        {/* Resume cards */}
        {!loading &&
          cards.map((r) => {
            const isDeleting = deletingKey === r.key;
            const isDuplicating = duplicating === r.key;
            const isRenaming = renamingKey === r.key;

            return (
              <div
                key={r.key}
                className={`group rounded-2xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-all hover:-translate-y-0.5 ${isDeleting ? "opacity-40 pointer-events-none" : ""}`}
              >
                {/* ── Thumbnail: real template rendered at scale ── */}
                <div className="aspect-[3/4] relative overflow-hidden rounded-t-2xl border-b border-border bg-[#f8fafc] group-hover:shadow-inner transition-shadow">

                  {/* Rendered template */}
                  <ResumeCardThumbnail
                    data={hasContent(drafts.find(d => d.key === r.key)!) ? normalizeToResumeData(drafts.find(d => d.key === r.key)!) : null}
                    templateId="classic"
                  />

                  {/* Hover overlay with actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-start justify-between p-3 pointer-events-none group-hover:pointer-events-auto">
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className={`size-2 rounded-full ${ACCENT_DOTS[r.colorIdx]}`} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white drop-shadow">
                        Draft
                      </span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <CardMenu
                        resumeKey={r.key}
                        onRename={() => setRenamingKey(r.key)}
                        onDuplicate={() => handleDuplicate(r.key)}
                        onDelete={() => setConfirmKey(r.key)}
                      />
                    </div>
                  </div>

                  {/* Busy overlay */}
                  {(isDeleting || isDuplicating) && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm">
                      <Loader2 className="size-6 animate-spin text-primary" />
                    </div>
                  )}
                </div>


                {/* Card footer */}
                <div className="p-4 border-t border-border">
                  <div className="mb-1">
                    {isRenaming ? (
                      <RenameInput
                        initial={r.name}
                        onSave={(v) => handleRename(r.key, v)}
                        onCancel={() => setRenamingKey(null)}
                      />
                    ) : (
                      <p className="text-sm font-bold truncate">{r.name}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="truncate">{r.role}</span>
                    <span className="flex items-center gap-1 shrink-0 ml-2">
                      <Clock className="size-3" /> {r.updated}
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-3 flex gap-1.5">
                    <Link
                      to="/app/builder"
                      search={{ id: r.key, mode: "edit" }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 text-primary px-2 py-1.5 text-[11px] font-bold hover:bg-primary/20 transition-colors"
                    >
                      <FileText className="size-3" /> Edit
                    </Link>
                    <button
                      onClick={() => handleDuplicate(r.key)}
                      disabled={!!duplicating}
                      title="Duplicate"
                      className="size-7 rounded-lg border border-border hover:bg-muted flex items-center justify-center transition-colors disabled:opacity-50"
                    >
                      {isDuplicating ? <Loader2 className="size-3 animate-spin" /> : <Copy className="size-3" />}
                    </button>
                    <button
                      onClick={() => setConfirmKey(r.key)}
                      disabled={!!deletingKey}
                      title="Delete"
                      className="size-7 rounded-lg border border-border hover:bg-red-50 hover:border-red-200 hover:text-red-500 dark:hover:bg-red-900/20 flex items-center justify-center transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Summary bar */}
      {!loading && drafts.length > 0 && (
        <div className="mt-10 pt-6 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>{drafts.length} resume{drafts.length !== 1 ? "s" : ""} total</span>
          {search && cards.length < drafts.length && (
            <span>{cards.length} of {drafts.length} shown</span>
          )}
        </div>
      )}
    </div>
  );
}
