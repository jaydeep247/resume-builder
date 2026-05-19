import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
export const Route = createFileRoute("/admin/resumes")({
  head: () => ({ meta: [{ title: "Admin · Resumes — Lumina" }] }),
  component: () => <ComingSoon eyebrow="Content" title="All Resumes" description="Browse every resume generated on the platform." />,
});
