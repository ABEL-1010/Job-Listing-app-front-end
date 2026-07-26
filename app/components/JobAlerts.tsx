"use client";

import { useActionState } from "react";
import { Bell, Loader2, CircleCheck } from "lucide-react";
import { subscribeToAlerts, type AlertState } from "@/app/lib/alert-actions";

const initialState: AlertState = {};

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25";

export default function JobAlerts() {
  const [state, formAction, pending] = useActionState(
    subscribeToAlerts,
    initialState
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
            <Bell className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Get new jobs in your inbox
          </h2>
          <p className="mt-2 text-muted-foreground">
            Fresh openings, straight to your email — or add your Telegram handle
            for instant alerts.
          </p>

          {state.ok ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CircleCheck className="h-4 w-4" />
              You&apos;re subscribed! We&apos;ll be in touch.
            </p>
          ) : (
            <form
              action={formAction}
              className="mx-auto mt-6 flex max-w-md flex-col gap-3"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                aria-label="Email address"
                className={inputClass}
              />
              <input
                type="text"
                name="telegram"
                placeholder="@telegram (optional)"
                aria-label="Telegram handle (optional)"
                className={inputClass}
              />
              {state.error && (
                <p className="text-sm text-destructive">{state.error}</p>
              )}
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
              >
                {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                Subscribe to alerts
              </button>
              <p className="text-xs text-muted-foreground">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
