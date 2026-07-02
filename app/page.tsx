import { getJobs } from "@/app/lib/jobs";
import JobList from "@/app/components/JobList";

export default function Home() {
  const jobs = getJobs();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="mb-10 text-center sm:mb-12">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Find your next role
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-zinc-600 dark:text-zinc-400">
          Browse {jobs.length} open positions from teams hiring right now.
        </p>
      </section>

      <JobList jobs={jobs} />
    </div>
  );
}
