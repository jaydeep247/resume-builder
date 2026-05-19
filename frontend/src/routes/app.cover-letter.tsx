import { createFileRoute } from "@tanstack/react-router";
import { Mail, Sparkles, Download } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/cover-letter")({
  head: () => ({ meta: [{ title: "Cover Letter — Lumina" }] }),
  component: CoverLetterPage,
});

function CoverLetterPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Compose"
        title="AI Cover Letter"
        description="Generate a personalized cover letter in your voice in under 30 seconds."
        actions={
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark transition-all">
            <Download className="size-4" /> Export PDF
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Mail className="size-4 text-primary" /> Target role
            </h3>
            <div className="space-y-3">
              <Field label="Company" value="Stripe" />
              <Field label="Role" value="Senior Product Designer" />
              <Field label="Hiring manager" value="Dr. Sarah Chen" />
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Tone</label>
                <div className="mt-1.5 flex gap-1.5">
                  {["Formal", "Friendly", "Bold"].map((t, i) => (
                    <button key={t} className={`flex-1 text-xs font-semibold py-2 rounded-lg border ${i === 1 ? "bg-primary text-primary-foreground border-primary" : "border-border bg-card hover:bg-muted"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity">
              <Sparkles className="size-4" /> Generate letter
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-border bg-white text-slate-900 p-10 shadow-soft min-h-[600px]">
          <p className="text-xs text-slate-500">November 14, 2025</p>
          <p className="mt-6 text-sm">Dr. Sarah Chen<br/>Stripe, San Francisco</p>
          <p className="mt-6 text-sm font-semibold">Dear Dr. Chen,</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            I'm writing to apply for the Senior Product Designer role at Stripe. With 8+ years designing
            enterprise SaaS — most recently leading a 12-person design system effort at Metasphere Digital —
            I'm drawn to the rigor and craft Stripe brings to every surface.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            In my last role, I shipped a new dashboard primitive that improved task completion by 34%
            and consolidated 17 inconsistent table components into a single API. I'd love to bring that
            same systems-thinking to the merchant-facing surfaces at Stripe.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            I'd welcome the chance to discuss how my background aligns with what your team is building.
          </p>
          <p className="mt-6 text-sm">Warm regards,<br/>Jordan Alexander</p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        defaultValue={value}
        className="mt-1.5 w-full rounded-lg bg-muted/50 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
      />
    </div>
  );
}
