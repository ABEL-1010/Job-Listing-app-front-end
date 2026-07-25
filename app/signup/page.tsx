import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentUser } from "@/app/lib/session";

export const metadata: Metadata = { title: "Create account — JobBoard" };

export default async function SignupPage() {
  if (await getCurrentUser()) redirect("/jobs");

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
      <p className="mt-1 mb-8 text-muted-foreground">
        Join JobBoard to save searches and post openings.
      </p>
      <AuthForm mode="signup" />
    </div>
  );
}
