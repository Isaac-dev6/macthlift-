import type { Metadata } from "next";

/**
 * Everything under /<locale>/r/<secret> is private to whoever holds the link:
 * - no Referer header, so the secret never leaks to another site (or to the photo host);
 * - never indexed.
 */
export const metadata: Metadata = {
  referrer: "no-referrer",
  robots: { index: false, follow: false, nocache: true },
};

export default function SecretLayout({
  children,
}: LayoutProps<"/[locale]/r/[secret]">) {
  return children;
}
