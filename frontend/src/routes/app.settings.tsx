import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — Lumina" }] }),
  component: SettingsPage,
});

const tabs = ["Profile", "Account", "Notifications", "Privacy", "Integrations", "Billing"];

function SettingsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto">
      <PageHeader eyebrow="Preferences" title="Settings" description="Manage your account, profile, and integrations." />

      <div className="border-b border-border mb-8 flex gap-1 overflow-x-auto">
        {tabs.map((t, i) => (
          <button key={t} className={`px-4 py-2.5 text-sm font-semibold transition-colors relative ${i === 0 ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {t}
            {i === 0 && <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-t" />}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <Section title="Profile photo" description="JPG, PNG up to 2 MB.">
          <div className="flex items-center gap-5">
            <div className="size-20 rounded-2xl bg-gradient-brand text-white text-2xl font-bold flex items-center justify-center shadow-glow">
              JA
            </div>
            <div className="flex gap-2">
              <button className="rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted">Upload</button>
              <button className="rounded-lg px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10">Remove</button>
            </div>
          </div>
        </Section>

        <Section title="Personal information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Full name" value="Jordan Alexander" />
            <Field label="Email" value="jordan@email.com" />
            <Field label="Headline" value="Senior Product Designer" />
            <Field label="Location" value="London, UK" />
          </div>
        </Section>

        <Section title="Defaults">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Default template" value="Apex" />
            <Field label="Default tone" value="Professional" />
          </div>
        </Section>

        <div className="flex justify-end gap-2">
          <button className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted">Cancel</button>
          <button className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-glow hover:bg-primary-dark">Save changes</button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-64 shrink-0">
          <h3 className="text-sm font-bold">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        </div>
        <div className="flex-1">{children}</div>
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
        className="mt-1.5 w-full rounded-lg bg-muted/40 border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
      />
    </div>
  );
}
