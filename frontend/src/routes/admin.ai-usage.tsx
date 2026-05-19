import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/ai-usage")({
  head: () => ({ meta: [{ title: "Admin · AI Usage — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Gateway" title="AI Usage" description="Token consumption, model split, and gateway health." />,
});
