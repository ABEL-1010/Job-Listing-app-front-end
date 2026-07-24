import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

/** ISO date N days before today (local). */
function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

const seedJobs = [
  {
    title: "Senior Frontend Engineer",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Full-time",
    level: "Senior",
    salaryMin: 150000,
    salaryMax: 190000,
    description:
      "Build delightful, accessible interfaces with React and TypeScript. You'll own features end to end and mentor other engineers on the frontend team.",
    tags: ["React", "TypeScript", "Next.js"],
    postedAt: daysAgo(3),
  },
  {
    title: "Product Designer",
    company: "Fable Studio",
    location: "Remote",
    remote: true,
    type: "Full-time",
    level: "Mid",
    salaryMin: 110000,
    salaryMax: 140000,
    description:
      "Shape the look and feel of our product from research through high-fidelity design. Partner closely with engineering to ship polished experiences.",
    tags: ["Figma", "UX", "Design Systems"],
    postedAt: daysAgo(1),
  },
  {
    title: "Backend Engineer (Go)",
    company: "Meridian Data",
    location: "Austin, TX",
    remote: false,
    type: "Full-time",
    level: "Senior",
    salaryMin: 130000,
    salaryMax: 170000,
    description:
      "Design and scale the services that power our analytics platform. Strong fundamentals in distributed systems and databases expected.",
    tags: ["Go", "Postgres", "gRPC"],
    postedAt: daysAgo(6),
  },
  {
    title: "Marketing engineering intern",
    company: "Brightside",
    location: "New York, NY",
    remote: false,
    type: "Internship",
    level: "Junior",
    salaryMin: null,
    salaryMax: null,
    description:
      "Support campaigns across social, email, and content. A great role for a student looking to learn modern growth marketing hands-on.",
    tags: ["Content", "Social", "Analytics"],
    postedAt: daysAgo(0),
  },
  {
    title: "DevOps Engineer",
    company: "Cloudpeak",
    location: "Remote",
    remote: true,
    type: "Contract",
    level: "Mid",
    salaryMin: 90,
    salaryMax: 130,
    description:
      "Own our CI/CD pipelines and Kubernetes infrastructure. 6-month contract with strong potential to convert to full-time.",
    tags: ["Kubernetes", "AWS", "Terraform"],
    postedAt: daysAgo(11),
  },
  {
    title: "Data Analyst",
    company: "Northwind Labs",
    location: "San Francisco, CA",
    remote: true,
    type: "Part-time",
    level: "Junior",
    salaryMin: 60000,
    salaryMax: 80000,
    description:
      "Turn raw product data into insights that drive decisions. SQL fluency and a knack for clear storytelling with data required.",
    tags: ["SQL", "Python", "Tableau"],
    postedAt: daysAgo(2),
  },
];

async function main() {
  // Idempotent: wipe and reseed so re-running gives a known state.
  await db.job.deleteMany();
  await db.job.createMany({ data: seedJobs });
  console.log(`Seeded ${seedJobs.length} jobs.`);
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
