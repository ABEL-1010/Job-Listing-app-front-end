"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/app/lib/auth-client";

export default function HeaderAuth() {
  const { data, isPending } = useSession();
  const router = useRouter();
  const user = data?.user;

  // Reserve space while the session loads to avoid a layout shift.
  if (isPending) return <span className="h-9 w-16" aria-hidden />;

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Sign in
      </Link>
    );
  }

  async function handleSignOut() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  const role = (user as { role?: string }).role ?? "seeker";

  return (
    <div className="flex items-center gap-2">
      <span className="hidden items-center gap-2 text-sm sm:flex">
        <span className="max-w-[10rem] truncate font-medium">{user.name}</span>
        {role !== "seeker" && (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
            {role}
          </span>
        )}
      </span>
      <button
        type="button"
        onClick={handleSignOut}
        className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Sign out
      </button>
    </div>
  );
}
