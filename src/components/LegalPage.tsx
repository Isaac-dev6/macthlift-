import type { ReactNode } from "react";
import { Note, PageTitle } from "./ui";

export function LegalPage({
  title,
  draft,
  sections,
}: {
  title: string;
  draft: string;
  sections: { title: string; body: ReactNode }[];
}) {
  return (
    <div className="space-y-6 pb-6">
      <PageTitle title={title} />
      <Note>{draft}</Note>
      {sections.map((s) => (
        <section key={s.title}>
          <h2 className="mb-2 text-xl font-bold">{s.title}</h2>
          <p className="text-lg text-muted">{s.body}</p>
        </section>
      ))}
    </div>
  );
}
