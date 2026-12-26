import type { Locale } from "@/content/experience";
import { postsIn } from "@/content/posts";
import { absoluteUrl, breadcrumbs, localePath, pageMeta, personRef, siteName } from "@/lib/seo";
import Link from "next/link";
import { formatDate } from "./article-page";
import { JsonLd } from "./json-ld";
import { LanguageLink } from "./language-link";
import { PageHead } from "./page-head";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

export const BLOG = {
  en: {
    title: "Blog",
    all: "All posts",
    metaTitle: "Blog: Websites, Power BI & Marketing",
    description:
      "Practical guides for businesses in Jordan and the Gulf: website costs, Power BI or Excel, Arabic SEO, and what to automate first.",
  },
  ar: {
    title: "المدونة",
    all: "كل المقالات",
    metaTitle: "مدونة المواقع وPower BI والتسويق",
    description:
      "أدلة عملية للأعمال في الأردن والخليج: تكلفة المواقع الإلكترونية، وPower BI أم Excel، والسيو العربي، ومن أين تبدأ أتمتة عملك.",
  },
};

export const blogMeta = (locale: Locale) =>
  pageMeta({
    title: BLOG[locale].metaTitle,
    description: BLOG[locale].description,
    path: "/blog",
    locale,
    translated: true,
  });

/** The page at /blog and /ar/blog. */
export function BlogIndex({ locale }: { locale: Locale }) {
  const t = BLOG[locale];
  const other: Locale = locale === "en" ? "ar" : "en";
  const url = localePath(locale, "/blog");
  const list = postsIn(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${t.title} · ${siteName(locale)}`,
          description: t.description,
          url: absoluteUrl(url),
          inLanguage: locale,
          author: personRef,
          blogPost: list.map(({ post, text }) => ({
            "@type": "BlogPosting",
            headline: text.title,
            description: text.description,
            datePublished: post.date,
            url: absoluteUrl(localePath(locale, `/blog/${post.slug}`)),
            author: personRef,
          })),
        }}
      />
      <JsonLd data={breadcrumbs(locale, [t.title, url])} />
      <SiteNav locale={locale} />
      <main className="bg-garnet text-white">
        <PageHead title={t.title}>
          <LanguageLink href={localePath(other, "/blog")} to={other} />
        </PageHead>
        <section className="band bg-garnet!">
          <ul className="wrap space-y-16">
            {list.map(({ post, text }) => (
              <li key={post.slug}>
                <article className="split mb-0!">
                  <h2 className="t-display-m">
                    <Link
                      href={localePath(locale, `/blog/${post.slug}`)}
                      className="hover:underline hover:decoration-saffron hover:underline-offset-8"
                    >
                      {text.title}
                    </Link>
                  </h2>
                  <div className="space-y-4">
                    <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                    <p>{text.description}</p>
                    <ul className="flex flex-wrap gap-2">
                      {text.tags.slice(0, 3).map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
