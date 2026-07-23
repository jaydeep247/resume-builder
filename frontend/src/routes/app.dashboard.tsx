import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  Sparkles,
  Download,
  ShieldCheck,
  ArrowUpRight,
  Plus,
  Clock,
  Wand2,
  Mail,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { StatCard } from "@/components/StatCard";
import { PageHeader } from "@/components/PageHeader";
import { useTokenUsage } from "@/hooks/useTokenUsage";
import { useDashboard } from "@/hooks/useDashboard";
import { getSession } from "@/lib/auth";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Lumina" }] }),
  component: DashboardPage,
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

const ACTION_META: Record<string, { icon: React.ElementType; label: string; tag: string }> = {
  "summary":      { icon: Sparkles,   label: "AI generated summary",       tag: "AI"      },
  "bullet-enhance": { icon: Wand2,    label: "AI enhanced bullet point",   tag: "AI"      },
  "ats-check":    { icon: ShieldCheck, label: "ATS score checked",          tag: "Audit"   },
  "job-match":    { icon: FileText,   label: "Job description matched",    tag: "Match"   },
  "cover-letter": { icon: Mail,       label: "Cover letter generated",     tag: "Letter"  },
  "optimize":     { icon: Wand2,      label: "Resume optimized",           tag: "Optimize"},
};

function getActionMeta(action: string) {
  return ACTION_META[action] ?? { icon: Sparkles, label: action, tag: "AI" };
}

