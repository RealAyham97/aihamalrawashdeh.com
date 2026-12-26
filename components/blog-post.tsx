import type { Locale } from "@/content/experience";
import { postsIn } from "@/content/posts";
import { SITE_URL, absoluteUrl, breadcrumbs, localePath, pageMeta, personRef } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "./article-page";
import { BLOG } from "./blog-index";
import { JsonLd } from "./json-ld";

const find = (slug: string, locale: Locale) => postsIn(locale).find((p) => p.post.slug === slug);

export function postMeta(slug: string, locale: Locale): Metadata {
  const found = find(slug, locale);
  if (!found) return {};
  return pageMeta({
    title: found.text.metaTitle,
    description: found.text.description,
    path: `/blog/${slug}`,
    locale,
    translated: Boolean(found.post.ar),
    type: "article",
    publishedTime: found.post.date,
  });
}

/** The page at /blog/[slug] and /ar/blog/[slug]. */
export function BlogPost({ slug, locale }: { slug: string; locale: Locale }) {
  const found = find(slug, locale);
  if (!found) notFound();
  const { post, text } = found;
  const path = `/blog/${slug}`;
  const blog = localePath(locale, "/blog");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: text.title,
          description: text.description,
          inLanguage: locale,
          datePublished: post.date,
          dateModified: post.date,
          author: personRef,
          publisher: personRef,
          mainEntityOfPage: absoluteUrl(localePath(locale, path)),
          image: `${SITE_URL}/opengraph-image`,
          keywords: text.tags.join(", "),
        }}
      />
      <JsonLd
        data={breadcrumbs(
          locale,
          [BLOG[locale].title, blog],
          [text.title, localePath(locale, path)],
        )}
      />
      <ArticlePage
        article={text}
        locale={locale}
        path={path}
        service={post.service}
        translated={Boolean(post.ar)}
        back={{ href: blog, label: BLOG[locale].all }}
        date={post.date}
      />
    </>
  );
}
