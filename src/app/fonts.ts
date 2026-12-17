import localFont from "next/font/local";

/**
 * Type pairing of the mockup: Inter Tight (tight grotesque) for all text,
 * Barlow Condensed for the huge score figures. Self-hosted, no Google call.
 */
export const interTight = localFont({
  src: "../../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-tight",
  display: "swap",
});

export const barlowCondensed = localFont({
  src: [
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-barlow",
  display: "swap",
});
