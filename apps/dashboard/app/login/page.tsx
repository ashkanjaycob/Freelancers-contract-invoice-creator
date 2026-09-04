import type { Metadata } from "next";
import { LoginForm, AuthBrandingPanel } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign In | Fast E-Contract",
  description: "Sign in to your Fast E-Contract account to manage and execute legal agreements.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full bg-background overflow-hidden">
      <LoginForm />
      <AuthBrandingPanel />
    </main>
  );
}
