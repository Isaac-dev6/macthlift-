"use client";

import type { ReactNode } from "react";

/** Pill button that scrolls to a part of the same screen (data-scroll is also read by the static preview). */
export function ScrollButton({ target, className = "", children }: { target: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      data-scroll={target}
      className={className}
      onClick={() => document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "center" })}
    >
      {children}
    </button>
  );
}
