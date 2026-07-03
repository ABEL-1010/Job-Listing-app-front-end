"use client";

import Link from "next/link";
import { Briefcase } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent, white-text header only while sitting on top of the dark hero
  // (landing page, not yet scrolled). Solid everywhere else.
  const overlay = pathname === "/" && !scrolled;

  return (
    <header
      className={`sticky top-0 z-20 transition-colors ${
        overlay
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-background/80 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className={`flex items-center gap-2 font-semibold tracking-tight ${
            overlay ? "text-white" : ""
          }`}
        >
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground"
          >
            <Briefcase className="h-4.5 w-4.5" />
          </span>
          <span className="text-lg">JobBoard</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              overlay
                ? "text-white/80 hover:text-white"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Browse
          </Link>
          <Link
            href="/jobs/new"
            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Post a job
          </Link>
          <ThemeToggle overlay={overlay} />
        </nav>
      </div>
    </header>
  );
}
