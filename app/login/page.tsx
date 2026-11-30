import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Bishopric members sign in to create, edit, and delete sacrament meeting programs.",
};

interface LoginPageProps {
  searchParams?: Promise<{ callbackUrl?: string }>;
}

export const instant = false;

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = params?.callbackUrl ?? "/meetings";

  return (
    <main className="mx-auto w-full max-w-sm px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Bishopric only</p>
      <h1 className="mt-2 mb-6 text-3xl font-bold text-slate-900">Sign in</h1>
      <LoginForm redirectTo={redirectTo} />
    </main>
  );
}
