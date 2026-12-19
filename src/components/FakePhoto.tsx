/**
 * Elegant stand-ins for profile photos (demo only): a tinted scene and a soft silhouette.
 * From step 3 on, real thumbnails replace them.
 */
export type PhotoScene = "portrait" | "cooking" | "hike" | "group" | "bar" | "car" | "full" | "friends" | "mirror" | "sport";

const SCENES: Record<PhotoScene, { from: string; to: string; figure: string }> = {
  portrait: { from: "#e1b072", to: "#4b3626", figure: "#1d140e" },
  cooking: { from: "#b8794c", to: "#2c1b12", figure: "#170e09" },
  hike: { from: "#9fb58a", to: "#2a3424", figure: "#121810" },
  group: { from: "#7f858c", to: "#25282c", figure: "#121315" },
  bar: { from: "#6d4a24", to: "#140d07", figure: "#0a0603" },
  car: { from: "#3c4046", to: "#0c0d0f", figure: "#050506" },
  full: { from: "#d7c6a8", to: "#5a4d3b", figure: "#221c14" },
  friends: { from: "#c99a6b", to: "#3b2a1d", figure: "#1a120b" },
  mirror: { from: "#8a8f96", to: "#2b2e33", figure: "#16171a" },
  sport: { from: "#7da0b8", to: "#1f2b33", figure: "#0f151a" },
};

function Person({ x = 50, y = 0, scale = 1, color }: { x?: number; y?: number; scale?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-50 0)`} fill={color}>
      <ellipse cx="50" cy="52" rx="14" ry="16.5" />
      <path d="M50 72c-17 0-31 10-34 30v31h68v-31c-3-20-17-30-34-30Z" />
    </g>
  );
}

export function FakePhoto({ scene, className = "" }: { scene: PhotoScene; className?: string }) {
  const s = SCENES[scene];
  const id = `fp-${scene}`;
  return (
    <svg viewBox="0 0 100 133" preserveAspectRatio="xMidYMid slice" aria-hidden className={`block ${className}`}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={s.from} />
          <stop offset="1" stopColor={s.to} />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx="0.75" cy="0.15" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <g filter={scene === "bar" ? `url(#${id}-blur)` : undefined}>
        <rect width="100" height="133" fill={`url(#${id}-bg)`} />
        <rect width="100" height="133" fill={`url(#${id}-light)`} />
        {scene === "hike" ? (
          <>
            <path d="M-5 92 28 52l18 22 16-18 43 36v41H-5Z" fill="#3b4a32" opacity="0.9" />
            <Person x={62} y={58} scale={0.45} color={s.figure} />
          </>
        ) : null}
        {scene === "group"
          ? [18, 40, 62, 84].map((x, i) => <Person key={x} x={x} y={44 + (i % 2) * 4} scale={0.55} color={s.figure} />)
          : null}
        {scene === "friends" ? (
          <>
            <Person x={20} y={40} scale={0.6} color="#2a1d13" />
            <Person x={80} y={40} scale={0.6} color="#2a1d13" />
            <Person x={50} y={22} scale={0.85} color={s.figure} />
          </>
        ) : null}
        {scene === "full" ? (
          <g fill={s.figure}>
            <ellipse cx="50" cy="30" rx="8" ry="9.5" />
            <path d="M50 42c-10 0-17 6-18 17l-1 30h8l1 41h7l3-35 3 35h7l1-41h8l-1-30c-1-11-8-17-18-17Z" />
          </g>
        ) : null}
        {scene === "portrait" || scene === "cooking" || scene === "bar" || scene === "car" ? (
          <Person x={scene === "cooking" ? 42 : 50} y={scene === "car" ? 18 : 10} color={s.figure} />
        ) : null}
        {scene === "mirror" ? (
          <>
            {/* Mirror frame, phone and flash in front of the face. */}
            <rect x="6" y="6" width="88" height="121" rx="6" fill="none" stroke="#d9dde2" strokeOpacity="0.35" strokeWidth="2" />
            <Person x={50} y={14} color={s.figure} />
            <rect x="38" y="48" width="18" height="28" rx="3" fill="#0b0c0e" />
            <circle cx="47" cy="53" r="6" fill="#fff" opacity="0.85" />
          </>
        ) : null}
        {scene === "sport" ? (
          <>
            <rect x="0" y="104" width="100" height="29" fill="#14202a" opacity="0.8" />
            <Person x={48} y={16} scale={0.95} color={s.figure} />
            <rect x="12" y="60" width="16" height="9" rx="4.5" fill="#0a0f13" />
            <rect x="70" y="60" width="16" height="9" rx="4.5" fill="#0a0f13" />
            <rect x="26" y="62" width="46" height="4" rx="2" fill="#0a0f13" />
          </>
        ) : null}
        {scene === "cooking" ? <rect x="60" y="96" width="40" height="40" rx="3" fill="#5a3a24" opacity="0.8" /> : null}
        {scene === "car" ? (
          <>
            {/* Sunglasses + window frame. */}
            <rect x="35" y="64" width="30" height="7" rx="3.5" fill="#000" />
            <path d="M0 0h100v133H0Z M10 14h80v58c0 6-4 10-10 10H20c-6 0-10-4-10-10Z" fill="#000" fillRule="evenodd" opacity="0.55" />
          </>
        ) : null}
      </g>
      {/* Bottom shade, like a real profile card. */}
      <rect y="80" width="100" height="53" fill="url(#fp-shade)" />
      <linearGradient id="fp-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.55" />
      </linearGradient>
    </svg>
  );
}
