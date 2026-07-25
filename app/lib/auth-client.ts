"use client";

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";

// Client-side auth hooks/actions. Talks to /api/auth/* on the same origin.
// `inferAdditionalFields` teaches the client about custom user fields (role),
// so it's typed on signUp/session. `import type` is erased — no server code ships.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
