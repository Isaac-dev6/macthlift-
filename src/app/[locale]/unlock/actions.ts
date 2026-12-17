"use server";

import { redirect } from "next/navigation";
import { getPaymentProvider } from "@/lib/payments";

export type UnlockState = { error: "email" | "waiver" | null };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Payment integration point. Today it uses the demo provider (no money).
 * Later: create the real checkout with the chosen provider, then redirect.
 * The email is not stored in step 1.
 */
export async function startCheckout(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const email = String(formData.get("email") ?? "").trim();
  const waiver = formData.get("waiver") === "on";
  const locale = formData.get("locale") === "en" ? "en" : "fr";

  if (!EMAIL.test(email)) return { error: "email" };
  if (!waiver) return { error: "waiver" };

  const { redirectUrl } = await getPaymentProvider().createCheckout({
    analysisId: "demo-0001",
    locale,
    email,
  });
  redirect(redirectUrl);
}
