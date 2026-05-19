import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/AuthScreen";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Lumina" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  return <AuthScreen mode="register" />;
}
