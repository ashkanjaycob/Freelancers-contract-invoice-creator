import type { Metadata } from "next";
import { RegisterForm, AuthBrandingPanel } from "@/components/auth";

export const metadata: Metadata = {
  title: "Create Account | Fast E-Contract",
  description: "Create your Fast E-Contract account to start sending and signing legally binding contracts.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen w-full bg-background overflow-hidden">
      <RegisterForm />
      <AuthBrandingPanel />
    </main>
  );
}
