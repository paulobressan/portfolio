import type { Lang } from "../types";

export const SITE_URL = "https://paulo.bressan.me";

interface PageMeta {
  htmlLang: string;
  ogLocale: string;
  path: string;
  title: string;
  jobTitle: string;
  description: string;
  noscript: string;
}

/** Used at build time to fill the <head> of each page, and at run time for links. */
export const meta: Record<Lang, PageMeta> = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    path: "/",
    title: "Paulo Bressan, software engineer and founder",
    jobTitle: "Software engineer and founder",
    description:
      "Software engineer and founder in Brazil. Co-founder of Kindweek, Tapper and Batatais Food, building products with Rust, TypeScript and Vue.",
    noscript: "Turn on JavaScript to see this site, or write to",
  },
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    path: "/pt/",
    title: "Paulo Bressan, engenheiro de software e empreendedor",
    jobTitle: "Engenheiro de software e empreendedor",
    description:
      "Engenheiro de software e empreendedor no Brasil. Cofundador do Kindweek, da Tapper e do Batatais Food, criando produtos com Rust, TypeScript e Vue.",
    noscript: "Ative o JavaScript para ver este site, ou escreva para",
  },
  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    path: "/es/",
    title: "Paulo Bressan, ingeniero de software y emprendedor",
    jobTitle: "Ingeniero de software y emprendedor",
    description:
      "Ingeniero de software y emprendedor en Brasil. Cofundador de Kindweek, Tapper y Batatais Food, creando productos con Rust, TypeScript y Vue.",
    noscript: "Activa JavaScript para ver este sitio, o escribe a",
  },
};

export const langs = Object.keys(meta) as Lang[];
