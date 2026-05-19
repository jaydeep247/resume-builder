import { createFileRoute } from "@tanstack/react-router";
import { Check, Crown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/subscription")({
  head: () => ({ meta: [{ title: "Subscription — Lumina" }] }),
  component: SubscriptionPage,
});

const plans = [
  { name: "Free", price: "$0", features: ["1 resume", "3 templates", "Basic ATS check"], current: false },
  { name: "Pro", price: "$12", features: ["Unlimited resumes", "All templates", "AI Optimizer", "20k tokens/mo"], current: true },
  { name: "Enterprise", price: "Custom", features: ["SSO + admin panel", "Team templates", "Bulk export", "Priority support"], current: false },
];

function SubscriptionPage() {
  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto">
      <PageHeader eyebrow="Plan & Billing" title="Subscription" description="You're on the Pro plan. Renews on Dec 14, 2025." />

      {/* Current plan banner */}
      <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent p-6 shadow-soft mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-xl bg-gradient-brand text-white flex items-center justify-center shadow-glow">
            <Crown className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold">Pro Plan · $12/month</p>
            <p className="text-xs text-muted-foreground">12,489 / 20,000 tokens used this month</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-lg border border-border px-4 py-2 text-xs font-semibold hover:bg-muted">Manage billing</button>
          <button className="rounded-lg px-4 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10">Cancel</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-2xl border p-6 transition-all ${p.current ? "border-primary bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 shadow-glow" : "border-border bg-card shadow-soft hover:shadow-elevated"}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">{p.name}</h3>
              {p.current && <span className="text-[10px] font-bold uppercase tracking-widest bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Current</span>}
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold tracking-tight">{p.price}</span>
              {p.price.startsWith("$") && <span className="text-sm text-muted-foreground">/mo</span>}
            </div>
            <ul className="mt-5 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button disabled={p.current} className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition-all ${p.current ? "bg-muted text-muted-foreground cursor-default" : "bg-foreground text-background hover:opacity-90"}`}>
              {p.current ? "Current plan" : `Switch to ${p.name}`}
            </button>
          </div>
        ))}
      </div>

      {/* Invoices */}
      <div className="mt-10 rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-sm font-bold">Invoice history</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-[10px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-bold">Date</th>
              <th className="text-left px-6 py-3 font-bold">Amount</th>
              <th className="text-left px-6 py-3 font-bold">Status</th>
              <th className="text-right px-6 py-3 font-bold">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { d: "Nov 14, 2025", a: "$12.00", s: "Paid" },
              { d: "Oct 14, 2025", a: "$12.00", s: "Paid" },
              { d: "Sep 14, 2025", a: "$12.00", s: "Paid" },
            ].map((r) => (
              <tr key={r.d} className="hover:bg-muted/40">
                <td className="px-6 py-3.5 font-medium">{r.d}</td>
                <td className="px-6 py-3.5 font-mono">{r.a}</td>
                <td className="px-6 py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    <span className="size-1.5 rounded-full bg-emerald-500" /> {r.s}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-right">
                  <a href="#" className="text-xs font-semibold text-primary">Download</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
