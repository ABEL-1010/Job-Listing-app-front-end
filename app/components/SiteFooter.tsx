import Link from "next/link";
import { Briefcase, Linkedin, Twitter, Instagram, Github } from "lucide-react";

const columns = [
  {
    title: "For job seekers",
    links: ["Find jobs", "Career guide", "Learn new skills", "Remote jobs"],
  },
  {
    title: "For employers",
    links: ["Post a job", "Pricing", "Hire remote talent", "Discover talent"],
  },
  {
    title: "Company",
    links: ["About", "Contact us", "Careers", "FAQ"],
  },
];

const socials = [
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Github, label: "GitHub" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Briefcase className="h-4.5 w-4.5" />
              </span>
              <span className="text-lg">JobBoard</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Accurate job matches, learning pathways, and career advice — for
              free.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 JobBoard. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
