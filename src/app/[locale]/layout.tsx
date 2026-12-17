import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { productConfig } from "@/config/product";
import { routing } from "@/i18n/routing";
import { geistMono, montserrat } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: productConfig.name,
  // Demo skeleton: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${montserrat.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <div aria-hidden className="ml-grain" />
        <NextIntlClientProvider>
          <SiteHeader />
          <main className="relative mx-auto w-full max-w-md flex-1 px-5 pt-2">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
