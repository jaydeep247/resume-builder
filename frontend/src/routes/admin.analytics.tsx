import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/analytics")({
  head: () => ({ meta: [{ title: "Admin · Analytics — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Insights" title="Platform Analytics" description="Active users, retention, and conversion funnels." />,
});
