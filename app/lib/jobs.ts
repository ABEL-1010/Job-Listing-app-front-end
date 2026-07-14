// Shared Job type + mock data.
// When we wire up Postgres/Prisma, `getJobs`/`getJob` become DB queries and the
// pages/components below won't need to change.

import type { JobType, ExperienceLevel } from "./job-options";

export type { JobType, ExperienceLevel };

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: JobType;
  level: ExperienceLevel;
  salaryMin: number | null;
  salaryMax: number | null;
  description: string;
  tags: string[];
  postedAt: string; // ISO date string
}

/** ISO date (YYYY-MM-DD) for N days before today.
 *  Mock postings are dated relative to now so "Latest jobs" always reads as
 *  fresh. Once these come from Postgres, real `postedAt` values replace this. */
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  // Build from local parts — toISOString() would shift to UTC and skew the date.
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export const jobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Full-time",
    level: "Senior",
    salaryMin: 150000,
    salaryMax: 190000,
    description:
      "Build delightful, accessible interfaces with React and TypeScript. You'll own features end to end and mentor other engineers on the frontend team.",
    tags: ["React", "TypeScript", "Next.js"],
    postedAt: daysAgo(3),
  },
  {
    id: "2",
    title: "Product Designer",
    company: "Fable Studio",
    location: "Remote",
    remote: true,
    type: "Full-time",
    level: "Mid",
    salaryMin: 110000,
    salaryMax: 140000,
    description:
      "Shape the look and feel of our product from research through high-fidelity design. Partner closely with engineering to ship polished experiences.",
    tags: ["Figma", "UX", "Design Systems"],
    postedAt: daysAgo(1),
  },
  {
    id: "3",
    title: "Backend Engineer (Go)",
    company: "Meridian Data",
    location: "Austin, TX",
    remote: false,
    type: "Full-time",
    level: "Senior",
    salaryMin: 130000,
    salaryMax: 170000,
    description:
      "Design and scale the services that power our analytics platform. Strong fundamentals in distributed systems and databases expected.",
    tags: ["Go", "Postgres", "gRPC"],
    postedAt: daysAgo(6),
  },
  {
    id: "4",
    title: "Marketing engineering intern",
    company: "Brightside",
    location: "New York, NY",
    remote: false,
    type: "Internship",
    level: "Junior",
    salaryMin: null,
    salaryMax: null,
    description:
      "Support campaigns across social, email, and content. A great role for a student looking to learn modern growth marketing hands-on.",
    tags: ["Content", "Social", "Analytics"],
    postedAt: daysAgo(0),
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "Cloudpeak",
    location: "Remote",
    remote: true,
    type: "Contract",
    level: "Mid",
    salaryMin: 90,
    salaryMax: 130,
    description:
      "Own our CI/CD pipelines and Kubernetes infrastructure. 6-month contract with strong potential to convert to full-time.",
    tags: ["Kubernetes", "AWS", "Terraform"],
    postedAt: daysAgo(11),
  },
  {
    id: "6",
    title: "Data Analyst",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Part-time",
    level: "Junior",
    salaryMin: 60000,
    salaryMax: 80000,
    description:
      "Turn raw product data into insights that drive decisions. SQL fluency and a knack for clear storytelling with data required.",
    tags: ["SQL", "Python", "Tableau"],
    postedAt: daysAgo(2),
  },
];

export function getJobs(): Job[] {
  // Newest first.
  return [...jobs].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );
}

export interface Company {
  name: string;
  location: string;
  industry: string; // derived from the first tag of the company's newest job
  openings: number;
}

/** Unique companies with an opening count, for the "Companies hiring now" grid. */
export function getCompanies(): Company[] {
  const byName = new Map<string, Company>();
  for (const job of getJobs()) {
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

/** Popular category filters shown on the landing page. */
export const CATEGORIES = [
  "Software Development",
  "Design & Product",
  "Sales & Marketing",
  "Finance & Accounting",
  "Data & Analytics",
  "Operations & Management",
] as const;

export function getJob(id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}

export type NewJobInput = Omit<Job, "id" | "postedAt">;

/** Adds a posting to the in-memory store and returns it.
 *  NOTE: this lives in process memory, so it resets on server restart and is
 *  not shared across instances. This is the exact seam where a Prisma
 *  `prisma.job.create()` call replaces it once Postgres is wired up. */
export function addJob(input: NewJobInput): Job {
  const nextId =
    Math.max(0, ...jobs.map((j) => Number(j.id) || 0)) + 1;
  const job: Job = {
    ...input,
    id: String(nextId),
    postedAt: daysAgo(0),
  };
  jobs.unshift(job);
  return job;
}

/** Other open roles at the same company (newest first). */
export function getCompanyJobs(job: Job, limit = 4): Job[] {
  return getJobs()
    .filter((j) => j.id !== job.id && j.company === job.company)
    .slice(0, limit);
}

/** Roles at *other* companies, ranked by how much they resemble `job`.
 *  Shared skills weigh most, then employment type, then location/remote. */
export function getSimilarJobs(job: Job, limit = 4): Job[] {
  const score = (j: Job) => {
    let s = j.tags.filter((t) => job.tags.includes(t)).length * 3;
    if (j.type === job.type) s += 2;
    if (j.location === job.location) s += 1;
    if (j.remote === job.remote) s += 1;
    return s;
  };

  return getJobs()
    .filter((j) => j.id !== job.id && j.company !== job.company)
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        parseDate(b.postedAt).getTime() - parseDate(a.postedAt).getTime()
    )
    .slice(0, limit);
}

/** Formats a salary range for display, handling hourly (contract) vs annual. */
export function formatSalary(job: Job): string | null {
  if (job.salaryMin == null || job.salaryMax == null) return null;
  const hourly = job.type === "Contract";
  const fmt = (n: number) =>
    hourly ? `$${n}` : `$${Math.round(n / 1000)}k`;
  return `${fmt(job.salaryMin)} – ${fmt(job.salaryMax)}${hourly ? "/hr" : "/yr"}`;
}

/** Parses a date-only string as *local* midnight (plain `new Date("2026-07-14")`
 *  would parse as UTC and drift by the timezone offset). */
export function parseDate(iso: string): Date {
  return new Date(iso.includes("T") ? iso : `${iso}T00:00:00`);
}

/** Whole local calendar days between `iso` and today. */
export function daysSince(iso: string): number {
  const startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round(
    (startOfDay(new Date()) - startOfDay(parseDate(iso))) / 86_400_000
  );
}

const HOURS_PER_YEAR = 2080;

/** Contract pay is quoted hourly, everything else annually. Normalize to a
 *  yearly figure so salary filtering/sorting compares like with like. */
export function annualSalary(job: Job): { min: number; max: number } | null {
  if (job.salaryMin == null || job.salaryMax == null) return null;
  const factor = job.type === "Contract" ? HOURS_PER_YEAR : 1;
  return { min: job.salaryMin * factor, max: job.salaryMax * factor };
}

/** e.g. "2 days ago" — compares local calendar days, so it never drifts. */
export function relativeTime(iso: string): string {
  const days = daysSince(iso);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return "1 week ago";
  return `${weeks} weeks ago`;
}
