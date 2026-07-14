// Small, dependency-free module so Client Components can import these option
// lists without pulling the whole `jobs.ts` data module into the bundle.

export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
] as const;

export const JOB_LEVELS = ["Junior", "Mid", "Senior"] as const;

export type JobType = (typeof JOB_TYPES)[number];
export type ExperienceLevel = (typeof JOB_LEVELS)[number];
