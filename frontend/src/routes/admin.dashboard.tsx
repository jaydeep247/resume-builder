import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Users, DollarSign, Sparkles, FileText, Download } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin · Dashboard — Lumina" }] }),
  component: AdminDashboard,
});

const revenue = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  v: Math.round(10000 + i * 2400 + Math.random() * 3500),
}));
const tokens = Array.from({ length: 7 }).map((_, i) => ({
  d: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],
  v: Math.round(400_000 + Math.random() * 350_000),
}));

const recentUsers = [
  { name: "Maya Reyes", email: "maya@stripe.com", plan: "Pro", status: "active", joined: "2m ago" },
  { name: "Daniel Park", email: "dan@figma.com", plan: "Enterprise", status: "active", joined: "12m ago" },
  { name: "Aisha Khan", email: "aisha@vercel.com", plan: "Free", status: "trial", joined: "1h ago" },
  { name: "Tomás Silva", email: "tomas@linear.app", plan: "Pro", status: "active", joined: "3h ago" },
  { name: "Yuki Tanaka", email: "yuki@notion.so", plan: "Pro", status: "paused", joined: "Yesterday" },
];

function AdminDashboard() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="System Overview"
        title="Admin Control"
        description="Realtime operations across users, revenue, and the AI gateway."
        actions={
          <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-muted">
            <Download className="size-4" /> Export report
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Users" value="48,209" delta="+12%" icon={Users} />
        <StatCard label="MRR" value="$184k" delta="+8.4%" icon={DollarSign} />
        <StatCard label="AI Calls (24h)" value={<span className="font-mono">2.4M</span>} delta="+34%" icon={Sparkles} />
        <StatCard label="Resumes Generated" value="124k" icon={FileText} tone="dark" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex justify-between items-start mb-5">
            <div>
              <h3 className="text-sm font-bold">Revenue</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Year-to-date · USD</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold tracking-tight">$2.14M</p>
              <span className="text-[11px] font-bold text-emerald-600">+22% YoY</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="m" stroke="var(--muted-foreground)" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-bold mb-1">AI Token Usage</h3>
          <p className="text-xs text-muted-foreground mb-5">Last 7 days</p>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tokens} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <XAxis dataKey="d" stroke="var(--muted-foreground)" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="v" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-border space-y-2">
            {[
              { name: "GPT-4o", pct: 62, color: "var(--primary)" },
              { name: "Llama-3", pct: 24, color: "var(--secondary)" },
              { name: "Claude 3", pct: 14, color: "var(--accent)" },
            ].map((m) => (
              <div key={m.name}>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span>{m.name}</span>
                  <span className="text-muted-foreground">{m.pct}%</span>
                </div>
                <div className="h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${m.pct}%`, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent users table */}
      <div className="mt-6 rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-bold">Recent signups</h3>
          <button className="text-xs font-semibold text-primary">View all users</button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-[10px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-bold">User</th>
              <th className="text-left px-6 py-3 font-bold">Plan</th>
              <th className="text-left px-6 py-3 font-bold">Status</th>
              <th className="text-right px-6 py-3 font-bold">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentUsers.map((u) => (
              <tr key={u.email} className="hover:bg-muted/30">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-gradient-brand text-white text-[11px] font-bold flex items-center justify-center">
                      {u.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold">{u.name}</p>
                      <p className="text-[11px] text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    u.plan === "Enterprise" ? "bg-foreground text-background" :
                    u.plan === "Pro" ? "bg-primary/10 text-primary" :
                    "bg-muted text-muted-foreground"
                  }`}>{u.plan}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    u.status === "active" ? "text-emerald-600 bg-emerald-500/10" :
                    u.status === "trial" ? "text-primary bg-primary/10" :
                    "text-amber-600 bg-amber-500/10"
                  }`}>
                    <span className={`size-1.5 rounded-full ${
                      u.status === "active" ? "bg-emerald-500" :
                      u.status === "trial" ? "bg-primary" :
                      "bg-amber-500"
                    }`} />
                    {u.status}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-right text-xs text-muted-foreground">{u.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
