import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

/**
 * Bottom navigation of the "parcours" zone only (the audit tunnel has none).
 * A floating dark pill, away from the edges: the active tab is a white pill with its label,
 * the others are icons; the profile is Alex's round photo at the end of the bar.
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
      {/* One grey glass pill: the active tab is a white pill with its name, the others are icons,
          Alex's round photo closes the bar. */}
      <ul className="mx-auto flex max-w-[24rem] items-center justify-between gap-0.5 rounded-full border border-white/[0.06] bg-[rgb(44_46_50/0.82)] p-1.5 shadow-[0_16px_40px_-12px_rgb(0_0_0/1)] backdrop-blur-xl backdrop-saturate-150">
        {ITEMS.map((item) => {
          const on = item.key === active;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                aria-label={on ? undefined : t(item.key)}
                className={`flex h-[3.25rem] items-center justify-center gap-1.5 rounded-full text-[0.9375rem] font-semibold transition-colors ${
                  on ? "bg-fg px-3.5 text-ink shadow-[0_4px_14px_rgb(0_0_0/0.5)]" : "w-11 text-fg/55 hover:text-fg"
                }`}
              >
                <Icon name={item.icon} className="size-[1.375rem]" strokeWidth={on ? 2.25 : 1.75} />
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
            className={`block size-11 overflow-hidden rounded-full border-2 ${active === "profile" ? "border-fg" : "border-white/20"}`}
          >
            <Photo scene="portrait" className="size-full" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
