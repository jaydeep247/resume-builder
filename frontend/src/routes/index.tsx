import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  ShieldCheck,
  Wand2,
  ArrowRight,
  Check,
  Star,
  Zap,
  FileText,
  Target,
  Brain,
  Layers,
  TrendingUp,
  Users,
  Clock,
  Award,
  ChevronDown,
  Play,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumina — AI Resume Builder for High-Impact Roles" },
      { name: "description", content: "Build resumes that pass ATS and impress hiring managers. Lumina uses neural templates to match your experience to specific job requirements with 99.8% accuracy." },
      { property: "og:title", content: "Lumina — AI Resume Builder" },
      { property: "og:description", content: "Neural templates, 99.8% ATS accuracy, and a real-time live preview editor." },
    ],
  }),
  component: LandingPage,
});

const COMPANIES = ["STRIPE", "VERCEL", "FIGMA", "LINEAR", "NOTION", "OPENAI", "ANTHROPIC", "SHOPIFY"];

const STATS = [
  { value: "2.4M+", label: "Resumes crafted", icon: FileText },
  { value: "99.8%", label: "ATS pass rate", icon: ShieldCheck },
  { value: "3.7×", label: "More callbacks", icon: TrendingUp },
  { value: "180+", label: "Countries served", icon: Users },
];

const FAQS = [
  { q: "How does the AI know what hiring managers want?", a: "Lumina's neural engine is trained on 1.2M+ successful resumes and real recruiter feedback loops from 400+ companies across tech, finance, and design." },
  { q: "Will my resume pass through ATS systems?", a: "Yes. Every template is parsed against 12+ tracking systems (Greenhouse, Lever, Workday, Taleo, etc.) before publication. We guarantee 99.8% parse accuracy." },
  { q: "Can I cancel anytime?", a: "Absolutely. Cancel with one click. No questions, no retention emails. Pro plans are month-to-month." },
  { q: "Do you offer student or non-profit discounts?", a: "Yes — 50% off Pro for verified students, and free Enterprise seats for non-profits. Contact our team." },
  { q: "Is my data private?", a: "Your resume content never trains our models. SOC 2 Type II, GDPR, and CCPA compliant. End-to-end encrypted." },
];

