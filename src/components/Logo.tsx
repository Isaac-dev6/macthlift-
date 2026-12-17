/** MatchLift mark: a lime tile with an upward chevron, then the wordmark. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-[10px] bg-accent text-ink">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m5 15 7-7 7 7" />
        </svg>
      </span>
      <span className="text-xl font-black tracking-[-0.04em]">MatchLift</span>
    </span>
  );
}
