import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/notifications")({
  head: () => ({ meta: [{ title: "Admin · Notifications — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Comms" title="Notifications" description="Broadcasts, emails, and in-app alerts." />,
});