function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/15 selection:text-primary overflow-x-hidden">
      {/* Ambient background mesh */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 size-[600px] rounded-full bg-primary/20 blur-3xl animate-[pulse-glow_4s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-40 size-[700px] rounded-full bg-secondary/30 blur-3xl animate-[pulse-glow_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-1/3 size-[500px] rounded-full bg-accent/20 blur-3xl animate-[pulse-glow_5s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_70%)]" />
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <Logo />
            <div className="hidden md:flex items-center gap-1 text-sm font-medium">
              {["Product", "Templates", "Pricing", "Changelog"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all">
                  {item}
                </a>
              ))}
              <Link to="/admin/dashboard" className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all">
                Enterprise
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Log in
            </Link>
            <Link to="/register" className="group relative inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background shadow-elevated hover:shadow-glow transition-all hover:-translate-y-0.5">
              Get Started
              <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 pt-16 pb-16">
        {/* Hero */}
        <section className="relative text-center pt-12 pb-8 animate-[fade-up_0.8s_var(--ease-out-expo)_both]">
          <a href="#changelog" className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground mb-8 shadow-soft hover:shadow-elevated transition-all">
            <span className="rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-[10px] font-bold tracking-wide">NEW</span>
            AI Engine v2.4 — JD-to-resume in 12 seconds
            <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <h1 className="mx-auto max-w-4xl text-balance text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem] leading-[0.95] mb-8">
            The resume builder for{" "}
            <span className="relative inline-block">
              <span className="text-gradient-brand">high-impact</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                <path d="M0 5C50 2 150 2 200 5" stroke="oklch(0.55 0.24 280)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>{" "}
            roles.
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed mb-10">
            Stop fighting with margins. Lumina uses neural templates to match your experience to specific job requirements with{" "}
            <span className="font-semibold text-foreground">99.8% ATS accuracy</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Link to="/app/builder" className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-glow hover:bg-primary-dark hover:-translate-y-0.5 transition-all">
              Create Your Resume — Free
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/80 backdrop-blur px-7 py-3.5 text-base font-semibold text-foreground hover:bg-muted transition-all">
              <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Play className="size-2.5 fill-current ml-0.5" />
              </span>
              Watch 90s demo
            </button>
          </div>

          {/* Trust line */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1.5">
                {["bg-primary", "bg-secondary", "bg-accent", "bg-foreground"].map((c, i) => (
                  <div key={i} className={`size-5 rounded-full ${c} ring-2 ring-background`} />
                ))}
              </div>
              <span><span className="font-semibold text-foreground">2.4M+</span> professionals</span>
            </div>
            <div className="h-3 w-px bg-border hidden sm:block" />
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-primary text-primary" />
              ))}
              <span className="ml-1"><span className="font-semibold text-foreground">4.9/5</span> · 28k reviews</span>
            </div>
            <div className="h-3 w-px bg-border hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>SOC 2 · GDPR</span>
            </div>
          </div>
        </section>

        {/* Product mockup */}
        <div id="product" className="mt-20 relative animate-[fade-up_1s_var(--ease-out-expo)_0.2s_both]">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elevated ring-1 ring-black/5">
            {/* Toolbar */}
            <div className="flex h-12 items-center justify-between border-b border-border bg-muted/40 px-4">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-border" />
                  <div className="size-3 rounded-full bg-border" />
                  <div className="size-3 rounded-full bg-border" />
                </div>
                <div className="h-4 w-px bg-border" />
                <span className="text-xs font-mono text-muted-foreground">DRAFT: SENIOR_PRODUCT_DESIGNER.PDF</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500 flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Auto-saved 2m ago
                </span>
                <div className="h-4 w-px bg-border" />
                <button className="rounded-md bg-card px-3 py-1 text-xs font-semibold shadow-soft ring-1 ring-border hover:bg-muted">Export PDF</button>
              </div>
            </div>

            <div className="grid grid-cols-12 h-[540px]">
              {/* Mini nav */}
              <div className="col-span-1 border-r border-border bg-muted/30 flex flex-col items-center py-6 gap-4">
                <div className="size-10 rounded-xl bg-card shadow-soft ring-1 ring-border flex items-center justify-center text-primary">
                  <FileText className="size-4" />
                </div>
                <div className="size-10 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-card">
                  <Layers className="size-4" />
                </div>
                <div className="size-10 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-card">
                  <Wand2 className="size-4" />
                </div>
                <div className="size-10 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-card">
                  <Target className="size-4" />
                </div>
              </div>

              {/* Editor */}
              <div className="col-span-4 border-r border-border p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest">Experience</h3>
                  <button className="text-xs font-semibold text-primary">+ Add</button>
                </div>
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 mb-4 ring-1 ring-primary/20">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold">Senior Designer</span>
                    <span className="text-[10px] text-muted-foreground uppercase">2021 — Present</span>
                  </div>
                  <div className="h-20 rounded bg-card border border-border p-2 text-[10px] text-muted-foreground italic">
                    Led the design system team across 4 product squads, scaling component library to 240+ tokens<span className="text-primary animate-pulse">|</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary flex items-center gap-1">
                      <Wand2 className="size-2.5" /> AI Rewrite
                    </button>
                    <button className="rounded bg-muted px-2 py-1 text-[10px] font-bold text-muted-foreground">Keywords</button>
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-card p-4">
                  <div className="flex justify-between mb-3">
                    <span className="text-xs font-bold text-muted-foreground">Visual Designer</span>
                    <span className="text-[10px] text-muted-foreground/60">2018 — 2021</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-muted rounded" />
                    <div className="h-1.5 w-3/4 bg-muted rounded" />
                    <div className="h-1.5 w-5/6 bg-muted rounded" />
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="col-span-7 bg-muted/40 p-8 flex justify-center overflow-hidden relative">
                <div className="w-full max-w-[420px] bg-white text-slate-900 shadow-elevated h-full rounded-sm p-10">
                  <div className="border-b-4 border-slate-900 pb-6 mb-8">
                    <div className="h-7 w-48 bg-slate-900 mb-2 rounded" />
                    <div className="h-3 w-64 bg-slate-400 rounded" />
                  </div>
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 space-y-4">
                      <div className="h-3 w-16 bg-slate-900 rounded" />
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-slate-200 rounded" />
                        <div className="h-2 w-2/3 bg-slate-100 rounded" />
                      </div>
                      <div className="flex flex-wrap gap-1 pt-2">
                        <div className="h-3 w-10 bg-slate-100 rounded" />
                        <div className="h-3 w-12 bg-slate-100 rounded" />
                        <div className="h-3 w-8 bg-slate-100 rounded" />
                      </div>
                    </div>
                    <div className="col-span-8 space-y-3">
                      <div className="h-3 w-32 bg-slate-900 rounded" />
                      <div className="space-y-1.5">
                        <div className="h-2 w-full bg-slate-300 rounded" />
                        <div className="h-2 w-full bg-slate-100 rounded" />
                        <div className="h-2 w-11/12 bg-slate-100 rounded" />
                      </div>
                      <div className="space-y-1.5 pt-3">
                        <div className="h-2 w-full bg-slate-300 rounded" />
                        <div className="h-2 w-4/5 bg-slate-100 rounded" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 right-6 w-64 rounded-2xl bg-card/95 border border-border shadow-elevated p-4 backdrop-blur animate-[float_4s_ease-in-out_infinite]">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="size-2 rounded-full bg-primary shadow-glow" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AI Optimizer</span>
                  </div>
                  <p className="text-xs font-medium leading-snug">
                    Identified 4 industry keywords missing: <span className="text-primary font-bold">Kubernetes, Stakeholder Mgmt...</span>
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-gradient-brand" />
                    </div>
                    <span className="text-[10px] font-bold text-primary">92 ATS</span>
                  </div>
                </div>

                <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-card/95 border border-border shadow-soft px-3 py-1.5 backdrop-blur">
                  <Zap className="size-3 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Live Preview</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee logos */}
        <section className="mt-24">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-8">
            Trusted by professionals at world-class teams
          </p>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-16">
              {[...COMPANIES, ...COMPANIES].map((c, i) => (
                <span key={i} className="text-2xl font-black tracking-tight text-muted-foreground/60 hover:text-foreground transition-colors whitespace-nowrap">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl overflow-hidden bg-border border border-border">
          {STATS.map((s) => (
            <div key={s.label} className="bg-card p-8 text-center hover:bg-muted/40 transition-colors">
              <s.icon className="size-5 text-primary mx-auto mb-3" />
              <div className="text-4xl font-extrabold tracking-tight text-gradient-brand mb-1">{s.value}</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Bento Features */}
        <section className="mt-32">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">Features</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Every tool you need to land the offer.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              From first draft to final follow-up. Lumina handles the writing, formatting, and optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {/* Big card */}
            <div className="md:col-span-4 md:row-span-2 rounded-3xl border border-border bg-card p-8 shadow-soft hover:shadow-elevated transition-all relative overflow-hidden group">
              <div className="absolute -top-20 -right-20 size-72 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider mb-4">
                  <Brain className="size-3" /> Flagship
                </div>
                <h3 className="text-2xl font-bold mb-2">Neural AI Writing Engine</h3>
                <p className="text-muted-foreground max-w-md mb-6">
                  Trained on 1.2M+ successful resumes. Rewrites bullets, quantifies impact, and matches tone to your industry — automatically.
                </p>

                <div className="rounded-2xl border border-border bg-muted/40 p-5 max-w-md">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Before</p>
                  <p className="text-sm text-muted-foreground line-through mb-4">Worked on the design system and helped the team.</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1">
                    <Sparkles className="size-3" /> After
                  </p>
                  <p className="text-sm font-medium">Led 4-engineer effort to launch design system, reducing build time by <span className="text-primary font-bold">62%</span> across 12 product teams.</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-7 shadow-soft hover:shadow-elevated transition-all">
              <ShieldCheck className="size-7 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1.5">ATS-Proof Templates</h3>
              <p className="text-sm text-muted-foreground">Parses cleanly through Greenhouse, Lever, Workday, Taleo + 8 more.</p>
              <div className="mt-5 flex items-center gap-2">
                <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-[99%] bg-gradient-brand rounded-full" />
                </div>
                <span className="text-xs font-bold text-primary">99.8%</span>
              </div>
            </div>

            <div className="md:col-span-2 rounded-3xl border border-border bg-card p-7 shadow-soft hover:shadow-elevated transition-all">
              <Target className="size-7 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1.5">Job Match Engine</h3>
              <p className="text-sm text-muted-foreground">Paste any JD. Get keyword gaps and a tailored rewrite in seconds.</p>
            </div>

            <div className="md:col-span-3 rounded-3xl border border-border bg-card p-7 shadow-soft hover:shadow-elevated transition-all">
              <Layers className="size-7 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1.5">120+ Neural Templates</h3>
              <p className="text-sm text-muted-foreground mb-4">Built by ex-recruiters from Stripe, Google, and Meta. Every template is recruiter-approved.</p>
              <div className="flex gap-2">
                {["Modern", "Classic", "Tech", "Creative"].map((t) => (
                  <span key={t} className="rounded-full bg-muted px-3 py-1 text-[10px] font-bold uppercase tracking-wider">{t}</span>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 rounded-3xl border border-border bg-foreground text-background p-7 shadow-elevated relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.55_0.24_280_/_0.4),transparent_60%)]" />
              <div className="relative">
                <Clock className="size-7 text-background/80 mb-4" />
                <h3 className="text-lg font-bold mb-1.5">From draft to PDF in 12 seconds</h3>
                <p className="text-sm text-background/70">The fastest builder on the market. Period. Real-time live preview, instant export.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-32">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">Workflow</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Three steps. One perfect resume.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            {[
              { step: "01", title: "Pick your template", desc: "Choose from 120+ recruiter-approved layouts, filtered by industry and seniority.", icon: Layers },
              { step: "02", title: "Let AI write with you", desc: "Drop in your raw notes. AI rewrites, quantifies, and polishes every bullet point.", icon: Wand2 },
              { step: "03", title: "Export & apply", desc: "Download a pixel-perfect PDF or share a live link. Track opens with Pro.", icon: Award },
            ].map((s) => (
              <div key={s.step} className="relative rounded-3xl border border-border bg-card/80 backdrop-blur p-7 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-5xl font-extrabold text-gradient-brand tracking-tight">{s.step}</span>
                  <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <s.icon className="size-5" />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials grid */}
        <section className="mt-32">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">Loved by professionals</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Resumes that get callbacks.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { quote: "Got 3 interview callbacks in the first week after switching. The ATS scorer alone is worth the subscription.", name: "Maya R.", role: "Staff Engineer", company: "Stripe", featured: true },
              { quote: "I spent 6 weeks tweaking my resume. Lumina rewrote it in 4 minutes — and it was better.", name: "Daniel K.", role: "Product Manager", company: "Notion" },
              { quote: "The job match engine is uncanny. It surfaced keywords I'd never have thought of.", name: "Priya S.", role: "Design Lead", company: "Figma" },
              { quote: "Cleanest editor I've used. Linear-grade polish. Worth every dollar.", name: "Tomás L.", role: "iOS Engineer", company: "Vercel" },
              { quote: "Our entire bootcamp uses Lumina. Placement rate went from 64% to 89%.", name: "Aisha W.", role: "Director", company: "Codepath" },
              { quote: "First product where AI feels actually useful, not gimmicky.", name: "Jonas M.", role: "Founding Eng", company: "Linear" },
            ].map((t, i) => (
              <div key={i} className={`rounded-2xl border p-6 transition-all hover:-translate-y-0.5 ${t.featured ? "md:col-span-1 md:row-span-2 border-primary/30 bg-gradient-to-br from-primary/5 via-card to-secondary/5 shadow-glow" : "border-border bg-card shadow-soft hover:shadow-elevated"}`}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="size-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className={`${t.featured ? "text-lg" : "text-sm"} font-medium leading-relaxed mb-6`}>"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="size-9 rounded-full bg-gradient-brand text-primary-foreground flex items-center justify-center text-xs font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-32">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Simple, transparent plans</h2>
            <p className="text-muted-foreground mt-4">Start free. Upgrade when you're ready to ship.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { name: "Free", price: "$0", desc: "For exploring.", features: ["1 resume", "3 templates", "Basic ATS check", "PDF export"], cta: "Get started", featured: false },
              { name: "Pro", price: "$12", desc: "For active job seekers.", features: ["Unlimited resumes", "All 120+ templates", "AI Optimizer + JD match", "20k AI tokens / mo", "Cover letters", "Tracking links"], cta: "Upgrade to Pro", featured: true },
              { name: "Enterprise", price: "Custom", desc: "For teams & schools.", features: ["SSO + admin panel", "Team templates", "Bulk export & seats", "Dedicated CSM", "Priority support"], cta: "Contact sales", featured: false },
            ].map((p) => (
              <div key={p.name} className={`relative rounded-3xl border p-7 transition-all hover:-translate-y-1 ${p.featured ? "border-primary bg-gradient-to-br from-primary/8 via-card to-secondary/8 shadow-glow md:scale-105" : "border-border bg-card shadow-soft hover:shadow-elevated"}`}>
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-block text-[10px] font-bold uppercase tracking-widest bg-foreground text-background px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
                  {p.price.startsWith("$") && p.price !== "$0" && <span className="text-sm text-muted-foreground">/mo</span>}
                </div>
                <Link to="/app/builder" className={`mt-7 w-full inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all ${p.featured ? "bg-primary text-primary-foreground hover:bg-primary-dark shadow-glow" : "border border-border bg-card hover:bg-muted"}`}>
                  {p.cta}
                </Link>
                <div className="mt-7 pt-6 border-t border-border">
                  <ul className="space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className={`size-4 mt-0.5 shrink-0 ${p.featured ? "text-primary" : "text-muted-foreground"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-32 max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Questions, answered.</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className={`rounded-2xl border bg-card transition-all overflow-hidden ${open ? "border-primary/30 shadow-soft" : "border-border"}`}>
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold pr-4">{f.q}</span>
                    <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-[fade-in_0.3s_ease-out]">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-32 relative rounded-[2rem] overflow-hidden border border-border bg-foreground text-background p-12 md:p-20 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.55_0.24_280_/_0.4),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_100%,oklch(0.62_0.22_300_/_0.3),transparent_60%)]" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 backdrop-blur px-3 py-1 text-xs font-semibold mb-6">
              <Sparkles className="size-3 text-primary" />
              Start free — no credit card required
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 max-w-2xl mx-auto leading-tight">
              Your next role is one resume away.
            </h2>
            <p className="text-background/70 max-w-xl mx-auto mb-9">
              Join 2.4M+ professionals using Lumina to land roles at top-tier companies.
            </p>
            <Link to="/app/builder" className="inline-flex items-center gap-2 rounded-xl bg-background text-foreground px-7 py-3.5 text-base font-bold hover:bg-background/90 hover:-translate-y-0.5 transition-all shadow-elevated">
              Create your resume — Free
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card mt-24">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
            <div className="col-span-2">
              <Logo />
              <p className="text-sm text-muted-foreground mt-4 max-w-xs">
                The AI resume builder for high-impact roles. Trusted by 2.4M+ professionals worldwide.
              </p>
              <div className="flex items-center gap-3 mt-6">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="size-9 rounded-xl border border-border bg-background hover:bg-muted flex items-center justify-center transition-colors">
                    <Icon className="size-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link to="/app/builder" className="hover:text-foreground transition-colors">Builder</Link></li>
                <li><Link to="/app/ats-checker" className="hover:text-foreground transition-colors">ATS Checker</Link></li>
                <li><Link to="/app/ai-tools" className="hover:text-foreground transition-colors">AI Assistant</Link></li>
                <li><Link to="/app/templates" className="hover:text-foreground transition-colors">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><Link to="/admin/dashboard" className="hover:text-foreground transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Legal</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">SOC 2</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">© 2026 Lumina AI, Inc. All rights reserved.</p>
            <p className="text-[10px] text-muted-foreground uppercase font-mono tracking-widest">Built in San Francisco · v2.4.1</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
