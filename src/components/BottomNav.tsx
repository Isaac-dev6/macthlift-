import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

/**
 * Bottom navigation of the "parcours" zone only (the audit tunnel has none).
 * A floating dark pill, away from the edges: the active tab is a white pill with its label,
 * the others are icons; the profile is Alex's round photo on the right.
 */
const ITEMS: {
  key: "home" | "journey" | "mission" | "progress";
  href: string;
  icon: IconName;
}[] = [
  { key: "home", href: "/", icon: "home" },
  { key: "journey", href: "/parcours", icon: "route" },
  { key: "mission", href: "/mission", icon: "target" },
  { key: "progress", href: "/progres", icon: "chart" },
];

export type NavKey = (typeof ITEMS)[number]["key"] | "profile";

export function BottomNav({ active }: { active: NavKey }) {
  const t = useTranslations("nav");
  return (
    <nav
      aria-label={t("label")}
      className="ml-nav fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="mx-auto flex max-w-[26rem] items-center justify-between gap-1 rounded-full border border-white/[0.08] bg-[rgb(28_29_34/0.72)] p-1.5 shadow-[0_12px_36px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl backdrop-saturate-150">
        {ITEMS.map((item) => {
          const on = item.key === active;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                aria-label={on ? undefined : t(item.key)}
                className={`flex h-12 items-center justify-center gap-2 rounded-full text-[0.875rem] font-semibold transition-colors ${
                  on ? "bg-fg px-4 text-ink" : "w-12 text-muted hover:text-fg"
                }`}
              >
                <Icon
                  name={item.icon}
                  className="size-[1.375rem]"
                  strokeWidth={on ? 2 : 1.5}
                />
                {on ? t(item.key) : null}
              </Link>
            </li>
          );
        })}
        <li>
          <Link
            href="/report"
            aria-label={t("profileAria")}
            aria-current={active === "profile" ? "page" : undefined}
            className={`block size-12 overflow-hidden rounded-full border-2 ${active === "profile" ? "border-fg" : "border-surface-2"}`}
          >
            <Photo scene="portrait" className="size-full" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
