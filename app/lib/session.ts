import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";

export type Role = "seeker" | "poster" | "admin";

/** The full Better Auth session ({ user, session }) or null, read on the server. */
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/** The signed-in user (with `role`) or null. */
export async function getCurrentUser() {
  const session = await getSession();
  return session?.user ?? null;
}

/** Normalized role of the current user; "seeker" when unknown/signed out. */
export async function getRole(): Promise<Role> {
  const user = await getCurrentUser();
  return ((user?.role as Role) ?? "seeker") as Role;
}
