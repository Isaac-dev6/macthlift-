import { Icon, type IconName } from "@/components/Icon";
import { SwipeConfirm } from "@/components/SwipeConfirm";
import { Label, MetaChip, StatusPill } from "@/components/ui";

/** Mission of the day. Its done state is driven by data-done (set by the swipe), so the card itself needs no JS. */
export function MissionCard({
  label,
  title,
  chips,
  text,
  swipe,
  swipeDone,
  done,
}: {
  label: string;
  title: string;
  /** Metadata chips under the title (duration, day, what it brings). */
  chips: { icon: IconName; text: string }[];
  text: string;
  swipe: string;
  swipeDone: string;
  done: string;
}) {
  return (
    <div
      data-mission
      data-done="false"
      className="group ml-card ml-tex-dots p-4 pt-9"
    >
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <StatusPill
          tone="done"
          className="hidden group-data-[done=true]:inline-flex"
        >
          <Icon name="check" className="size-3" strokeWidth={3} />
          {done}
        </StatusPill>
      </div>
      <h2 className="ml-h2 mt-3 group-data-[done=true]:text-muted group-data-[done=true]:line-through">
        {title}
      </h2>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <MetaChip key={c.text} icon={c.icon}>
            {c.text}
          </MetaChip>
        ))}
      </div>
      <p className="ml-body mt-2.5 line-clamp-2">{text}</p>
      <div className="mt-4">
        <SwipeConfirm label={swipe} doneLabel={swipeDone} />
      </div>
    </div>
  );
}
