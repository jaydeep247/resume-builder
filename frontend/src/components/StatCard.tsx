import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "default",
  children,
}: {
  label: string;
  value: ReactNode;
  delta?: string;
  icon?: LucideIcon;
  tone?: "default" | "dark";
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-6 transition-all hover:shadow-elevated group ${
        dark
          ? "bg-foreground text-background border-foreground"
          : "bg-card border-border shadow-soft"
      }`}
    >
      {dark && (
        <div className="absolute -right-6 -bottom-6 size-28 bg-primary/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
      )}
      <div className="relative z-10 flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {Icon && (
            <div
              className={`size-7 rounded-lg flex items-center justify-center ${
                dark ? "bg-white/10" : "bg-primary/10 text-primary"
              }`}
            >
              <Icon className="size-3.5" />
            </div>
          )}
          <span
            className={`text-[11px] font-bold uppercase tracking-wider ${
              dark ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            {label}
          </span>
        </div>
        {delta && (
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {delta}
          </span>
        )}
      </div>
      <div className={`relative z-10 text-3xl font-extrabold tracking-tight ${dark ? "text-white" : ""}`}>
        {value}
      </div>
      {children && <div className="relative z-10 mt-4">{children}</div>}
    </div>
  );
}
