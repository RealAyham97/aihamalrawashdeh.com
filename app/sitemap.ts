import { caseStudies } from "@/content/case-studies";
import { postsIn } from "@/content/posts";
import { services } from "@/content/services";
import { absoluteUrl, localePath } from "@/lib/seo";
import type { MetadataRoute } from "next";

const LOCALES = ["en", "ar"] as const;

/**
 * When the words on each page last changed. Change the date along with the words:
 * Google ignores dates that move on every build, and a deploy tells Bing about
 * the pages with a new one (.github/workflows/indexnow.yml).
 */
const ENGLISH_ONLY = { "/it": "2026-12-27", "/marketing": "2026-12-26" };
/** English paths of the pages that exist in both languages. */
const BOTH = {
  "/": "2026-12-28",
  "/blog": "2026-12-28",
  "/faq": "2026-12-27",
  "/contact": "2026-12-28",
  ...Object.fromEntries(services.map((s) => [`/services/${s.slug}`, "2026-12-27"])),
  "/services/automation": "2026-12-28",
  ...Object.fromEntries(caseStudies.map((c) => [`/work/${c.slug}`, "2026-12-27"])),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(ENGLISH_ONLY),
    ...LOCALES.flatMap((l) => [
      ...Object.entries(BOTH).map(([path, date]) => [localePath(l, path), date]),
      ...postsIn(l).map(({ post }) => [localePath(l, `/blog/${post.slug}`), post.date]),
    ]),
  ].map(([path, lastModified]) => ({ url: absoluteUrl(path), lastModified }));
}
