import { Icon, type IconName } from "@/components/Icon";
import { SwipeConfirm } from "@/components/SwipeConfirm";
import { StatusPill } from "@/components/ui";

/**
 * Mission of the day, laid out like a session screen: no card, a dotted label with a thin
 * progress line, a giant title, plain grey chips, then the swipe. Its done state is driven
 * by data-done (set by the swipe), so the block itself needs no JS.
 */
export function MissionCard({
  label,
  progressLabel,
  title,
  chips,
  text,
  swipe,
  swipeDone,
  done,
}: {
  label: string;
  /** Accessible name of the thin progress line next to the label. */
  progressLabel: string;
  title: string;
  /** Metadata chips under the title (duration, day, what it brings). */
  chips: { icon: IconName; text: string }[];
  text: string;
  swipe: string;
  swipeDone: string;
  done: string;
}) {
  return (
    <div data-mission data-done="false" className="group">
      <div className="flex items-center gap-3">
        <span className="flex shrink-0 items-center gap-2 text-[0.75rem] font-bold tracking-[0.08em] text-fg/80 uppercase">
          <span
            aria-hidden
            className="size-2 rounded-full bg-violet shadow-[0_0_8px_rgb(105_71_206/0.9)]"
          />
          {label}
        </span>
        <span
          role="img"
          aria-label={progressLabel}
          className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10"
        >
          <span className="absolute inset-y-0 left-0 w-0 rounded-full bg-violet transition-[width] duration-500 group-data-[done=true]:w-full" />
        </span>
        <span className="ml-num text-[0.8125rem] text-fg/70" aria-hidden>
          <span className="group-data-[done=true]:hidden">0 %</span>
          <span className="hidden group-data-[done=true]:inline">100 %</span>
        </span>
      </div>

      <h2 className="mt-4 text-[2.125rem] leading-[1.05] font-extrabold tracking-[-0.02em] text-balance group-data-[done=true]:text-muted group-data-[done=true]:line-through">
        {title}
      </h2>
      <StatusPill
        tone="done"
        className="mt-3 hidden group-data-[done=true]:inline-flex"
      >
        <Icon name="check" className="size-3" strokeWidth={3} />
        {done}
      </StatusPill>

      <ul className="mt-4 flex flex-wrap gap-2">
        {chips.map((c) => (
          <li
            key={c.text}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-[0.8125rem] font-semibold text-fg/85"
          >
            <Icon
              name={c.icon}
              className="size-3.5 text-fg/60"
              strokeWidth={2}
            />
            {c.text}
          </li>
        ))}
      </ul>
      <p className="ml-body mt-4 line-clamp-2">{text}</p>
      <div className="mt-5">
        <SwipeConfirm label={swipe} doneLabel={swipeDone} />
      </div>
    </div>
  );
}
