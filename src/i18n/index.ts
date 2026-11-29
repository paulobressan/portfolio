import type { Lang } from "@/types";
import { en, type Messages } from "./en";
import { es } from "./es";
import { langs, meta } from "./meta";
import { pt } from "./pt";

const messages: Record<Lang, Messages> = { en, pt, es };

declare global {
  /** Set by scripts/prerender.mjs before the app is imported at build time. */
  var __PRERENDER_LANG__: Lang | undefined;
}

/** Each language is its own page, so the language never changes after load. */
export const lang: Lang = import.meta.env.SSR
  ? (globalThis.__PRERENDER_LANG__ ?? "en")
  : (langs.find((l) => meta[l].htmlLang === document.documentElement.lang) ?? "en");

export const t = messages[lang];
export const locale = meta[lang].htmlLang;
