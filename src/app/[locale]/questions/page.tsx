import { resolveLocale } from "@/i18n/locale-param";
import { QuestionsFlow } from "./QuestionsFlow";

export default async function QuestionsPage({ params }: PageProps<"/[locale]/questions">) {
  await resolveLocale(params);
  return <QuestionsFlow />;
}
