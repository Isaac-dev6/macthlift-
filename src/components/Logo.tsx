/** MatchLift mark: a round lime badge with an upward chevron, then the wordmark. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-accent text-ink shadow-[0_6px_18px_-6px_rgb(198_255_62/0.6)]">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m5 15 7-7 7 7" />
        </svg>
      </span>
      <span className="text-[1.3rem] font-extrabold tracking-[-0.05em] uppercase">MatchLift</span>
    </span>
  );
}
