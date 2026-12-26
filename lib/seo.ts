import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import type { Metadata } from "next";

export const SITE_URL = "https://www.aihamalrawashdeh.com";

/** The name in the page's own language. */
export const siteName = (locale: Locale) => (locale === "ar" ? profile.ar.name : profile.name);

/** Address of a page in a language, from its English path: "/faq" is "/ar/faq" in Arabic. */
export const localePath = (locale: Locale, path: string) =>
  locale === "en" ? path : path === "/" ? "/ar" : `/ar${path}`;

/** Full address. The home page has no trailing slash, to match its canonical. */
export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** hreflang links for a page that exists in both languages. */
export const alternatesFor = (path: string) => ({
  en: path,
  ar: localePath("ar", path),
  "x-default": path,
});

/** Points at the full Person in site-document.tsx, so every page names the same one. */
export const personRef = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  url: SITE_URL,
};

/** Breadcrumb data from [name, path] pairs, starting at the home page. */
export const breadcrumbs = (locale: Locale, ...items: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [[locale === "ar" ? "الرئيسية" : "Home", localePath(locale, "/")], ...items].map(
    ([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    }),
  ),
});

type PageMetaArgs = {
  /** Page title, without the site-name suffix (the root template adds it). */
  title: string;
  description: string;
  /** English path, e.g. "/faq". The canonical and og:url follow from it and the locale. */
  path: string;
  /** @default "en" */
  locale?: Locale;
  /** The page exists in both languages, so each version links to the other. */
  translated?: boolean;
  type?: "website" | "article";
  /** ISO date, only used for article pages. */
  publishedTime?: string;
};

/**
 * Builds per-page metadata with a self-referential canonical and a matching
 * Open Graph / Twitter card. Without this, child routes inherit the root's
 * canonical and OG, which makes every page look like a duplicate of the home page.
 */
export function pageMeta({
  title,
  description,
  path,
  locale = "en",
  translated,
  type = "website",
  publishedTime,
}: PageMetaArgs): Metadata {
  const url = localePath(locale, path);
  const ogTitle = `${title} · ${siteName(locale)}`;
  // Setting openGraph here replaces the root's, which drops the image that
  // app/opengraph-image.tsx adds, so point back to it.
  const images = [
    { url: "/opengraph-image", width: 1200, height: 630, alt: `${profile.name} · ${profile.role}` },
  ];
  const shared = {
    url,
    siteName: siteName(locale),
    title: ogTitle,
    description,
    locale: locale === "ar" ? "ar_JO" : "en_US",
    images,
  };

  return {
    title,
    description,
    alternates: { canonical: url, ...(translated ? { languages: alternatesFor(path) } : {}) },
    openGraph:
      type === "article"
        ? { type: "article", ...shared, publishedTime, authors: [siteName(locale)] }
        : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title: ogTitle, description, images },
  };
}
