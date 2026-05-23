import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, LoaderCircle, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { apiUrl } from "@/lib/api";
import { getSession, loginUser, registerUser, saveSession, type AuthSession, validateSession } from "@/lib/auth";

type AuthMode = "login" | "register";

type AuthScreenProps = {
  mode: AuthMode;
};

const stats = [
  { label: "ATS pass rate", value: "99.8%" },
  { label: "Avg. setup time", value: "2 min" },
  { label: "Saved resumes", value: "2.4M+" },
];

export function AuthScreen({ mode }: AuthScreenProps) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [backendReady, setBackendReady] = useState<boolean | null>(null);

  const isLogin = mode === "login";
  const title = isLogin ? "Welcome back" : "Create your account";
  const description = isLogin
    ? "Sign in to continue optimizing resumes, tracking applications, and exporting polished PDFs."
    : "Create a workspace to start building ATS-ready resumes in minutes.";

  useEffect(() => {
    let cancelled = false;

    async function redirectIfAuthenticated() {
      if (!getSession()) {
        return;
      }

      const session = await validateSession();
      if (session && !cancelled) {
        navigate({ to: "/app/dashboard", replace: true });
      }
    }

    redirectIfAuthenticated();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  useEffect(() => {
    let cancelled = false;

    async function checkBackend() {
      try {
        const response = await fetch(apiUrl("/api/health"));
        if (!cancelled) {
          setBackendReady(response.ok);
        }
      } catch {
        if (!cancelled) {
          setBackendReady(false);
        }
      }
    }

    checkBackend();
    const intervalId = window.setInterval(checkBackend, 5000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  const actionLabel = useMemo(() => {
    return isLogin ? "Sign in" : "Create account";
  }, [isLogin]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const session: AuthSession = isLogin
        ? await loginUser({ email, password })
        : await registerUser({ name, email, password });

      saveSession(session);
      navigate({ to: "/app/dashboard", replace: true });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to continue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 size-[520px] rounded-full bg-primary/15 blur-3xl animate-[pulse-glow_5s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-40 size-[640px] rounded-full bg-secondary/20 blur-3xl animate-[pulse-glow_7s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,transparent_0%,var(--background)_70%)]" />
      </div>

      <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <aside className="relative hidden overflow-hidden border-r border-border/60 bg-gradient-to-br from-background via-muted/40 to-background lg:flex">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(255,255,255,0.35)_50%,transparent_100%)] opacity-20" />
          <div className="relative flex flex-col justify-between p-10 xl:p-14">
            <div className="space-y-10">
              <Logo />
              <div className="max-w-xl space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold shadow-soft">
                  <Sparkles className="size-3.5 text-primary" />
                  Secure access to Lumina
                </span>
                <h1 className="text-5xl font-extrabold tracking-[-0.05em] xl:text-6xl leading-[0.95]">
                  Build stronger resumes with less friction.
                </h1>
                <p className="max-w-lg text-base leading-7 text-muted-foreground">
                  Use one account to manage resumes, AI rewrites, ATS checks, and exports. Everything is saved and synced inside your workspace.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-border bg-card/80 p-4 shadow-soft backdrop-blur">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">{item.label}</p>
                  <p className="mt-2 text-2xl font-extrabold tracking-tight">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex items-center justify-center px-6 py-10 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <Logo />
              <Link to={isLogin ? "/register" : "/login"} className="text-sm font-semibold text-primary">
                {isLogin ? "Create account" : "Sign in"}
              </Link>
            </div>

            <div className="rounded-3xl border border-border bg-card/90 p-6 shadow-elevated backdrop-blur-xl sm:p-8">
              <div className="mb-6 space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Lumina Auth</p>
                <h2 className="text-3xl font-extrabold tracking-[-0.04em]">{title}</h2>
                <p className="text-sm leading-6 text-muted-foreground">{description}</p>
              </div>

              {backendReady === false && (
                <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
                  Backend not reachable. Start the API server and make sure <span className="font-semibold">VITE_API_BASE_URL</span> points to the correct backend URL.
                </div>
              )}

              <form className="space-y-4" onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Full name</Label>
                    <div className="relative">
                      <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Jordan Alexander"
                        className="h-11 pl-10"
                        required={!isLogin}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    className="h-11"
                    required
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </div>
                )}

                <Button type="submit" className="h-11 w-full rounded-xl text-sm font-semibold" disabled={loading}>
                  {loading ? <LoaderCircle className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
                  {loading ? "Working..." : actionLabel}
                </Button>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-primary" />
                    JWT-powered auth via /api/auth
                  </span>
                  {isLogin ? (
                    <Link to="/register" className="font-semibold text-primary hover:underline">
                      Need an account?
                    </Link>
                  ) : (
                    <Link to="/login" className="font-semibold text-primary hover:underline">
                      Already have one?
                    </Link>
                  )}
                </div>
              </form>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Protected workspace access. Resume data stays in your account and the JWT stays in local storage on this device.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
