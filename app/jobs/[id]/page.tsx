import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Globe,
  Banknote,
  Clock,
  Building2,
  Share2,
} from "lucide-react";
import {
  jobs,
  getJob,
  getCompanyJobs,
  getSimilarJobs,
  formatSalary,
  relativeTime,
  parseDate,
  type Job,
} from "@/app/lib/jobs";
import JobCard from "@/app/components/JobCard";

const typeStyles: Record<Job["type"], string> = {
  "Full-time":
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  "Part-time": "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  Contract: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Internship:
    "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
};

// Prerender a static page for every job.
export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = getJob(id);
  if (!job) return { title: "Job not found — JobBoard" };
  return {
    title: `${job.title} · ${job.company} — JobBoard`,
    description: job.description,
  };
}

function fullDate(iso: string) {
  return parseDate(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJob(id);
  if (!job) notFound();

  const salary = formatSalary(job);
  const companyJobs = getCompanyJobs(job);
  const similar = getSimilarJobs(job);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs directory
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {/* ---- Main ---- */}
        <div className="lg:col-span-2">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-2xl font-semibold text-primary">
              {job.company.charAt(0)}
            </span>
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {job.title}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                <Building2 className="h-4 w-4" />
                {job.company}
              </p>
            </div>
          </div>

          {/* Meta row */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {job.location}
            </span>
            {job.remote && (
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4" />
                Remote
              </span>
            )}
            {salary && (
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <Banknote className="h-4 w-4" />
                {salary}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              Posted {relativeTime(job.postedAt)}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${typeStyles[job.type]}`}
            >
              {job.type}
            </span>
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <hr className="my-8 border-border" />

          <section>
            <h2 className="text-lg font-semibold">About this role</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {job.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-sm text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* ---- Apply sidebar ---- */}
        <aside className="lg:col-span-1">
          <div className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
            <p className="text-sm text-muted-foreground">Compensation</p>
            <p className="mt-1 text-xl font-semibold">
              {salary ?? "Not disclosed"}
            </p>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Employment</dt>
                <dd className="font-medium">{job.type}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Experience</dt>
                <dd className="font-medium">{job.level}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium">{job.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Remote</dt>
                <dd className="font-medium">{job.remote ? "Yes" : "No"}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Posted</dt>
                <dd className="font-medium">{fullDate(job.postedAt)}</dd>
              </div>
            </dl>

            <a
              href={`mailto:jobs@jobboard.example?subject=${encodeURIComponent(
                `Application: ${job.title} at ${job.company}`
              )}`}
              className="mt-6 flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Apply now
            </a>
            <button
              type="button"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              <Share2 className="h-4 w-4" />
              Share
            </button>
          </div>
        </aside>
      </div>

      {/* ---- More roles at this company ---- */}
      {companyJobs.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight">
            More roles at {job.company}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {companyJobs.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        </section>
      )}

      {/* ---- Similar roles elsewhere ---- */}
      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">Similar roles</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Matched on skills, employment type, and location.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {similar.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
