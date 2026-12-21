"use client";

import { useEffect } from "react";
import { trackStep, type ClientStep } from "@/lib/track";

/** Adds 1 to today's total for a step when the page is shown. Renders nothing. */
export function TrackStep({ step }: { step: ClientStep }) {
  useEffect(() => trackStep(step), [step]);
  return null;
}
