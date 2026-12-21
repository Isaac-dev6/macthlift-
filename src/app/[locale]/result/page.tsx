import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";
import { ResultScreen } from "./ResultScreen";

/** Demo free result (made-up data, nothing stored). The real one lives at /r/<secret>. */
export default async function ResultPage({
  params,
}: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const a = getMockAnalysis(locale);
  return (
    <ResultScreen
      result={a}
      errors={a.freeErrors}
      photoCount={a.photos.filter((p) => p.verdict !== "add").length}
      unlockHref="/unlock"
    />
  );
}
