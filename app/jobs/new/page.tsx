import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import JobForm from "@/app/components/JobForm";

export const metadata: Metadata = {
  title: "Post a job — JobBoard",
  description: "Publish an opening and reach millions of professionals.",
};

export default function NewJobPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs
      </Link>

      <header className="mb-8 mt-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Post a job
        </h1>
        <p className="mt-1 text-muted-foreground">
          Fill in the details below. Your posting goes live immediately.
        </p>
      </header>

      <JobForm />
    </div>
  );
}
