// Shared Job type + mock data.
// When we wire up Postgres/Prisma, `getJobs`/`getJob` become DB queries and the
// pages/components below won't need to change.

export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: JobType;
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
  return d.toISOString().slice(0, 10);
}

export const jobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Full-time",
    salaryMin: 150000,
    salaryMax: 190000,
    description:
      "Build delightful, accessible interfaces with React and TypeScript. You'll own features end to end and mentor other engineers on the frontend team.",
    tags: ["React", "TypeScript", "Next.js"],
    postedAt: "2026-06-28",
  },
  {
    id: "2",
    title: "Product Designer",
    company: "Fable Studio",
    location: "Remote",
    remote: true,
    type: "Full-time",
    salaryMin: 110000,
    salaryMax: 140000,
    description:
      "Shape the look and feel of our product from research through high-fidelity design. Partner closely with engineering to ship polished experiences.",
    tags: ["Figma", "UX", "Design Systems"],
    postedAt: "2026-06-30",
  },
  {
    id: "3",
    title: "Backend Engineer (Go)",
    company: "Meridian Data",
    location: "Austin, TX",
    remote: false,
    type: "Full-time",
    salaryMin: 130000,
    salaryMax: 170000,
    description:
      "Design and scale the services that power our analytics platform. Strong fundamentals in distributed systems and databases expected.",
    tags: ["Go", "Postgres", "gRPC"],
    postedAt: "2026-06-25",
  },
  {
    id: "4",
    title: "Marketing engineering intern",
    company: "Brightside",
    location: "New York, NY",
    remote: false,
    type: "Internship",
    salaryMin: null,
    salaryMax: null,
    description:
      "Support campaigns across social, email, and content. A great role for a student looking to learn modern growth marketing hands-on.",
    tags: ["Content", "Social", "Analytics"],
    postedAt: "2026-07-01",
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "Cloudpeak",
    location: "Remote",
    remote: true,
    type: "Contract",
    salaryMin: 90,
    salaryMax: 130,
    description:
      "Own our CI/CD pipelines and Kubernetes infrastructure. 6-month contract with strong potential to convert to full-time.",
    tags: ["Kubernetes", "AWS", "Terraform"],
    postedAt: "2026-06-20",
  },
  {
    id: "6",
    title: "Data Analyst",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Part-time",
    salaryMin: 60000,
    salaryMax: 80000,
    description:
      "Turn raw product data into insights that drive decisions. SQL fluency and a knack for clear storytelling with data required.",
    tags: ["SQL", "Python", "Tableau"],
    postedAt: "2026-06-29",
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

/** Formats a salary range for display, handling hourly (contract) vs annual. */
export function formatSalary(job: Job): string | null {
  if (job.salaryMin == null || job.salaryMax == null) return null;
  const hourly = job.type === "Contract";
  const fmt = (n: number) =>
    hourly ? `$${n}` : `$${Math.round(n / 1000)}k`;
  return `${fmt(job.salaryMin)} – ${fmt(job.salaryMax)}${hourly ? "/hr" : "/yr"}`;
}

/** e.g. "2 days ago" */
export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const days = Math.round((Date.now() - then) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.round(days / 7);
  if (weeks === 1) return "1 week ago";
  return `${weeks} weeks ago`;
}
