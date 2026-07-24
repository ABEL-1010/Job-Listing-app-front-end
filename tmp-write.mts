import "dotenv/config";
import { db } from "./app/lib/db";
import { addJob } from "./app/lib/job-queries";
const before = await db.job.count();
const created = await addJob({
  title: "TEST — persistence check", company: "Verify Co", location: "Remote",
  remote: true, type: "Full-time", level: "Mid",
  salaryMin: 100000, salaryMax: 120000,
  description: "Temporary row to prove writes persist to Postgres.",
  tags: ["Test"],
});
const after = await db.job.count();
const readBack = await db.job.findUnique({ where: { id: created.id }, select: { title: true, postedAt: true } });
console.log("count before:", before, "-> after:", after);
console.log("created id:", created.id, "| postedAt set by DB:", created.postedAt);
console.log("read back from DB:", JSON.stringify(readBack));
await db.job.delete({ where: { id: created.id } });
console.log("cleaned up. final count:", await db.job.count());
await db.$disconnect();
