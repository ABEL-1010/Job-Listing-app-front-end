"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";

/** Light/dark toggle backed by next-themes. */
export default function ThemeToggle({ overlay = false }: { overlay?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
        overlay
          ? "border-white/30 text-white/80 hover:bg-white/10 hover:text-white"
          : "border-border text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
      }`}
    >
      {/* Render a stable placeholder until mounted to avoid hydration mismatch */}
      {!mounted ? (
        <span className="h-4.5 w-4.5" />
      ) : isDark ? (
        <Sun className="h-4.5 w-4.5" />
      ) : (
        <Moon className="h-4.5 w-4.5" />
      )}
    </button>
  );
}
