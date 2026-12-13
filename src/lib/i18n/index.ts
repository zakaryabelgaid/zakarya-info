import type { Locale, Translations } from "./types";
import { ar } from "./ar";
import { fr } from "./fr";
import { en } from "./en";

export * from "./types";

export const translations: Record<Locale, Translations> = { ar, fr, en };

export const locales: Locale[] = ["ar", "fr", "en"];

export const localeLabels: Record<Locale, string> = {
  ar: "AR",
  fr: "FR",
  en: "EN",
};

export const defaultLocale: Locale = "ar";

export const PHONE_PRIMARY = "0540299820";
export const PHONE_SECONDARY = "0697984974";
export const EMAIL = "zakarya.belgaid@gmail.com";
export const WHATSAPP_URL = `https://wa.me/213${PHONE_PRIMARY.replace(/^0/, "")}`;
export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61593946111752";
