import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FileEdit,
  FileText,
  LayoutTemplate,
  Sparkles,
  ShieldCheck,
  Mail,
  BarChart3,
  Settings,
  Crown,
} from "lucide-react";
import { Logo } from "./Logo";

const items = [
  { title: "Dashboard", url: "/app/dashboard", icon: LayoutDashboard },
  { title: "Resume Builder", url: "/app/builder", icon: FileEdit },
  { title: "My Resumes", url: "/app/resumes", icon: FileText },
  { title: "Templates", url: "/app/templates", icon: LayoutTemplate },
  { title: "AI Tools", url: "/app/ai-tools", icon: Sparkles },
  { title: "ATS Checker", url: "/app/ats-checker", icon: ShieldCheck },
  { title: "Cover Letter", url: "/app/cover-letter", icon: Mail },
  { title: "Analytics", url: "/app/analytics", icon: BarChart3 },
];

const bottomItems = [
  { title: "Settings", url: "/app/settings", icon: Settings },
  { title: "Subscription", url: "/app/subscription", icon: Crown },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar sticky top-0 h-screen">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <Link to="/">
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70 px-3 pb-2">
          Workspace
        </div>
        {items.map((item) => {
          const active = pathname === item.url || (item.url === "/app/dashboard" && pathname === "/app");
          return (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="size-4" />
              {item.title}
            </Link>
          );
        })}

        <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70 px-3 pt-6 pb-2">
          Account
        </div>
        {bottomItems.map((item) => {
          const active = pathname === item.url;
          return (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="size-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 p-4 rounded-xl bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border border-primary/15">
        <div className="flex items-center gap-2 mb-2">
          <Crown className="size-4 text-primary" />
          <span className="text-xs font-bold text-primary">Pro Plan</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-snug">
          Unlimited AI optimizations, all templates, priority export.
        </p>
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full w-3/5 bg-gradient-brand" />
        </div>
        <p className="mt-2 text-[10px] font-mono text-muted-foreground">
          12.4k / 20k tokens
        </p>
      </div>
    </aside>
  );
}
