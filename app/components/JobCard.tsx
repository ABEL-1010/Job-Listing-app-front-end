import Link from "next/link";
import { type Job, formatSalary, relativeTime } from "@/app/lib/jobs";

const typeStyles: Record<Job["type"], string> = {
  "Full-time":
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  "Part-time":
    "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  Contract:
    "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Internship:
    "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
};

export default function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job);

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group block rounded-xl border border-black/[.08] bg-white p-5 transition-all hover:border-black/20 hover:shadow-sm dark:border-white/[.12] dark:bg-white/[.02] dark:hover:border-white/25"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold tracking-tight text-foreground group-hover:underline">
            {job.title}
          </h3>
          <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
            {job.company}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${typeStyles[job.type]}`}
        >
          {job.type}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1">
          <span aria-hidden>📍</span>
          {job.location}
        </span>
        {job.remote && (
          <span className="inline-flex items-center gap-1">
            <span aria-hidden>🌐</span>
            Remote
          </span>
        )}
        {salary && (
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <span aria-hidden>💰</span>
            {salary}
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {job.description}
      </p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {job.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-black/[.04] px-2 py-0.5 text-xs text-zinc-700 dark:bg-white/[.06] dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="shrink-0 text-xs text-zinc-500">
          {relativeTime(job.postedAt)}
        </span>
      </div>
    </Link>
  );
}
