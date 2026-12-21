import "server-only";
import type { Locale } from "@/i18n/routing";
import { db, isStorageConfigured } from "./client";

export type Step =
  | "visit"
  | "analysis_started"
  | "upload_completed"
  | "free_result_viewed"
  | "unlock_clicked";

/** +1 on today's total for this step and language. Never throws: measurement must not break a page. */
export async function trackEvent(step: Step, locale: Locale): Promise<void> {
  if (!isStorageConfigured()) return;
  try {
    const { error } = await db().rpc("increment_event", {
      p_step: step,
      p_locale: locale,
    });
    if (error) console.error("trackEvent", step, error.message);
  } catch (error) {
    console.error("trackEvent", step, error);
  }
}
