import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentUser } from "@/app/lib/session";

export const metadata: Metadata = { title: "Sign in — JobBoard" };

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/jobs");

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1 mb-8 text-muted-foreground">
        Sign in to post jobs and manage your account.
      </p>
      <AuthForm mode="login" />
    </div>
  );
}
