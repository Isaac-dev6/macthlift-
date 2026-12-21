import { resolveLocale } from "@/i18n/locale-param";
import { UnlockScreen } from "./UnlockScreen";

/** Demo unlock screen. The real one (reached from a stored result) is /r/<secret>/unlock. */
export default async function UnlockPage({
  params,
}: PageProps<"/[locale]/unlock">) {
  const locale = await resolveLocale(params);
  return <UnlockScreen locale={locale} backHref="/result" />;
}
