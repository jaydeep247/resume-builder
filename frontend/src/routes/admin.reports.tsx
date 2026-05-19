import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: [{ title: "Admin · Reports — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Exports" title="Reports" description="Generate and download scheduled reports." />,
});
