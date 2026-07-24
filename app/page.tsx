import Link from "next/link";
import Image from "next/image";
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
import { CATEGORIES } from "@/app/lib/jobs";
import { getJobs, getCompanies } from "@/app/lib/job-queries";
import JobCard from "@/app/components/JobCard";

// Always reflect the current database (latest jobs stay fresh).
export const dynamic = "force-dynamic";
import SiteFooter from "@/app/components/SiteFooter";

// Floating portraits shown in the hero (from /public). Named ones get a caption
// pill; the others are decorative. Positioned only on large screens.
const HERO_PEOPLE = [
  {
    src: "/rolf-schmied.jpg",
    name: "Rolf Schmied",
    title: "CEO",
    size: 116,
    position: "left-[4%] top-[22%]",
  },
  {
    src: "/jhoshen-moninger.jpg",
    name: "Dr. Jhoshen Moninger",
    title: "Hiring Lead",
    size: 104,
    position: "right-[5%] top-[17%]",
  },
  {
    src: "/ceo-dr.png",
    name: "",
    title: "",
    size: 84,
    position: "left-[13%] bottom-[15%]",
  },
  {
    src: "/ava.png",
    name: "",
    title: "",
    size: 128,
    position: "right-[11%] bottom-[12%]",
  },
];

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

export default async function Home() {
  const jobs = await getJobs();
  const latest = jobs.slice(0, 6);
  const companies = await getCompanies();
  const locations = [
    "All locations",
    ...Array.from(new Set(jobs.map((j) => j.location))),
  ];

  return (
    <div className="relative isolate">
      {/* ---- Hero (full-bleed dark) ---- */}
      <section className="relative -mt-16 overflow-hidden bg-linear-to-b from-violet-100 via-purple-50 to-background text-foreground dark:from-[#2B1B4D] dark:via-[#211640] dark:to-background">
        {/* Soft purple glows for depth (no background image) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/25" />
          <div className="absolute -right-32 top-0 h-[440px] w-[440px] rounded-full bg-fuchsia-400/15 blur-3xl dark:bg-fuchsia-500/15" />
          <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-indigo-300/10 blur-3xl dark:bg-indigo-400/10" />
        </div>

        {/* Floating portraits instead of a background illustration */}
        {HERO_PEOPLE.map((p) => (
          <div
            key={p.src}
            className={`pointer-events-none absolute hidden lg:block ${p.position}`}
          >
            <div className="relative">
              <div
                className="overflow-hidden rounded-full border-4 border-white/90 shadow-2xl shadow-black/40"
                style={{ width: p.size, height: p.size }}
              >
                <Image
                  src={p.src}
                  alt={p.name || "JobBoard member"}
                  width={p.size}
                  height={p.size}
                  className="h-full w-full object-cover"
                />
              </div>
              {p.name && (
                <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-900 shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {p.name}
                  <span className="font-normal text-zinc-500">· {p.title}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Copy */}
        <div className="relative z-10 mx-auto flex min-h-160 max-w-3xl flex-col items-center justify-center px-4 pb-24 pt-32 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-700 backdrop-blur dark:border-white/35 dark:bg-white/15 dark:text-amber-200">
            <Sparkles className="h-4 w-4" />
            Trusted by 3M+ professionals
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
            Careers built on real opportunity
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Get accurate job matches, learning pathways and career advice — for
            free. Join millions building their future on JobBoard.
          </p>

          {/* Search bar */}
          <div className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 text-zinc-900 shadow-2xl shadow-black/20 sm:flex-row sm:items-center sm:rounded-full">
            <div className="relative flex-1">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="search"
                placeholder="Job title, company, or skill"
                aria-label="Search jobs"
                className="w-full rounded-full bg-transparent py-2.5 pl-10 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
              />
            </div>
            <div className="hidden h-6 w-px bg-zinc-200 sm:block" />
            <div className="relative sm:w-52">
              <MapPin
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
              <select
                aria-label="Location"
                defaultValue="All locations"
                className="w-full appearance-none rounded-full bg-transparent py-2.5 pl-10 pr-8 text-sm text-zinc-900 outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Find jobs
            </Link>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            {jobs.length} open jobs to browse · No account needed
          </p>

          {/* Popular searches (glass chips) */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CATEGORIES.slice(0, 4).map((cat) => (
              <Link
                key={cat}
                href="/jobs"
                className="rounded-full border border-black/10 bg-black/4 px-4 py-2 text-sm text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:border-amber-200 dark:hover:text-amber-200"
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
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6"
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
            href="/jobs"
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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            More than a job board — your career partner
          </h2>
          <p className="mt-3 text-muted-foreground">
            Precise job matches, skill growth, transparent feedback, and trusted
            opportunities worldwide.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Success stories from our community
          </h2>
          <p className="mt-3 text-muted-foreground">
            Inspiring stories from JobBoard users.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl bg-primary px-6 py-10 text-center text-primary-foreground">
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
