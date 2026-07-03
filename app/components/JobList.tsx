"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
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
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, company, location, or skill…"
            className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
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
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "job" : "jobs"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-3 grid gap-4">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm text-muted-foreground">
            No jobs match your search. Try a different keyword or filter.
          </p>
        </div>
      )}
    </div>
  );
}
