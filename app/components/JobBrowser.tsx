"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, SlidersHorizontal, X } from "lucide-react";
import { type Job, type JobType } from "@/app/lib/jobs";
import JobCard from "./JobCard";

const TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
type Sort = "newest" | "salary";

export default function JobBrowser({
  jobs,
  locations,
}: {
  jobs: Job[];
  locations: string[];
}) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All locations");
  const [types, setTypes] = useState<JobType[]>([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("newest");

  const toggleType = (t: JobType) =>
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );

  const hasFilters =
    query.trim() !== "" ||
    location !== "All locations" ||
    types.length > 0 ||
    remoteOnly;

  const clearAll = () => {
    setQuery("");
    setLocation("All locations");
    setTypes([]);
    setRemoteOnly(false);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const salaryVal = (j: Job) => j.salaryMax ?? j.salaryMin ?? -1;
    return jobs
      .filter((job) => {
        if (location !== "All locations" && job.location !== location)
          return false;
        if (types.length && !types.includes(job.type)) return false;
        if (remoteOnly && !job.remote) return false;
        if (!q) return true;
        return (
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.location.toLowerCase().includes(q) ||
          job.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) =>
        sort === "salary"
          ? salaryVal(b) - salaryVal(a)
          : new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
  }, [jobs, query, location, types, remoteOnly, sort]);

  return (
    <div>
      {/* Search box — same layout as the landing hero */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm sm:flex-row sm:items-center sm:rounded-full"
      >
        <div className="relative flex-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Job title, company, or skill"
            aria-label="Search jobs"
            className="w-full rounded-full bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none"
          />
        </div>
        <div className="hidden h-6 w-px bg-border sm:block" />
        <div className="relative sm:w-52">
          <MapPin
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <select
            aria-label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full appearance-none rounded-full bg-transparent py-2.5 pl-10 pr-8 text-sm outline-none"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          See jobs
        </button>
      </form>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Filters */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </h2>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Job type
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TYPES.map((t) => {
                const active = types.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleType(t)}
                    aria-pressed={active}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                className="h-4 w-4 rounded accent-violet-600 dark:accent-violet-500"
              />
              Remote only
            </label>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "job" : "jobs"}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-md border border-border bg-card px-2 py-1.5 text-sm outline-none"
              >
                <option value="newest">Newest</option>
                <option value="salary">Salary</option>
              </select>
            </label>
          </div>

          {results.length > 0 ? (
            <div className="mt-4 grid gap-4">
              {results.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-border p-10 text-center">
              <p className="text-sm text-muted-foreground">
                No jobs match your filters. Try on broadning your search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