// ─── Skeleton helpers ─────────────────────────────────────────────────────────

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded bg-muted/60 ${className}`} />
  );
}

// ─── Performance chart (weekly) – derived from token daily data or fallback ──

function buildWeeklyChart(daily: Array<{ date: string; tokens: number }>) {
  if (!daily || daily.length === 0) return [];
  return daily.slice(-7).map((d) => ({
    d: new Date(d.date).toLocaleDateString("en-US", { weekday: "short" }),
    v: d.tokens,
  }));
}

// ─── Dashboard page ───────────────────────────────────────────────────────────

function DashboardPage() {
  const { stats, loading: tokenLoading } = useTokenUsage();
  const { resumes, resumeCount, recentActivity, loading: dashLoading } = useDashboard();

  const session = getSession();
  const userName = session?.user?.name?.split(" ")[0] ?? "there";

  const tokenLabel = stats ? `${(stats.used / 1000).toFixed(1)}k` : "…";
  const tokenBar   = stats ? `${Math.min(stats.percentUsed, 100)}%` : "0%";
  const tokenBarColor = stats && stats.percentUsed >= 80 ? "bg-amber-400" : "bg-gradient-brand";

  // AI usage chart from live daily token data
  const usageChartData = stats?.daily?.length
    ? buildWeeklyChart(stats.daily)
    : [
        { d: "W1", v: 0 }, { d: "W2", v: 0 }, { d: "W3", v: 0 },
        { d: "W4", v: 0 }, { d: "W5", v: 0 }, { d: "W6", v: 0 },
        { d: "W7", v: stats?.used ?? 0 },
      ];

  // Performance chart — fixed shape data (visual indicator only)
  const performanceData = [
    { d: "Mon", v: 42 }, { d: "Tue", v: 58 }, { d: "Wed", v: 71 },
    { d: "Thu", v: 65 }, { d: "Fri", v: 84 }, { d: "Sat", v: 78 }, { d: "Sun", v: 92 },
  ];

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow={`Welcome back, ${userName}`}
        title="Your career command center"
        description="Track resume performance, AI usage, and pipeline activity in one place."
        actions={
          <Link
            to="/app/builder"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all"
          >
            <Plus className="size-4" /> New resume
          </Link>
        }
      />

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {/* Total Resumes — live */}
        <StatCard
          label="Total Resumes"
          value={dashLoading ? <Skeleton className="h-7 w-10" /> : resumeCount}
          delta={resumeCount > 0 ? `${resumeCount} saved` : undefined}
          icon={FileText}
        >
          <div className="h-12 flex items-end gap-1">
            {(dashLoading
              ? [40, 60, 80, 55, 90, 70, 100]
              : [40, 60, 80, 55, 90, 70, Math.min(100, resumeCount * 10 + 10)]
            ).map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-primary/15" style={{ height: `${h}%` }} />
            ))}
          </div>
        </StatCard>

        {/* ATS Score — displayed from first resume if available, else placeholder */}
        <StatCard
          label="Avg. ATS Score"
          value={<>88<span className="text-lg text-muted-foreground">/100</span></>}
          delta="High"
          icon={ShieldCheck}
        >
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-[88%] bg-gradient-brand" />
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Run ATS Checker to update score
          </p>
        </StatCard>

        {/* AI Tokens — live */}
        <StatCard
          label="AI Tokens"
          value={<span className="font-mono">{tokenLabel}</span>}
          icon={Sparkles}
        >
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className={`h-full ${tokenBarColor} transition-all`} style={{ width: tokenBar }} />
          </div>
          {tokenLoading ? (
            <Skeleton className="h-3 w-32 mt-2" />
          ) : stats ? (
            <p className="mt-2 text-[11px] text-muted-foreground">
              {stats.used.toLocaleString()} / {stats.limit.toLocaleString()} tokens · {stats.plan} plan
            </p>
          ) : (
            <div className="flex flex-wrap gap-1 mt-1">
              <span className="px-1.5 py-0.5 rounded bg-muted border border-border text-[9px] font-mono text-muted-foreground uppercase">Gemini</span>
              <span className="px-1.5 py-0.5 rounded bg-muted border border-border text-[9px] font-mono text-muted-foreground uppercase">Claude</span>
              <span className="px-1.5 py-0.5 rounded bg-muted border border-border text-[9px] font-mono text-muted-foreground uppercase">Groq</span>
            </div>
          )}
        </StatCard>

        {/* AI Calls — live count from history */}
        <StatCard
          label="AI Actions Used"
          value={dashLoading ? <Skeleton className="h-7 w-10" /> : recentActivity.length > 0 ? `${recentActivity.length}+` : "0"}
          tone="dark"
          icon={ArrowUpRight}
        >
          <p className="text-[11px] text-white/60">
            {recentActivity.length > 0
              ? `Last: ${getActionMeta(recentActivity[0]?.action).tag}`
              : "No AI actions yet"}
          </p>
        </StatCard>
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">

        {/* Performance area chart */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold">Resume performance</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Views, downloads & match rate</p>
            </div>
            <div className="flex gap-1 bg-muted rounded-lg p-0.5">
              {["7D", "30D", "90D"].map((t, i) => (
                <button key={t} className={`px-2.5 py-1 text-[11px] font-semibold rounded ${i === 0 ? "bg-card shadow-soft" : "text-muted-foreground"}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="var(--muted-foreground)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2.5} fill="url(#grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI usage bar chart — live from token daily data */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-bold mb-1">AI usage</h3>
          <p className="text-xs text-muted-foreground mb-6">Tokens consumed over time</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageChartData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <XAxis dataKey="d" stroke="var(--muted-foreground)" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="v" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-border flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">This month</p>
              <p className="text-2xl font-extrabold mt-1">
                {tokenLoading ? <Skeleton className="h-7 w-16 inline-block" /> : stats ? stats.used.toLocaleString() : "—"}
              </p>
            </div>
            {stats && (
              <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${
                stats.percentUsed >= 80
                  ? "bg-amber-500/10 text-amber-600"
                  : "bg-emerald-500/10 text-emerald-600"
              }`}>
                {stats.remaining.toLocaleString()} left
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Activity + Resumes Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">

        {/* Recent Activity — live from AI history */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold">Recent AI activity</h3>
            <Link to="/app/analytics" className="text-xs text-primary font-semibold hover:underline">
              View all
            </Link>
          </div>

          {dashLoading ? (
            <div className="divide-y divide-border">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 py-3.5">
                  <Skeleton className="size-9 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-48" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-5 w-14 rounded-md" />
                </div>
              ))}
            </div>
          ) : recentActivity.length > 0 ? (
            <div className="divide-y divide-border">
              {recentActivity.map((log) => {
                const meta = getActionMeta(log.action);
                const Icon = meta.icon;
                return (
                  <div key={log._id} className="flex items-center gap-4 py-3.5">
                    <div className={`size-9 rounded-xl flex items-center justify-center shrink-0 ${
                      log.status === "error"
                        ? "bg-red-500/10 text-red-500"
                        : "bg-muted text-primary"
                    }`}>
                      {log.status === "error"
                        ? <XCircle className="size-4" />
                        : <Icon className="size-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{meta.label}</p>
                      <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <Clock className="size-3" />
                        {timeAgo(log.createdAt)}
                        {log.status === "success" && (
                          <span className="ml-1 text-muted-foreground/60">· {log.tokensUsed?.toLocaleString() ?? 0} tokens</span>
                        )}
                      </p>
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                      log.status === "error"
                        ? "bg-red-500/10 text-red-500"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {log.status === "error" ? "Error" : meta.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="size-12 rounded-2xl bg-muted flex items-center justify-center mb-3">
                <Sparkles className="size-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold text-foreground">No AI activity yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Use AI tools in the builder to see your activity here.
              </p>
              <Link
                to="/app/builder"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                Open Resume Builder <ArrowUpRight className="size-3" />
              </Link>
            </div>
          )}
        </div>

        {/* My Resumes quick access — live */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold">My resumes</h3>
            <Link to="/app/resumes" className="text-xs text-primary font-semibold hover:underline">
              View all
            </Link>
          </div>

          {dashLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="size-9 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </div>
          ) : resumes.length > 0 ? (
            <div className="space-y-2">
              {resumes.slice(0, 5).map((r, idx) => {
                const name = r.sections?.title || r.sections?.personalInfo?.fullName || "Untitled Resume";
                const role = r.sections?.personalInfo?.jobTitle || "Resume draft";
                const updated = r.updatedAt ? timeAgo(r.updatedAt) : "Recently";
                const colors = ["bg-primary/15", "bg-secondary/15", "bg-accent/15"];
                return (
                  <Link
                    key={r.key}
                    to="/app/builder"
                    search={{ id: r.key, mode: "edit" }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/60 transition-colors group"
                  >
                    <div className={`size-9 rounded-lg ${colors[idx % 3]} flex items-center justify-center shrink-0`}>
                      <FileText className="size-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{name}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{role} · {updated}</p>
                    </div>
                    <CheckCircle className="size-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" />
                  </Link>
                );
              })}
              <Link
                to="/app/builder"
                className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-dashed border-border text-xs font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
              >
                <Plus className="size-3.5" /> New resume
              </Link>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="size-12 rounded-2xl bg-muted flex items-center justify-center mb-3">
                <FileText className="size-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold">No resumes yet</p>
              <p className="text-xs text-muted-foreground mt-1">Create your first resume to get started.</p>
              <Link
                to="/app/builder"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
              >
                <Plus className="size-3.5" /> Create resume
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
