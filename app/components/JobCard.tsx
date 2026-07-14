import Link from "next/link";
import { type Job, formatSalary, relativeTime } from "@/app/lib/jobs";

const typeStyles: Record<Job["type"], string> = {
  "Full-time":
    "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/20",
  "Part-time":
    "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-400/20",
  Contract:
    "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-400/20",
  Internship:
    "bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-400/20",
};

export default function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job);

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
    >
      <span
        aria-hidden
        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-lg font-semibold text-primary"
      >
        {job.company.charAt(0)}
      </span>

      <div className="min-w-0 flex-1">
        {/* Title + type */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
              {job.title}
            </h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {job.company}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${typeStyles[job.type]}`}
          >
            {job.type}
          </span>
        </div>

        {/* Meta line */}
        <p className="mt-2 truncate text-sm text-muted-foreground">
          {job.location}
          {job.remote && <> · Remote</>}
          {` · ${job.level}`}
          {salary && (
            <>
              {" · "}
              <span className="font-medium text-foreground">{salary}</span>
            </>
          )}
        </p>

        {/* Tags + posted */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {relativeTime(job.postedAt)}
          </span>
        </div>
      </div>
    </Link>
  );
}
