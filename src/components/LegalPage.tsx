import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { Note, SectionHead } from "./ui";

/** Legal text as a WIT-style FAQ accordion (native details/summary, works without JS). */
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
    <div className="pt-4 pb-6">
      <SectionHead tag={tag} first={heading} second={heading2} as="h1" />
      <Note icon="alert">{draft}</Note>
      <div className="ml-card mt-6 rounded-[30px] p-2">
        {sections.map((s, i) => (
          <details key={s.title} className="ml-faq group border-white/[0.06] [&+&]:border-t" open={i === 0}>
            <summary className="flex min-h-16 items-center justify-between gap-4 rounded-3xl px-4 py-3 text-lg leading-snug font-semibold group-open:bg-surface-2">
              {s.title}
              <span className="ml-round ml-faq__plus size-9 transition-transform">
                <Icon name="plus" className="size-4" strokeWidth={2.5} />
              </span>
            </summary>
            <p className="px-4 pt-2 pb-5 text-base leading-relaxed text-muted">{s.body}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
