import { Search, Bell, Moon, Sun, Crown, ChevronDown, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { clearSession, getSession } from "@/lib/auth";

export function AppTopbar({ title, subtitle }: { title?: string; subtitle?: string }) {
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();
  const session = getSession();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="h-16 sticky top-0 z-30 glass border-b border-border flex items-center justify-between px-6 lg:px-8">
      <div className="flex items-center gap-6 min-w-0">
        {title && (
          <div className="hidden md:block min-w-0">
            <h1 className="text-sm font-bold truncate">{title}</h1>
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg bg-muted/60 border border-transparent focus-within:border-primary/30 transition-colors w-64">
          <Search className="size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search resumes, templates..."
            className="bg-transparent text-sm w-full outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden lg:inline-flex h-5 px-1.5 items-center rounded border border-border bg-background text-[10px] font-mono text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        <div className="hidden md:flex items-center gap-1.5 px-2.5 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-semibold">Saved</span>
        </div>

        <button
          onClick={() => setDark((d) => !d)}
          className="size-9 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>

        <button className="size-9 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center relative">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary" />
        </button>

        <button className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-lg bg-gradient-brand text-white text-xs font-semibold shadow-glow hover:opacity-90 transition-opacity">
          <Crown className="size-3.5" />
          Upgrade Pro
        </button>

        <button
          onClick={() => {
            clearSession();
            navigate({ to: "/login", replace: true });
          }}
          className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors"
          aria-label="Sign out"
        >
          <LogOut className="size-3.5" />
          Sign out
        </button>

        <button className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-lg hover:bg-muted transition-colors">
          <div className="size-7 rounded-full bg-gradient-brand text-white text-xs font-bold flex items-center justify-center">
            {session?.user.name
              ?.split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase() || "JA"}
          </div>
          <ChevronDown className="size-3.5 text-muted-foreground hidden md:block" />
        </button>
      </div>
    </header>
  );
}
