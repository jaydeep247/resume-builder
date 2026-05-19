import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "Admin · Settings — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Configuration" title="Platform Settings" description="Auth providers, API keys, branding." />,
});
