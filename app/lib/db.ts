import { PrismaClient } from "@/app/generated/prisma/client";

// Reuse one PrismaClient across hot-reloads in dev (a new one per reload would
// exhaust the database connection pool). In production a single instance is used.
const globalForPrisma = globalThis as unknown as {
  prisma?: InstanceType<typeof PrismaClient>;
};

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
