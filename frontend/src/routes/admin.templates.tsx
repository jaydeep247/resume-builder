import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/templates")({
  head: () => ({ meta: [{ title: "Admin · Templates — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Library" title="Template Management" description="Add, retire, or feature templates in the gallery." />,
});
