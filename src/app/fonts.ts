import localFont from "next/font/local";

/** Same type pairing as the WIT site: Montserrat for text, Geist Mono for small labels. Self-hosted, no Google call. */
export const montserrat = localFont({
  src: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-mont",
  display: "swap",
});

export const geistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-gmono",
  display: "swap",
});
