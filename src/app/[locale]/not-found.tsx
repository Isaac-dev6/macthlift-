import { useTranslations } from "next-intl";
import { CtaLink, SectionHead } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("errors");
  return (
    <div className="pt-10 pb-6">
      <SectionHead tag="404" tone="accent" first={t("notFoundTitle")} lead={t("notFoundText")} as="h1" />
      <CtaLink href="/">{t("home")}</CtaLink>
    </div>
  );
}
