"use client";

import { useMemo, useState } from "react";
import { type Job, type JobType } from "@/app/lib/jobs";
import JobCard from "./JobCard";

const FILTERS: (JobType | "All")[] = [
  "All",
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

export default function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<JobType | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (type !== "All" && job.type !== type) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [jobs, query, type]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
          >
            🔍
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, company, location, or skill…"
            className="w-full rounded-full border border-black/[.12] bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-foreground dark:border-white/[.15] dark:bg-white/[.03]"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setType(f)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              type === f
                ? "bg-foreground text-background"
                : "bg-black/[.04] text-zinc-600 hover:bg-black/[.08] dark:bg-white/[.06] dark:text-zinc-300 dark:hover:bg-white/[.1]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-zinc-500">
        {filtered.length} {filtered.length === 1 ? "job" : "jobs"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-3 grid gap-4">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-black/[.12] p-10 text-center dark:border-white/[.15]">
          <p className="text-sm text-zinc-500">
            No jobs match your search. Try a different keyword or filter.
          </p>
        </div>
      )}
    </div>
  );
}
