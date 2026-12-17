/** MatchLift wordmark: "Match" in white, "Lift" in lime, a small lime ↗ arrow. */
export function Logo() {
  return (
    <span className="flex items-start text-[1.45rem] leading-none font-extrabold tracking-[-0.04em]">
      <span>Match</span>
      <span className="text-accent">Lift</span>
      <svg viewBox="0 0 24 24" className="-mt-1 ml-0.5 size-4 text-accent" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    </span>
  );
}
