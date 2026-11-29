import type { Plugin } from "vite";
import { career } from "./src/data/career";
import { profile } from "./src/data/profile";
import { langs, meta, SITE_URL } from "./src/i18n/meta";
import type { Lang } from "./src/types";

const GA_ID = "G-SE1SD7XGH8";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Only the root page redirects. A saved choice wins over the browser language. */
const languageRedirect = `
    <script>
      (function () {
        var saved = null;
        try { saved = localStorage.getItem("lang"); } catch (e) {}
        var lang = saved || (navigator.language || "").slice(0, 2).toLowerCase();
        if (lang === "pt" || lang === "es") {
          location.replace("/" + lang + "/" + location.search + location.hash);
        }
      })();
    </script>`;

/**
 * Structured data for search engines: a profile page about one person,
 * with the companies he works at and his public profiles.
 */
function structuredData(lang: Lang) {
  const page = meta[lang];
  const url = SITE_URL + page.path;
  const companies = career
    .filter((entry) => entry.track === "founder" && !entry.end && entry.url)
    .map((entry) => ({ "@type": "Organization", name: entry.company, url: entry.url }));
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: page.htmlLang,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      url,
      email: `mailto:${profile.email}`,
      jobTitle: page.jobTitle,
      description: page.description,
      image: `${SITE_URL}/paulo.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Batatais", addressRegion: "SP", addressCountry: "BR" },
      worksFor: companies,
      knowsAbout: ["Software engineering", "Rust", "TypeScript", "Vue", "Kubernetes", "Cardano", "Blockchain"],
      knowsLanguage: ["pt-BR", "en", "es"],
      alumniOf: { "@type": "CollegeOrUniversity", name: "UNIP" },
      sameAs: [profile.linkedIn, profile.github, profile.x],
    },
  };
  // "<" is escaped so the JSON cannot close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function head(lang: Lang) {
  const page = meta[lang];
  const url = SITE_URL + page.path;
  const title = escape(page.title);
  const description = escape(page.description);
  const alternates = langs
    .map(
      (l) =>
        `<link rel="alternate" hreflang="${meta[l].htmlLang}" href="${SITE_URL}${meta[l].path}" />`,
    )
    .join("\n    ");
  const otherLocales = langs
    .filter((l) => l !== lang)
    .map((l) => `<meta property="og:locale:alternate" content="${meta[l].ogLocale}" />`)
    .join("\n    ");

  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />${lang === "en" ? languageRedirect : ""}
    <script>
      (function () {
        var saved = null;
        try { saved = localStorage.getItem("theme"); } catch (e) {}
        var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.classList.toggle("dark", dark);
      })();
    </script>
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="author" content="${profile.name}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0e1014" media="(prefers-color-scheme: dark)" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:site_name" content="${profile.name}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE_URL}/og-image.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${title}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="profile" />
    <meta property="profile:first_name" content="Paulo" />
    <meta property="profile:last_name" content="Bressan" />
    <meta property="og:locale" content="${page.ogLocale}" />
    ${otherLocales}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Paulo_BressanJr" />
    <meta name="twitter:creator" content="@Paulo_BressanJr" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <script type="application/ld+json">${structuredData(lang)}</script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag() { dataLayer.push(arguments); }
      gtag("js", new Date());
      gtag("config", "${GA_ID}");
    </script>`;
}

/** Fills <!--site-head--> and <!--site-noscript--> from the page's <html lang>. */
export function siteHead(): Plugin {
  return {
    name: "site-head",
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const lang = langs.find((l) => html.includes(`lang="${meta[l].htmlLang}"`));
        if (!lang) throw new Error(`site-head: unknown language in ${ctx.path}`);
        return html
          .replace("<!--site-head-->", () => head(lang))
          .replace(
            "<!--site-noscript-->",
            () =>
              `<noscript><p style="padding:2rem">${escape(meta[lang].noscript)} <a href="mailto:paulo@bressan.me">paulo@bressan.me</a>.</p></noscript>`,
          );
      },
    },
  };
}
