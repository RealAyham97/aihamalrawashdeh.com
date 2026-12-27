import { JsonLd } from "@/components/json-ld";
import { LanguageLink } from "@/components/language-link";
import { Mosaic } from "@/components/mosaic/mosaic";
import { AutomationScene } from "@/components/scenes/automation-scene";
import { FleetStage } from "@/components/scenes/fleet-stage";
import { FunnelStage } from "@/components/scenes/funnel-stage";
import { QueryScene } from "@/components/scenes/query-scene";
import { WebsiteScene } from "@/components/scenes/website-scene";
import { caseStudies } from "@/content/case-studies";
import type { Locale } from "@/content/experience";
import { posts } from "@/content/posts";
import { priceOffers, priceText, prices } from "@/content/prices";
import { type Service, services } from "@/content/services";
import { absoluteUrl, breadcrumbs, localePath, personRef } from "@/lib/seo";
import Link from "next/link";
import type { ReactNode } from "react";

const FAQ_LINK: Record<Locale, string> = {
  en: "More common questions",
  ar: "المزيد من الأسئلة الشائعة",
};

const PRICES: Record<Locale, { title: string; note: string }> = {
  en: {
    title: "Prices",
    note: "Prices are in Jordanian dinars (1 JOD is about 1.41 USD). You get a fixed price before work starts.",
  },
  ar: {
    title: "الأسعار",
    note: "الأسعار بالدينار الأردني (الدينار نحو 1.41 دولار). وتحصل على سعر ثابت قبل بدء العمل.",
  },
};

const RELATED_TITLE: Record<Locale, string> = { en: "Related", ar: "اقرأ أيضاً" };

/** Each service opens with the demo that shows it working. */
function Opening({
  slug,
  locale,
  children,
}: { slug: string; locale: Locale; children: ReactNode }) {
  switch (slug) {
    case "dashboards":
      return <FleetStage locale={locale}>{children}</FleetStage>;
    case "digital-marketing":
      return <FunnelStage locale={locale}>{children}</FunnelStage>;
    case "web-development":
      return (
        <section className="band">
          <WebsiteScene locale={locale}>{children}</WebsiteScene>
        </section>
      );
    case "automation":
      return <AutomationScene locale={locale}>{children}</AutomationScene>;
    default:
      return (
        <section className="band is-night">
          <QueryScene locale={locale}>{children}</QueryScene>
        </section>
      );
  }
}

/**
 * Shared body for the English and Arabic service landing pages. The page's
 * language and direction come from the root layout.
 */
export function ServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const content = service[locale];
  const { items, note } = prices[service.slug];
  const path = `/services/${service.slug}`;
  const otherLocale: Locale = locale === "en" ? "ar" : "en";

  const related = [
    ...caseStudies
      .filter((c) => c.service === service.slug)
      .map((c) => ({ href: `/work/${c.slug}`, label: c[locale].title })),
    ...posts.flatMap((p) => {
      const text = p[locale]; // the first post has no Arabic version
      return text && p.service === service.slug
        ? [{ href: `/blog/${p.slug}`, label: text.title }]
        : [];
    }),
    ...services
      .filter((s) => s.slug !== service.slug)
      .map((s) => ({ href: `/services/${s.slug}`, label: s.label[locale] })),
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label[locale],
    serviceType: content.serviceType,
    description: content.metaDescription,
    url: absoluteUrl(localePath(locale, path)),
    inLanguage: locale,
    areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "MENA", "Worldwide"],
    provider: personRef,
    offers: priceOffers(service.slug, locale),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumbJsonLd = breadcrumbs(locale, [service.label[locale], localePath(locale, path)]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Mosaic />
      <main>
        <Opening slug={service.slug} locale={locale}>
          <div>
            <h1 className="t-display-m">{content.h1}</h1>
            <LanguageLink href={localePath(otherLocale, path)} to={otherLocale} />
            <p className="mt-3">{content.lead}</p>
          </div>
        </Opening>

        <section className="band is-card">
          <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
            <div className="space-y-5 t-body-l">
              {content.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link href={localePath(locale, "/contact")} className="btn mt-3">
                {content.cta}
              </Link>
            </div>
            <div>
              <h2 className="t-display-s">{content.offeringsTitle}</h2>
              <ul className="mt-5">
                {content.offerings.map((o) => (
                  <li key={o} className="border-t-2 border-border py-3.5">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="prices" className="band is-night">
          <div className="wrap">
            <h2 className="t-display-m">{PRICES[locale].title}</h2>
            <dl className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
              {items.map((p) => (
                <div key={p.name.en}>
                  <dt>{p.name[locale]}</dt>
                  <dd className="t-display-s mt-1">{priceText(p, locale)}</dd>
                  <dd className="mt-3">{p.scope[locale]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-prose">
              {note[locale]} {PRICES[locale].note}
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2 className="t-display-m">{content.processTitle}</h2>
            <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {content.process.map((step, i) => (
                <li key={step}>
                  <span aria-hidden className="t-tile block text-[5rem] text-accent">
                    {i + 1}
                  </span>
                  <p className="mt-3">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band is-card">
          <div className="wrap">
            <h2 className="t-display-m">{content.faqTitle}</h2>
            <dl className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
              {content.faqs.map((item) => (
                <div key={item.q}>
                  <dt className="t-display-s">{item.q}</dt>
                  <dd className="mt-3">{item.a}</dd>
                </div>
              ))}
            </dl>
            <Link href={localePath(locale, "/faq")} className="link mt-8">
              {FAQ_LINK[locale]}
            </Link>
          </div>
        </section>

        <nav aria-labelledby="related" className="band">
          <div className="wrap">
            <h2 id="related" className="t-display-m mb-8">
              {RELATED_TITLE[locale]}
            </h2>
            <ul className="border-b-2 border-text">
              {related.map((link) => (
                <li key={link.href} className="border-t-2 border-text">
                  <Link
                    href={localePath(locale, link.href)}
                    className="row-hover t-display-s block py-5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </main>
    </>
  );
}
