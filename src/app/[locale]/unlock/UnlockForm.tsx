"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { Icon } from "@/components/Icon";
import { BottomAction, Label } from "@/components/ui";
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
    <form action={action} noValidate className="space-y-4">
      <input type="hidden" name="locale" value={locale} />

      <div>
        <label htmlFor="email" className="mb-2 block">
          <Label as="span">{t("emailLabel")}</Label>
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
          className={`min-h-14 w-full rounded-2xl border bg-surface px-4 text-base text-fg placeholder:text-label focus:border-accent focus:outline-none ${state.error === "email" ? "border-bad" : "border-line"}`}
        />
        <p id="email-hint" className={`mt-2 text-[0.8125rem] ${state.error === "email" ? "text-bad" : "text-muted"}`}>
          {state.error === "email" ? t("errorEmail") : t("emailHint")}
        </p>
      </div>

      <label className={`flex cursor-pointer items-start gap-3.5 rounded-[24px] border bg-surface p-4 text-[0.9375rem] leading-snug ${state.error === "waiver" ? "border-bad" : "border-line"}`}>
        <input
          type="checkbox"
          name="waiver"
          checked={waiver}
          onChange={(e) => setWaiver(e.target.checked)}
          className="ml-check"
          aria-invalid={state.error === "waiver"}
        />
        <span>{t("waiver")}</span>
      </label>
      {state.error === "waiver" ? <p className="text-[0.8125rem] text-bad">{t("errorWaiver")}</p> : null}

      <BottomAction>
        <button type="submit" disabled={pending} className="ml-cta">
          <span data-label>{pending ? "…" : t("cta")}</span>
          <Icon name="arrowRight" className="size-5" strokeWidth={2.25} />
        </button>
        <p className="mt-2 text-center text-[0.75rem] text-muted">
          <Icon name="lock" className="mr-1 inline size-3.5 align-[-2px]" />
          {t("secureNote")}
        </p>
      </BottomAction>
    </form>
  );
}
