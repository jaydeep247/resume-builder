import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  Sparkles,
  Download,
  ShieldCheck,
  ArrowUpRight,
  Plus,
  Clock,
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

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Lumina" }] }),
  component: DashboardPage,
});

const performance = [
  { d: "Mon", v: 42 }, { d: "Tue", v: 58 }, { d: "Wed", v: 71 },
  { d: "Thu", v: 65 }, { d: "Fri", v: 84 }, { d: "Sat", v: 78 }, { d: "Sun", v: 92 },
];
const usage = [
  { d: "W1", v: 24 }, { d: "W2", v: 38 }, { d: "W3", v: 45 },
  { d: "W4", v: 52 }, { d: "W5", v: 68 }, { d: "W6", v: 74 }, { d: "W7", v: 88 },
];

function DashboardPage() {
  const { stats } = useTokenUsage();

  const tokenLabel = stats
    ? `${(stats.used / 1000).toFixed(1)}k`
    : "…";

  const tokenBar = stats ? `${Math.min(stats.percentUsed, 100)}%` : "0%";
  const tokenBarColor = stats && stats.percentUsed >= 80 ? "bg-amber-400" : "bg-gradient-brand";
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Welcome back, Jordan"
        title="Your career command center"
        description="Track resume performance, AI usage, and pipeline activity in one place."
        actions={
          <>
            <Link to="/app/builder" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all">
              <Plus className="size-4" /> New resume
            </Link>
          </>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Resumes" value="24" delta="+12%" icon={FileText}>
          <div className="h-12 flex items-end gap-1">
            {[40, 60, 80, 55, 90, 70, 100].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-primary/15" style={{ height: `${h}%` }} />
            ))}
          </div>
        </StatCard>
        <StatCard label="Avg. ATS Score" value={<>88<span className="text-lg text-muted-foreground">/100</span></>} delta="High" icon={ShieldCheck}>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-[88%] bg-gradient-brand" />
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">Above 90% of users on Pro plan</p>
        </StatCard>
        <StatCard label="AI Tokens" value={<span className="font-mono">{tokenLabel}</span>} icon={Sparkles}>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className={`h-full ${tokenBarColor} transition-all`} style={{ width: tokenBar }} />
          </div>
          {stats ? (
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
        <StatCard label="Active Applications" value="12" tone="dark" icon={ArrowUpRight}>
          <p className="text-[11px] text-white/60">3 interviews scheduled this week</p>
        </StatCard>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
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
              <AreaChart data={performance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-bold mb-1">AI usage</h3>
          <p className="text-xs text-muted-foreground mb-6">Tokens consumed over time</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usage} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <XAxis dataKey="d" stroke="var(--muted-foreground)" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="v" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-border flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">This month</p>
              <p className="text-2xl font-extrabold mt-1">{stats ? stats.used.toLocaleString() : "—"}</p>
            </div>
            {stats && (
              <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${
                stats.percentUsed >= 80
                  ? "bg-amber-500/10 text-amber-600"
                  : "bg-emerald-500/10 text-emerald-600"
              }`}>
                {stats.remaining.toLocaleString()} remaining
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Activity + templates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold">Recent activity</h3>
            <button className="text-xs text-primary font-semibold">View all</button>
          </div>
          <div className="divide-y divide-border">
            {[
              { icon: Sparkles, title: "AI optimized 'Senior PM @ Stripe'", time: "2 minutes ago", tag: "AI" },
              { icon: Download, title: "Exported Resume_v3.pdf", time: "1 hour ago", tag: "Export" },
              { icon: ShieldCheck, title: "ATS score improved to 94/100", time: "3 hours ago", tag: "Audit" },
              { icon: FileText, title: "New resume 'Product Designer' created", time: "Yesterday", tag: "Create" },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-4 py-3.5">
                <div className="size-9 rounded-xl bg-muted flex items-center justify-center text-primary shrink-0">
                  <a.icon className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{a.title}</p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <Clock className="size-3" /> {a.time}
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-muted text-muted-foreground">
                  {a.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-bold mb-5">Most used templates</h3>
          <div className="space-y-4">
            {[
              { name: "Modern Pro", pct: 78, color: "var(--primary)" },
              { name: "Executive", pct: 54, color: "var(--secondary)" },
              { name: "Creative", pct: 32, color: "var(--accent)" },
              { name: "Minimalist", pct: 21, color: "var(--muted-foreground)" },
            ].map((t) => (
              <div key={t.name}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium">{t.name}</span>
                  <span className="font-mono text-muted-foreground">{t.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${t.pct}%`, background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
