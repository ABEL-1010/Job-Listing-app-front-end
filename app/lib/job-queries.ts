// Server-only data access. Never import this from a Client Component — it pulls
// in Prisma. Client-safe types/helpers live in `jobs.ts`.

import { db } from "./db";
import { parseDate, type Job, type Company, type NewJobInput } from "./jobs";
import type { JobType, ExperienceLevel } from "./job-options";

// The Prisma row shape we select (postedAt is a Date; type/level are plain strings).
type JobRow = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: string;
  level: string;
  salaryMin: number | null;
  salaryMax: number | null;
  description: string;
  tags: string[];
  postedAt: Date;
};

/** Local YYYY-MM-DD (matches the string format the UI helpers expect). */
function toISODate(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/** Map a DB row to the app's `Job` shape. */
function toJob(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    location: row.location,
    remote: row.remote,
    type: row.type as JobType,
    level: row.level as ExperienceLevel,
    salaryMin: row.salaryMin,
    salaryMax: row.salaryMax,
    description: row.description,
    tags: row.tags,
    postedAt: toISODate(row.postedAt),
  };
}

/** All jobs, newest first. */
export async function getJobs(): Promise<Job[]> {
  const rows = await db.job.findMany({ orderBy: { postedAt: "desc" } });
  return rows.map(toJob);
}

/** A single job by id, or null if it doesn't exist. */
export async function getJob(id: string): Promise<Job | null> {
  const row = await db.job.findUnique({ where: { id } });
  return row ? toJob(row) : null;
}

/** Unique companies with an opening count, for the "Companies hiring now" grid. */
export async function getCompanies(): Promise<Company[]> {
  const jobs = await getJobs();
  const byName = new Map<string, Company>();
  for (const job of jobs) {
    const existing = byName.get(job.company);
    if (existing) {
      existing.openings += 1;
    } else {
      byName.set(job.company, {
        name: job.company,
        location: job.location,
        industry: job.tags[0] ?? job.type,
        openings: 1,
      });
    }
  }
  return [...byName.values()];
}

/** Other open roles at the same company (newest first). */
export async function getCompanyJobs(job: Job, limit = 4): Promise<Job[]> {
  const rows = await db.job.findMany({
    where: { company: job.company, id: { not: job.id } },
    orderBy: { postedAt: "desc" },
    take: limit,
  });
  return rows.map(toJob);
}

/** Roles at *other* companies, ranked by how much they resemble `job`.
 *  Shared skills weigh most, then employment type, then location/remote. */
export async function getSimilarJobs(job: Job, limit = 4): Promise<Job[]> {
  const rows = await db.job.findMany({
    where: { company: { not: job.company }, id: { not: job.id } },
  });
  const jobs = rows.map(toJob);

  const score = (j: Job) => {
    let s = j.tags.filter((t) => job.tags.includes(t)).length * 3;
    if (j.type === job.type) s += 2;
    if (j.location === job.location) s += 1;
    if (j.remote === job.remote) s += 1;
    return s;
  };

  return jobs
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        parseDate(b.postedAt).getTime() - parseDate(a.postedAt).getTime()
    )
    .slice(0, limit);
}

/** Persist a new job. `postedAt` defaults to now() in the schema. */
export async function addJob(input: NewJobInput): Promise<Job> {
  const row = await db.job.create({
    data: {
      title: input.title,
      company: input.company,
      location: input.location,
      remote: input.remote,
      type: input.type,
      level: input.level,
      salaryMin: input.salaryMin,
      salaryMax: input.salaryMax,
      description: input.description,
      tags: input.tags,
    },
  });
  return toJob(row);
}
