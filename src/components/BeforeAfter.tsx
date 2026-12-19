import { Icon } from "./Icon";
import { ScoreRing } from "./ScoreRing";
import { Label } from "./ui";

/** Re-scan card: two scores side by side joined by a lime arrow. Built to be screenshotted and shared. */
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
      <div className="mt-5 flex items-center justify-between gap-2">
        <div className="flex flex-col items-center gap-2.5">
          <ScoreRing score={before} size="md" label={`${beforeLabel} : ${before}/100`} />
          <Label>{beforeLabel}</Label>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
          <Icon name="arrowRight" className="size-5" strokeWidth={2.5} />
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
