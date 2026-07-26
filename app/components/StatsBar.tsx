import { Briefcase, Building2, Users } from "lucide-react";

export default function StatsBar({
  activeJobs,
  companies,
}: {
  activeJobs: number;
  companies: number;
}) {
  const stats = [
    { icon: Briefcase, value: activeJobs.toLocaleString(), label: "Active jobs" },
    {
      icon: Building2,
      value: companies.toLocaleString(),
      label: "Companies hiring",
    },
    { icon: Users, value: "1,200+", label: "People placed" },
  ];

  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-border px-4 sm:px-6">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 py-6 sm:flex-row sm:justify-center sm:gap-3"
          >
            <Icon className="h-6 w-6 shrink-0 text-primary" />
            <div className="text-center sm:text-left">
              <div className="text-xl font-semibold tracking-tight sm:text-2xl">
                {value}
              </div>
              <div className="text-xs text-muted-foreground sm:text-sm">
                {label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
