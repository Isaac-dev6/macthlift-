"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { Icon } from "@/components/Icon";
import { BottomAction, CtaLayers, ctaClass } from "@/components/ui";
import { startCheckout, type UnlockState } from "./actions";

const initial: UnlockState = { error: null };

export function UnlockForm() {
  const t = useTranslations("unlock");
  const locale = useLocale();
  const [state, action, pending] = useActionState(startCheckout, initial);
  // Controlled fields: React resets uncontrolled ones after each action, which would wipe the email on error.
  const [email, setEmail] = useState("");
  const [waiver, setWaiver] = useState(false);

  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="locale" value={locale} />

      <div>
        <label htmlFor="email" className="ml-mono mb-2 block text-muted">
          {t("emailLabel")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("emailPlaceholder")}
          aria-invalid={state.error === "email"}
          aria-describedby="email-hint"
          className={`min-h-16 w-full rounded-full border bg-surface px-6 text-lg text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none ${state.error === "email" ? "border-bad" : "border-white/10"}`}
        />
        <p id="email-hint" className={`mt-2 text-base ${state.error === "email" ? "text-bad" : "text-muted"}`}>
          {state.error === "email" ? t("errorEmail") : t("emailHint")}
        </p>
      </div>

      <label className={`flex cursor-pointer items-start gap-4 rounded-3xl border bg-surface p-4 text-base leading-snug ${state.error === "waiver" ? "border-bad" : "border-white/[0.07]"}`}>
        <input
          type="checkbox"
          name="waiver"
          checked={waiver}
          onChange={(e) => setWaiver(e.target.checked)}
          className="mt-0.5 size-6 shrink-0 accent-[var(--color-accent)]"
          aria-invalid={state.error === "waiver"}
        />
        <span>{t("waiver")}</span>
      </label>
      {state.error === "waiver" ? <p className="text-base text-bad">{t("errorWaiver")}</p> : null}

      <BottomAction>
        <button type="submit" disabled={pending} className={ctaClass()}>
          <CtaLayers />
          <span data-label>{pending ? "…" : t("cta")}</span>
        </button>
        <p className="mt-3 text-center text-base text-muted">
          <Icon name="lock" className="mr-1.5 inline size-4 align-[-2px]" />
          {t("secureNote")}
        </p>
      </BottomAction>
    </form>
  );
}
