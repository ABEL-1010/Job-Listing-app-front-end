import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "@/app/lib/db";

// Server-side Better Auth instance. Reads BETTER_AUTH_SECRET / BETTER_AUTH_URL
// from the environment. Sessions and users are stored in Postgres via Prisma.
// Roles a user may self-select at sign-up. "admin" is intentionally excluded —
// it can only be granted by another admin, never chosen during registration.
const SIGNUP_ROLES = ["seeker", "poster"];

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      // App role. Accepted from the sign-up form (input: true) but always
      // sanitized in the database hook below so it can't be forged to "admin".
      role: {
        type: "string",
        required: false,
        defaultValue: "seeker",
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requested = (user as { role?: string }).role;
          const role = SIGNUP_ROLES.includes(requested ?? "") ? requested : "seeker";
          return { data: { ...user, role } };
        },
      },
    },
  },
});
