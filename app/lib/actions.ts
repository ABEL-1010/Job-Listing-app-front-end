"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { JOB_TYPES, JOB_LEVELS } from "./job-options";
import { addJob } from "./job-queries";

// Not exported: a "use server" module may only export async functions.
const jobSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title is too long"),
    company: z
      .string()
      .trim()
      .min(2, "Company name is required")
      .max(80, "Company name is too long"),
    location: z
      .string()
      .trim()
      .min(2, "Location is required")
      .max(80, "Location is too long"),
    type: z.enum(JOB_TYPES, { message: "Choose an employment type" }),
    level: z.enum(JOB_LEVELS, { message: "Choose an experience level" }),
    remote: z.boolean(),
    salaryMin: z
      .number({ message: "Enter a valid number" })
      .positive("Must be greater than 0")
      .nullable(),
    salaryMax: z
      .number({ message: "Enter a valid number" })
      .positive("Must be greater than 0")
      .nullable(),
    description: z
      .string()
      .trim()
      .min(30, "Description must be at least 30 characters")
      .max(2000, "Description is too long"),
    tags: z
      .array(z.string().trim().min(1))
      .max(6, "At most 6 skills")
      .default([]),
  })
  .refine((d) => (d.salaryMin == null) === (d.salaryMax == null), {
    message: "Enter both a minimum and a maximum, or leave both blank",
    path: ["salaryMax"],
  })
  .refine(
    (d) => d.salaryMin == null || d.salaryMax == null || d.salaryMax >= d.salaryMin,
    {
      message: "Maximum must be greater than or equal to the minimum",
      path: ["salaryMax"],
    }
  );

export type JobFormState = {
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

/** "" -> null, otherwise a number (NaN is rejected by z.number()). */
function toNumber(value: FormDataEntryValue | null): number | null {
  const raw = String(value ?? "").trim();
  if (!raw) return null;
  return Number(raw);
}

export async function createJob(
  _prev: JobFormState,
  formData: FormData
): Promise<JobFormState> {
  const text = (name: string) => String(formData.get(name) ?? "");

  const parsed = jobSchema.safeParse({
    title: text("title"),
    company: text("company"),
    location: text("location"),
    type: text("type"),
    level: text("level"),
    remote: formData.get("remote") === "on",
    salaryMin: toNumber(formData.get("salaryMin")),
    salaryMax: toNumber(formData.get("salaryMax")),
    description: text("description"),
    tags: text("tags")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
  });

  if (!parsed.success) {
    // Send the submitted values back so the form repopulates.
    return {
      errors: parsed.error.flatten().fieldErrors,
      values: {
        title: text("title"),
        company: text("company"),
        location: text("location"),
        type: text("type"),
        level: text("level"),
        remote: formData.get("remote") === "on" ? "on" : "",
        salaryMin: text("salaryMin"),
        salaryMax: text("salaryMax"),
        description: text("description"),
        tags: text("tags"),
      },
    };
  }

  const job = await addJob(parsed.data);

  // The listing pages are statically rendered — refresh them so the new job shows.
  revalidatePath("/");
  revalidatePath("/jobs");

  // Throws a control-flow exception; nothing after this runs.
  redirect(`/jobs/${job.id}`);
}
