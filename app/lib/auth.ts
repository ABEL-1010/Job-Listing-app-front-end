import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "@/app/lib/db";

// Server-side Better Auth instance. Reads BETTER_AUTH_SECRET / BETTER_AUTH_URL
// from the environment. Sessions and users are stored in Postgres via Prisma.
export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      // App role. New sign-ups default to "seeker"; "poster" and "admin" are
      // granted server-side/by an admin, never chosen at sign-up (input: false).
      role: {
        type: "string",
        required: false,
        defaultValue: "seeker",
        input: false,
      },
    },
  },
});
