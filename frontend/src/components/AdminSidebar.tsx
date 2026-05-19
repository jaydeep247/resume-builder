import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  FileText,
  LayoutTemplate,
  Sparkles,
  BarChart3,
  CreditCard,
  Receipt,
  FileBarChart,
  Bell,
  Settings,
} from "lucide-react";
import { Logo } from "./Logo";

const items = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Resumes", url: "/admin/resumes", icon: FileText },
  { title: "Templates", url: "/admin/templates", icon: LayoutTemplate },
  { title: "AI Usage", url: "/admin/ai-usage", icon: Sparkles },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Payments", url: "/admin/payments", icon: CreditCard },
  { title: "Subscriptions", url: "/admin/subscriptions", icon: Receipt },
  { title: "Reports", url: "/admin/reports", icon: FileBarChart },
  { title: "Notifications", url: "/admin/notifications", icon: Bell },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar sticky top-0 h-screen">
      <div className="h-16 flex items-center justify-between px-6 border-b border-border">
        <Link to="/">
          <Logo />
        </Link>
        <span className="text-[9px] font-bold uppercase tracking-widest bg-foreground text-background px-1.5 py-0.5 rounded">
          Admin
        </span>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70 px-3 pb-2">
          Control Panel
        </div>
        {items.map((item) => {
          const active = pathname === item.url || (item.url === "/admin/dashboard" && pathname === "/admin");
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

      <div className="m-3 p-3 rounded-xl border border-border bg-card flex items-center gap-3">
        <div className="size-9 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center">
          AD
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold truncate">Admin Console</p>
          <p className="text-[10px] text-muted-foreground truncate">root@lumina.ai</p>
        </div>
      </div>
    </aside>
  );
}
