/**
 * i18n setup for the USO Warkari public website (react-i18next).
 *
 * Translation keys are the English source strings themselves, so English
 * needs no resource file — i18next returns the key when a translation is
 * missing. Marathi strings live in `mr.json`.
 *
 * Structured content (courses, festivals, products, blog posts, …) keeps its
 * bilingual `{ en, mr }` shape in the data files and is resolved with the
 * `useLocalized()` hook below.
 */
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import mr from "./mr.json";

export type Lang = "en" | "mr";

/** A piece of content available in both supported languages. */
export type Localized = { en: string; mr: string };

const STORAGE_KEY = "uso-warkari-lang";

const savedLang =
  typeof window !== "undefined"
    ? window.localStorage.getItem(STORAGE_KEY)
    : null;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: {} },
    mr: { translation: mr },
  },
  lng: savedLang === "mr" || savedLang === "en" ? savedLang : "en",
  fallbackLng: "en",
  // Keys are full English sentences — disable nested-key parsing.
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, lng);
  }
  document.documentElement.lang = lng;
});

export default i18n;

/**
 * Returns a resolver for bilingual content objects kept in the data files.
 * Usage: `const loc = useLocalized(); loc(course.title)`.
 */
export function useLocalized() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language === "mr" ? "mr" : "en";
  return (entry: Localized) => entry[lang];
}
