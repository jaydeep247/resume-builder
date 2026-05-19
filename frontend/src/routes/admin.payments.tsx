import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/payments")({
  head: () => ({ meta: [{ title: "Admin · Payments — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Finance" title="Payments" description="Charges, refunds, and reconciliation." />,
});
