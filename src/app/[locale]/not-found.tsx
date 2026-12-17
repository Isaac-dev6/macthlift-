import { useTranslations } from "next-intl";
import { ButtonLink, PageTitle } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("errors");
  return (
    <div className="pt-10 pb-6">
      <p className="mb-4 text-6xl font-extrabold text-accent">404</p>
      <PageTitle title={t("notFoundTitle")} subtitle={t("notFoundText")} />
      <ButtonLink href="/">{t("home")}</ButtonLink>
    </div>
  );
}
