export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="size-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-glow">
        <div className="size-3.5 bg-white rounded-sm rotate-45" />
      </div>
      {!collapsed && (
        <span className="text-lg font-bold tracking-tight uppercase">Lumina</span>
      )}
    </div>
  );
}
