/**
 * Browser side of the visit measurement: adds 1 to today's total for a step.
 * No identifier, no cookie, nothing about the person: only the step and the language.
 * Each step is counted at most once per page load.
 */
export type ClientStep = "visit" | "analysis_started";

const sent = new Set<ClientStep>();

export function trackStep(step: ClientStep): void {
  if (typeof window === "undefined" || sent.has(step)) return;
  sent.add(step);
  const locale = document.documentElement.lang === "en" ? "en" : "fr";
  fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ step, locale }),
    keepalive: true,
  }).catch(() => {
    // Measurement must never break the journey.
  });
}
