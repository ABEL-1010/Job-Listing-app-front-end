import Link from "next/link";
import {
  HardHat,
  UtensilsCrossed,
  ShoppingBag,
  Stethoscope,
  Truck,
  House,
  Wrench,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  { label: "Construction", icon: HardHat },
  { label: "Hospitality", icon: UtensilsCrossed },
  { label: "Retail", icon: ShoppingBag },
  { label: "Healthcare", icon: Stethoscope },
  { label: "Driving & Delivery", icon: Truck },
  { label: "Domestic Work", icon: House },
  { label: "Skilled Trades", icon: Wrench },
  { label: "All categories", icon: Sparkles },
];

export default function JobCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Browse by category
        </h2>
        <p className="mt-1 text-muted-foreground">
          Explore openings in the sectors hiring near you.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map(({ label, icon: Icon }) => (
          <Link
            key={label}
            href={`/jobs?category=${encodeURIComponent(label)}`}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
