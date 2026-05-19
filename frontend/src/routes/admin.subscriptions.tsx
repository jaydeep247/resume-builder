import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/subscriptions")({
  head: () => ({ meta: [{ title: "Admin · Subscriptions — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Billing" title="Subscriptions" description="Manage plans, trials, and downgrades." />,
});
