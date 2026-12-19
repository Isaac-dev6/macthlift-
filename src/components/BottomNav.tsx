import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";

/** Bottom navigation of the "parcours" zone only (the audit tunnel has none). */
const ITEMS: { key: "home" | "journey" | "mission" | "progress" | "profile"; href: string; icon: IconName }[] = [
  { key: "home", href: "/", icon: "home" },
  { key: "journey", href: "/parcours", icon: "route" },
  { key: "mission", href: "/mission", icon: "target" },
  { key: "progress", href: "/progres", icon: "chart" },
  { key: "profile", href: "/report", icon: "user" },
];

export type NavKey = (typeof ITEMS)[number]["key"];

export function BottomNav({ active }: { active: NavKey }) {
  const t = useTranslations("nav");
  return (
    <nav aria-label={t("label")} className="ml-nav fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink">
      <ul className="mx-auto flex max-w-md items-center justify-between px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {ITEMS.map((item) => {
          const on = item.key === active;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-12 min-w-14 flex-col items-center justify-center gap-1 rounded-full px-3 text-[0.6875rem] font-semibold ${
                  on ? "bg-surface-2 text-fg" : "text-label hover:text-muted"
                }`}
              >
                <Icon name={item.icon} className="size-[1.375rem]" strokeWidth={1.5} />
                {t(item.key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
