import type { Metadata } from "next";
import { getJobs } from "@/app/lib/job-queries";
import JobBrowser from "@/app/components/JobBrowser";

export const metadata: Metadata = {
  title: "Browse jobs — JobBoard",
  description: "Search and filter open roles.",
};

// Always reflect the current database (new postings appear immediately).
export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const jobs = await getJobs();
  const locations = [
    "All locations",
    ...Array.from(new Set(jobs.map((j) => j.location))),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Browse jobs
        </h1>
        <p className="mt-1 text-muted-foreground">
          {jobs.length} open roles — find your next move.
        </p>
      </header>

      <JobBrowser jobs={jobs} locations={locations} />
    </div>
  );
}
