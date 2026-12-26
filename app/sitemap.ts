import { caseStudies } from "@/content/case-studies";
import { postsIn } from "@/content/posts";
import { services } from "@/content/services";
import { absoluteUrl, localePath } from "@/lib/seo";
import type { MetadataRoute } from "next";

const LOCALES = ["en", "ar"] as const;

/** English paths of the pages that exist in both languages. */
const BOTH = [
  "/",
  "/blog",
  "/faq",
  "/contact",
  ...services.map((s) => `/services/${s.slug}`),
  ...caseStudies.map((c) => `/work/${c.slug}`),
];

// Only posts carry a date, because only theirs is known. Google ignores the
// dates of a site that marks every page as changed on every build, and it never
// reads priority or changeFrequency.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[
      "/it",
      "/marketing",
      ...LOCALES.flatMap((l) => BOTH.map((path) => localePath(l, path))),
    ].map((path) => ({ url: absoluteUrl(path) })),
    ...LOCALES.flatMap((l) =>
      postsIn(l).map(({ post }) => ({
        url: absoluteUrl(localePath(l, `/blog/${post.slug}`)),
        lastModified: post.date,
      })),
    ),
  ];
}
