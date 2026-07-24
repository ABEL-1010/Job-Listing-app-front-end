// Shared Job types + pure, client-safe helpers (formatting, salary math, dates).
// All database access lives in `job-queries.ts` (server-only) so this module can
// be safely imported by Client Components without bundling Prisma.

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
  postedAt: string; // ISO date string (YYYY-MM-DD)
}

export interface Company {
  name: string;
  location: string;
  industry: string; // derived from the first tag of the company's newest job
  openings: number;
}

/** Shape accepted when creating a job (id + postedAt are assigned by the DB). */
export type NewJobInput = Omit<Job, "id" | "postedAt">;

/** Popular category filters shown on the landing page. */
export const CATEGORIES = [
  "Software Development",
  "Design & Product",
  "Sales & Marketing",
  "Finance & Accounting",
  "Data & Analytics",
  "Operations & Management",
] as const;

/** Formats a salary range for display, handling hourly (contract) vs annual. */
export function formatSalary(job: Job): string | null {
  if (job.salaryMin == null || job.salaryMax == null) return null;
  const hourly = job.type === "Contract";
  const fmt = (n: number) => (hourly ? `$${n}` : `$${Math.round(n / 1000)}k`);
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
