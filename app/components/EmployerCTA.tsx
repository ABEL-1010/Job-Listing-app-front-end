import Link from "next/link";
import { Briefcase, ArrowRight } from "lucide-react";

export default function EmployerCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-100 to-amber-50 p-8 dark:border-amber-500/20 dark:from-amber-500/10 dark:to-transparent sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="flex items-start gap-4">
          <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-500 text-white sm:grid">
            <Briefcase className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-amber-950 dark:text-amber-100 sm:text-3xl">
              Hiring? List with us
            </h2>
            <p className="mt-1 max-w-md text-amber-900/80 dark:text-amber-200/80">
              Reach thousands of local job seekers. Post your first opening in
              minutes.
            </p>
          </div>
        </div>
        <Link
          href="/jobs/new"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Post a job
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
