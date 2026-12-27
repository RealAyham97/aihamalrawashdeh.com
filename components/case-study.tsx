import { caseStudies } from "@/content/case-studies";
import type { Locale } from "@/content/experience";
import { projects } from "@/content/projects";
import { SITE_URL, absoluteUrl, breadcrumbs, localePath, pageMeta, personRef } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "./article-page";
import { JsonLd } from "./json-ld";

const TEXT = {
  en: { back: "All work", href: "/it#work" },
  ar: { back: "كل الأعمال", href: "/ar#work" },
};
/** What each picture shows, in Arabic. The English is in content/projects.ts. */
const IMAGE_ALT_AR: Record<string, string> = {
  "gargash-power-bi-dashboard": "خريطة الأسطول والمركبات ملوّنة بحسب العلامة",
  "ecompanio-ai-saas": "الصفحة الرئيسية لموقع Ecompanio",
};

const find = (slug: string) => caseStudies.find((c) => c.slug === slug);

export function caseStudyMeta(slug: string, locale: Locale): Metadata {
  const study = find(slug)?.[locale];
  if (!study) return {};
  return pageMeta({
    title: study.metaTitle,
    description: study.description,
    path: `/work/${slug}`,
    locale,
    translated: true,
  });
}

/** The page at /work/[project] and /ar/work/[project]. */
export function CaseStudyPage({ slug, locale }: { slug: string; locale: Locale }) {
  const study = find(slug);
  if (!study) notFound();
  const text = study[locale];
  const project = projects.find((p) => p.slug === slug);
  const path = `/work/${slug}`;
  const alt = locale === "ar" ? IMAGE_ALT_AR[slug] : project?.imageAlt;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: text.title,
          description: text.description,
          inLanguage: locale,
          url: absoluteUrl(localePath(locale, path)),
          creator: personRef,
          keywords: text.tags.join(", "),
          ...(project?.image ? { image: `${SITE_URL}${project.image}` } : {}),
        }}
      />
      <JsonLd data={breadcrumbs(locale, [text.title, localePath(locale, path)])} />
      <ArticlePage
        article={text}
        locale={locale}
        path={path}
        service={study.service}
        translated
        back={{ href: TEXT[locale].href, label: TEXT[locale].back }}
        image={project?.image ? { src: project.image, alt: alt ?? text.title } : undefined}
        logo={project?.logo && { ...project.logo, alt: project.logo.alt[locale] }}
      />
    </>
  );
}
