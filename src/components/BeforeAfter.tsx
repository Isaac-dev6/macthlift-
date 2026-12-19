import { ScoreRing } from "./ScoreRing";
import { Label } from "./ui";

/** Re-scan card: two rings side by side joined by a connector. Built to be screenshotted and shared. */
export function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  title,
}: {
  before: number;
  after: number;
  beforeLabel: string;
  afterLabel: string;
  title: string;
}) {
  return (
    <div className="ml-card px-5 pt-5 pb-6">
      <Label>{title}</Label>
      <div className="mt-5 flex items-start justify-between gap-1">
        <div className="flex flex-col items-center gap-2.5">
          <ScoreRing score={before} size="md" label={`${beforeLabel} : ${before}/100`} />
          <Label>{beforeLabel}</Label>
        </div>
        {/* Connector between the two rings: a thin line with the gain in the middle. */}
        <span aria-hidden className="relative flex h-8 flex-1 items-center justify-center self-start mt-11">
          <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-surface-2 to-accent" />
          <span className="relative rounded-full bg-accent px-2 py-0.5 text-[0.75rem] font-extrabold text-ink">+{after - before}</span>
        </span>
        <div className="flex flex-col items-center gap-2.5">
          <ScoreRing score={after} size="md" tone="accent" label={`${afterLabel} : ${after}/100`} />
          <Label tone="accent">{afterLabel}</Label>
        </div>
      </div>
      <p className="ml-num mt-5 text-center text-[2rem] text-accent">
        {before} <span className="text-muted">→</span> {after}
      </p>
    </div>
  );
}
