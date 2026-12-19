import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { Note, Screen, ScreenHead } from "./ui";

/** Legal text as an accordion (native details/summary, works without JS). */
export function LegalPage({
  tag,
  heading,
  heading2,
  draft,
  sections,
}: {
  tag: string;
  heading: string;
  heading2: string;
  draft: string;
  sections: { title: string; body: ReactNode }[];
}) {
  return (
    <Screen className="pt-4 pb-6">
      <ScreenHead label={tag} title={`${heading} ${heading2}`} />
      <Note icon="alert" className="mt-4">
        {draft}
      </Note>
      <div className="ml-card mt-6 px-5">
        {sections.map((s, i) => (
          <details key={s.title} className="group border-line [&+&]:border-t" open={i === 0}>
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[0.9375rem] font-semibold [&::-webkit-details-marker]:hidden">
              {s.title}
              <Icon name="plus" className="size-4 text-muted transition-transform group-open:rotate-45" strokeWidth={2} />
            </summary>
            <p className="ml-body pb-5">{s.body}</p>
          </details>
        ))}
      </div>
    </Screen>
  );
}
