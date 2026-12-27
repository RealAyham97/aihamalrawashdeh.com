import type { Locale } from "@/content/experience";
import type { ArticleText } from "@/content/posts";
import type { Project } from "@/content/projects";
import { getService } from "@/content/services";
import { localePath } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { LanguageLink } from "./language-link";
import { LogoPlate } from "./logo-plate";
import { MarkdownBody } from "./markdown-body";
import { MosaicBand } from "./mosaic/band";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

const TEXT = {
  en: { contact: "Tell me about your project", dates: "en-US" },
  ar: { contact: "أخبرني عن مشروعك", dates: "ar-JO-u-nu-latn" },
};

/** "June 24, 2026", in the page's language. */
export const formatDate = (iso: string, locale: Locale) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(TEXT[locale].dates, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

type Props = {
  article: ArticleText;
  locale: Locale;
  /** English path of the page. */
  path: string;
  /** Slug of the service offered at the end. */
  service: string;
  translated: boolean;
  /** Link above the title. */
  back: { href: string; label: string };
  date?: string;
  image?: { src: string; alt: string };
  logo?: Project["logo"];
};

/** A blog post or case study, in either language. */
export function ArticlePage({
  article,
  locale,
  path,
  service,
  translated,
  back,
  date,
  image,
  logo,
}: Props) {
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <>
      <SiteNav locale={locale} />
      <main>
        <article>
          <header className="u-gutter bg-garnet text-white pt-28 pb-10 lg:pt-36">
            <div className="wrap">
              <div className="flex flex-wrap gap-x-8">
                <Link href={back.href} className="link">
                  {back.label}
                </Link>
                {translated && <LanguageLink href={localePath(other, path)} to={other} />}
              </div>
              <h1 className="t-display-l mt-4 max-w-6xl">{article.title}</h1>
              <p className="t-body-l mt-6 max-w-prose">{article.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                {date && <time dateTime={date}>{formatDate(date, locale)}</time>}
                <ul className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </header>
          <MosaicBand />
          <div className="u-gutter bg-card py-12 lg:py-20">
            {image && (
              <Image
                src={image.src}
                alt={image.alt}
                width={1600}
                height={900}
                priority
                className="mx-auto mb-10 h-auto w-full max-w-4xl rounded-md"
                sizes="(max-width: 960px) 100vw, 900px"
              />
            )}
            {logo && (
              <LogoPlate
                logo={logo}
                locale={locale}
                className="mx-auto mb-10 aspect-2/1 max-w-4xl sm:aspect-3/1"
              />
            )}
            <MarkdownBody content={article.body} />
            <div className="buttons t-body-l mx-auto mt-12 max-w-prose">
              <Link href={localePath(locale, "/contact")} className="btn">
                {TEXT[locale].contact}
              </Link>
              <Link href={localePath(locale, `/services/${service}`)} className="link">
                {getService(service)?.label[locale]}
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
