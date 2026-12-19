import localFont from "next/font/local";

/** Inter, the single typeface of the design system (weights 400 / 600 / 700 / 800). Self-hosted, no Google call. */
export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
