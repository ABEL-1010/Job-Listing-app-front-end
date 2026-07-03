import Link from "next/link";
import {
  Search,
  MapPin,
  ArrowRight,
  Sparkles,
  BellRing,
  FileText,
  Globe,
  GraduationCap,
  Quote,
} from "lucide-react";
import { getJobs, getCompanies, CATEGORIES } from "@/app/lib/jobs";
import JobCard from "@/app/components/JobCard";
import SiteFooter from "@/app/components/SiteFooter";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Personalized AI matches",
    desc: "Get roles ranked to your skills and experience — not just any listing.",
  },
  {
    icon: BellRing,
    title: "Smart job alerts",
    desc: "Be the first to know when a role that fits you goes live.",
  },
  {
    icon: FileText,
    title: "Profile & CV builder",
    desc: "Build a standout profile and export a polished CV in minutes.",
  },
  {
    icon: Globe,
    title: "Access to global jobs",
    desc: "Discover remote and on-site opportunities from teams worldwide.",
  },
  {
    icon: GraduationCap,
    title: "Learning hub",
    desc: "Close skill gaps with curated pathways and grow your career.",
  },
];

const TESTIMONIALS = [
  {
    name: "Beatrice",
    role: "Data annotation specialist",
    quote:
      "The process is seamless and genuinely encouraging. I'm finally applying to jobs where I can be the best candidate — not just any candidate.",
  },
  {
    name: "Ahdan",
    role: "Regional manager",
    quote:
      "The jobs I see actually align with my skills and experience. The descriptions are clear and the application process is refreshingly simple.",
  },
];

export default function Home() {
  const jobs = getJobs();
  const latest = jobs.slice(0, 6);
  const companies = getCompanies();
  const locations = [
    "All locations",
    ...Array.from(new Set(jobs.map((j) => j.location))),
  ];

  return (
    <div className="relative isolate">
      {/* Amber wash at the top that fades into the page background toward the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-gradient-to-b from-amber-200 via-amber-100/50 to-transparent dark:from-amber-500/20 dark:via-amber-500/[.06] dark:to-transparent"
      />

      {/* ---- Hero ---- */}
      <section className="mx-auto max-w-4xl px-4 pb-14 pt-16 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-amber-100/60 px-3 py-1 text-sm font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <Sparkles className="h-4 w-4" />
          Trusted by 3M+ professionals
        </span>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
          Find your dream job
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Built for job seekers. Trusted by career builders and employers. Get
          accurate job matches, learning pathways and career advice — for free.
        </p>

        {/* Search bar */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm sm:flex-row sm:items-center sm:rounded-full">
          <div className="relative flex-1">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              placeholder="Job title, company, or skill"
              aria-label="Search jobs"
              className="w-full rounded-full bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none"
            />
          </div>
          <div className="relative sm:w-52">
            <MapPin
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <select
              aria-label="Location"
              defaultValue="All locations"
              className="w-full appearance-none rounded-full bg-transparent py-2.5 pl-10 pr-8 text-sm outline-none"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
          <a
            href="#latest-jobs"
            className="inline-flex items-center justify-center gap-1 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Find jobs
          </a>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          {jobs.length} open jobs to browse
        </p>

        {/* Popular searches */}
        <div className="mt-8">
          <p className="text-sm font-medium text-muted-foreground">
            Popular searches
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href="#latest-jobs"
                className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Latest jobs ---- */}
      <section
        id="latest-jobs"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:px-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Latest jobs
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fresh openings from teams hiring right now.
            </p>
          </div>
          <Link
            href="/"
            className="hidden shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
          >
            View all jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {latest.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* ---- Companies hiring now ---- */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Companies hiring now
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <div
              key={company.name}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-lg font-semibold text-primary">
                {company.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">{company.name}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {company.industry} · {company.location}
                </p>
              </div>
              <span className="ml-auto shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {company.openings} open
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            More than a job board — your career partner
          </h2>
          <p className="mt-3 text-muted-foreground">
            Precise job matches, skill growth, transparent feedback, and trusted
            opportunities worldwide.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent-foreground dark:text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Testimonials ---- */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Success stories from our community
          </h2>
          <p className="mt-3 text-muted-foreground">
            Inspiring stories from JobBoard users.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Quote className="h-6 w-6 text-primary" />
              <blockquote className="mt-3 text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-semibold text-primary">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground">
          <h2 className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Join 3M+ professionals and find the job that&apos;s made for you
          </h2>
          <Link
            href="/jobs/new"
            className="mt-6 inline-flex items-center gap-1 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-transform hover:scale-[1.02]"
          >
            Create account <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
