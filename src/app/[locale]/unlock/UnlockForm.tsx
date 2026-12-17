"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { BottomAction, buttonStyles } from "@/components/ui";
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
        <label htmlFor="email" className="mb-2 block text-lg font-semibold">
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
          className="min-h-14 w-full rounded-2xl border border-line bg-surface px-4 text-lg text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <p id="email-hint" className={`mt-2 text-base ${state.error === "email" ? "text-bad" : "text-muted"}`}>
          {state.error === "email" ? t("errorEmail") : t("emailHint")}
        </p>
      </div>

      <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-line bg-surface p-4 text-base">
        <input
          type="checkbox"
          name="waiver"
          checked={waiver}
          onChange={(e) => setWaiver(e.target.checked)}
          className="mt-1 size-6 shrink-0 accent-[var(--color-accent)]"
          aria-invalid={state.error === "waiver"}
        />
        <span>{t("waiver")}</span>
      </label>
      {state.error === "waiver" ? <p className="text-base text-bad">{t("errorWaiver")}</p> : null}

      <BottomAction>
        <button type="submit" disabled={pending} className={buttonStyles.primary}>
          {pending ? "…" : t("cta")}
        </button>
        <p className="mt-2 text-center text-base text-muted">{t("secureNote")}</p>
      </BottomAction>
    </form>
  );
}
