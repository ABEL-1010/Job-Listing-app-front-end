import { Search, Send, PartyPopper } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "Search",
    desc: "Browse local openings by category or keyword — no account needed to look.",
  },
  {
    icon: Send,
    title: "Apply",
    desc: "Send your application in a couple of clicks and stand out to employers.",
  },
  {
    icon: PartyPopper,
    title: "Get hired",
    desc: "Hear back, interview, and start your new role.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          How it works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Three simple steps from search to your next job.
        </p>
      </div>

      <ol className="mt-8 grid gap-4 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, desc }, i) => (
          <li
            key={title}
            className="relative rounded-xl border border-border bg-card p-6 text-center"
          >
            <span className="absolute right-4 top-4 text-sm font-semibold text-muted-foreground/60">
              {i + 1}
            </span>
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
