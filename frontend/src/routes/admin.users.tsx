import { createFileRoute } from "@tanstack/react-router";
import { Search, Filter, Download, MoreHorizontal } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "Admin · Users — Lumina" }] }),
  component: UsersPage,
});

const users = Array.from({ length: 12 }).map((_, i) => {
  const names = ["Maya Reyes","Daniel Park","Aisha Khan","Tomás Silva","Yuki Tanaka","Lina Schmidt","Omar Haddad","Priya Iyer","Marcus Chen","Sofia Rossi","Noah Walker","Zara Ahmed"];
  const companies = ["stripe","figma","vercel","linear","notion","supabase","openai","anthropic","ramp","attio","arc","raycast"];
  const plans = ["Pro","Enterprise","Free","Pro","Pro","Enterprise","Free","Pro","Pro","Enterprise","Free","Pro"];
  return {
    id: i + 1,
    name: names[i],
    email: `${names[i].split(" ")[0].toLowerCase()}@${companies[i]}.com`,
    plan: plans[i],
    resumes: Math.floor(Math.random() * 15) + 1,
    tokens: Math.floor(Math.random() * 20000),
    status: Math.random() > 0.2 ? "active" : "paused",
    joined: ["Today","Yesterday","2 days ago","1 week ago","2 weeks ago","1 month ago"][i % 6],
  };
});

function UsersPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Users"
        title="User management"
        description="Search, filter, and manage every Lumina account."
        actions={
          <>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-muted">
              <Filter className="size-4" /> Filter
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-muted">
              <Download className="size-4" /> Export CSV
            </button>
          </>
        }
      />

      <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 h-9 px-3 rounded-lg bg-muted/60 w-full md:w-80">
            <Search className="size-4 text-muted-foreground" />
            <input placeholder="Search by name or email..." className="bg-transparent text-sm w-full outline-none" />
          </div>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            {["All","Pro","Enterprise","Free"].map((t, i) => (
              <button key={t} className={`px-3 py-1 text-[11px] font-semibold rounded ${i === 0 ? "bg-card shadow-soft" : "text-muted-foreground"}`}>{t}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-[10px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="text-left px-6 py-3 font-bold">User</th>
                <th className="text-left px-4 py-3 font-bold">Plan</th>
                <th className="text-left px-4 py-3 font-bold">Status</th>
                <th className="text-right px-4 py-3 font-bold">Resumes</th>
                <th className="text-right px-4 py-3 font-bold">Tokens</th>
                <th className="text-right px-4 py-3 font-bold">Joined</th>
                <th className="w-10 px-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-gradient-brand text-white text-[11px] font-bold flex items-center justify-center">
                        {u.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{u.name}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      u.plan === "Enterprise" ? "bg-foreground text-background" :
                      u.plan === "Pro" ? "bg-primary/10 text-primary" :
                      "bg-muted text-muted-foreground"
                    }`}>{u.plan}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      u.status === "active" ? "text-emerald-600 bg-emerald-500/10" : "text-amber-600 bg-amber-500/10"
                    }`}>
                      <span className={`size-1.5 rounded-full ${u.status === "active" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs">{u.resumes}</td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs">{u.tokens.toLocaleString()}</td>
                  <td className="px-4 py-3.5 text-right text-xs text-muted-foreground">{u.joined}</td>
                  <td className="px-4">
                    <button className="size-7 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground">
                      <MoreHorizontal className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>Showing 1–12 of 48,209</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 rounded border border-border bg-card hover:bg-muted">Prev</button>
            <button className="px-2.5 py-1 rounded border border-border bg-card hover:bg-muted">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
