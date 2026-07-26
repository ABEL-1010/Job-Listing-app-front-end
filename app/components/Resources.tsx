import Link from "next/link";
import { FileText, Lightbulb, Compass, ArrowRight } from "lucide-react";

const RESOURCES = [
  {
    icon: FileText,
    title: "CV templates",
    desc: "Free, recruiter-friendly templates you can fill in and download in minutes.",
    href: "#",
    cta: "Browse templates",
  },
  {
    icon: Lightbulb,
    title: "Interview tips",
    desc: "Common questions and how to answer them with confidence — plus what to avoid.",
    href: "#",
    cta: "Read the tips",
  },
  {
    icon: Compass,
    title: "Getting-started guide",
    desc: "New to formal hiring? A step-by-step path to landing your first job.",
    href: "#",
    cta: "Start the guide",
  },
];

export default function Resources() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Resources to get you hired
        </h2>
        <p className="mt-1 text-muted-foreground">
          Free guides and tools to help you stand out — especially if you&apos;re
          new to formal hiring.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {RESOURCES.map(({ icon: Icon, title, desc, href, cta }) => (
          <Link
            key={title}
            href={href}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
