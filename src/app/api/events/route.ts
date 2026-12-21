import { type NextRequest } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { trackEvent } from "@/lib/storage/events";

/** Steps the browser may count. The others are counted by the server itself. */
const CLIENT_STEPS = new Set(["visit", "analysis_started"] as const);

/** +1 on today's total for a step (visit, analysis_started). Nothing else is read or kept. */
export async function POST(request: NextRequest) {
  let body: { step?: unknown; locale?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const step = body.step as "visit" | "analysis_started";
  const locale = String(body.locale ?? "");
  if (!CLIENT_STEPS.has(step) || !hasLocale(routing.locales, locale)) {
    return new Response(null, { status: 400 });
  }
  await trackEvent(step, locale);
  return new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
}
