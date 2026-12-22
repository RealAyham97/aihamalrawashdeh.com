import { JsonLd } from "@/components/json-ld";
import { LanguageLink } from "@/components/language-link";
import { Mosaic } from "@/components/mosaic/mosaic";
import { FleetStage } from "@/components/scenes/fleet-stage";
import { FunnelStage } from "@/components/scenes/funnel-stage";
import { QueryScene } from "@/components/scenes/query-scene";
import { WebsiteScene } from "@/components/scenes/website-scene";
import type { Locale } from "@/content/experience";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { type Service, services } from "@/content/services";
import { SITE_URL } from "@/lib/seo";
import Link from "next/link";
import type { ReactNode } from "react";

const FAQ_LINK: Record<Locale, { href: string; label: string }> = {
  en: { href: "/faq", label: "More common questions" },
  ar: { href: "/ar/faq", label: "المزيد من الأسئلة الشائعة" },
};

const RELATED_TITLE: Record<Locale, string> = { en: "Related", ar: "خدمات أخرى" };

const HOME_CRUMB: Record<Locale, string> = { en: "Home", ar: "الرئيسية" };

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
    default:
      return (
        <section className="band is-night">
          <QueryScene locale={locale}>{children}</QueryScene>
        </section>
      );
  }
}

function pathsFor(service: Service): Record<Locale, string> {
  return { en: `/services/${service.slug}`, ar: `/ar/services/${service.slug}` };
}

/**
 * Shared body for the English and Arabic service landing pages. The Arabic
 * variant is wrapped in dir="rtl"/lang="ar" by its route.
 */
export function ServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const content = service[locale];
  const paths = pathsFor(service);
  const otherLocale: Locale = locale === "en" ? "ar" : "en";

  const related = [
    ...services
      .filter((s) => s.slug !== service.slug)
      .map((s) => ({ href: pathsFor(s)[locale], label: s.label[locale] })),
    // Posts are English only.
    ...(locale === "en" ? posts.filter((p) => p.service === service.slug) : []).map((p) => ({
      href: `/blog/${p.slug}`,
      label: p.metaTitle ?? p.title,
    })),
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.h1,
    serviceType: content.serviceType,
    description: content.metaDescription,
    url: `${SITE_URL}${paths[locale]}`,
    inLanguage: locale,
    areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "MENA", "Worldwide"],
    provider: {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      url: SITE_URL,
    },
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: HOME_CRUMB[locale], item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: content.h1,
        item: `${SITE_URL}${paths[locale]}`,
      },
    ],
  };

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
            <LanguageLink href={paths[otherLocale]} to={otherLocale} />
          </div>
        </Opening>

        <section className="band is-card">
          <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
            <div className="space-y-5 t-body-l">
              {content.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link href="/contact" className="btn mt-3">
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
            <Link href={FAQ_LINK[locale].href} className="link mt-8">
              {FAQ_LINK[locale].label}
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
                  <Link href={link.href} className="row-hover t-display-s block py-5">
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
