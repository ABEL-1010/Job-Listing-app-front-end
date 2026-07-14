"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { createJob, type JobFormState } from "@/app/lib/actions";
import { JOB_TYPES, JOB_LEVELS } from "@/app/lib/job-options";

const initialState: JobFormState = {};

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-destructive">{message}</p>;
}

function Label({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium">
      {children}
      {hint && (
        <span className="ml-1 font-normal text-muted-foreground">{hint}</span>
      )}
    </label>
  );
}

export default function JobForm() {
  const [state, formAction, pending] = useActionState(createJob, initialState);

  const err = (field: string) => state.errors?.[field]?.[0];
  const val = (field: string) => state.values?.[field] ?? "";

  return (
    <form action={formAction} className="space-y-6">
      {/* Title */}
      <div>
        <Label htmlFor="title">Job title</Label>
        <input
          id="title"
          name="title"
          defaultValue={val("title")}
          placeholder="e.g. Senior Frontend Engineer"
          className={`mt-1.5 ${inputClass}`}
        />
        <FieldError message={err("title")} />
      </div>

      {/* Company + Location */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company</Label>
          <input
            id="company"
            name="company"
            defaultValue={val("company")}
            placeholder="e.g. Northwind Labs"
            className={`mt-1.5 ${inputClass}`}
          />
          <FieldError message={err("company")} />
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <input
            id="location"
            name="location"
            defaultValue={val("location")}
            placeholder="e.g. San Francisco, CA"
            className={`mt-1.5 ${inputClass}`}
          />
          <FieldError message={err("location")} />
        </div>
      </div>

      {/* Remote */}
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="remote"
          defaultChecked={val("remote") === "on"}
          className="h-4 w-4 rounded accent-violet-600 dark:accent-violet-500"
        />
        This role can be done remotely
      </label>

      {/* Type + Level */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="type">Employment type</Label>
          <select
            id="type"
            name="type"
            defaultValue={val("type") || "Full-time"}
            className={`mt-1.5 ${inputClass}`}
          >
            {JOB_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldError message={err("type")} />
        </div>
        <div>
          <Label htmlFor="level">Experience level</Label>
          <select
            id="level"
            name="level"
            defaultValue={val("level") || "Mid"}
            className={`mt-1.5 ${inputClass}`}
          >
            {JOB_LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <FieldError message={err("level")} />
        </div>
      </div>

      {/* Salary */}
      <div>
        <Label htmlFor="salaryMin" hint="(optional)">
          Salary range
        </Label>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Yearly amount, or hourly rate for contract roles.
        </p>
        <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
          <div>
            <input
              id="salaryMin"
              name="salaryMin"
              type="number"
              min="0"
              defaultValue={val("salaryMin")}
              placeholder="Minimum, e.g. 120000"
              className={inputClass}
            />
            <FieldError message={err("salaryMin")} />
          </div>
          <div>
            <input
              id="salaryMax"
              name="salaryMax"
              type="number"
              min="0"
              defaultValue={val("salaryMax")}
              placeholder="Maximum, e.g. 160000"
              className={inputClass}
            />
            <FieldError message={err("salaryMax")} />
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={val("description")}
          placeholder="What will this person do? What are you looking for?"
          className={`mt-1.5 ${inputClass}`}
        />
        <FieldError message={err("description")} />
      </div>

      {/* Tags */}
      <div>
        <Label htmlFor="tags" hint="(comma separated, max 6)">
          Skills
        </Label>
        <input
          id="tags"
          name="tags"
          defaultValue={val("tags")}
          placeholder="React, TypeScript, Next.js"
          className={`mt-1.5 ${inputClass}`}
        />
        <FieldError message={err("tags")} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        {pending ? "Publishing…" : "Publish job"}
      </button>
    </form>
  );
}
