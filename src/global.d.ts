import type { routing } from "@/i18n/routing";
import type messages from "../messages/fr.json";

// Makes missing or misspelled translation keys a TypeScript error.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
