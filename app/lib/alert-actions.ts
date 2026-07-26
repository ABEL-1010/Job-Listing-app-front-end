"use server";

import { z } from "zod";
import { db } from "./db";

const schema = z.object({
  email: z.email("Enter a valid email address"),
  telegram: z
    .string()
    .trim()
    .max(64, "Telegram handle is too long")
    .optional(),
});

export type AlertState = { ok?: boolean; error?: string };

export async function subscribeToAlerts(
  _prev: AlertState,
  formData: FormData
): Promise<AlertState> {
  const telegramRaw = String(formData.get("telegram") ?? "").trim();
  const parsed = schema.safeParse({
    email: String(formData.get("email") ?? "").trim(),
    telegram: telegramRaw || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { email, telegram } = parsed.data;
  try {
    // Idempotent: re-subscribing updates the Telegram handle instead of erroring.
    await db.jobAlert.upsert({
      where: { email },
      update: { telegram: telegram ?? null },
      create: { email, telegram: telegram ?? null },
    });
    return { ok: true };
  } catch {
    return { error: "Could not subscribe right now. Please try again." };
  }
}
