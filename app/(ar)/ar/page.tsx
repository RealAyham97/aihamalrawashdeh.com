import { AboutBand } from "@/components/about-band";
import { JsonLd } from "@/components/json-ld";
import { Mosaic } from "@/components/mosaic/mosaic";
import { AutomationScene } from "@/components/scenes/automation-scene";
import { EyeStage } from "@/components/scenes/eye-stage";
import { FleetStage } from "@/components/scenes/fleet-stage";
import { FunnelStage } from "@/components/scenes/funnel-stage";
import { WebsiteScene } from "@/components/scenes/website-scene";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { caseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { SITE_URL, pageMeta, personRef } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "مطور ومسوّق رقمي مستقل في الأردن",
  description:
    "أيهم الرواشدة، مطور ويب ومسوّق رقمي مستقل في عمّان: مواقع إلكترونية ولوحات Power BI وأتمتة وحملات تسويق بنتائج قابلة للقياس، للأعمال في الأردن والخليج.",
  path: "/",
  locale: "ar",
  translated: true,
});

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `${profile.ar.name}، ${profile.ar.role}`,
  url: `${SITE_URL}/ar`,
  inLanguage: "ar",
  about: personRef,
};

export default function ArabicHome() {
  return (
    <>
      <JsonLd data={webPageJsonLd} />
      <Mosaic />
      <SiteNav locale="ar" />
      <main>
        <EyeStage locale="ar" />
        <section id="services" className="band">
          <div className="wrap">
            <div className="split">
              <h2 className="t-display-m">بماذا أساعدك.</h2>
              <p>
                أعمل مستقلاً من عمّان مع عملاء في الأردن والسعودية والإمارات وسائر المنطقة العربية.
                شخص واحد يبني الموقع أو لوحة المعلومات، ثم يساعدك على جلب العملاء إليها.
              </p>
            </div>
            <ul className="border-b-2 border-text">
              {services.map((s) => (
                <li key={s.slug} className="border-t-2 border-text">
                  <Link
                    href={`/ar/services/${s.slug}`}
                    className="row-hover grid items-center gap-x-8 gap-y-1 py-6 lg:grid-cols-[1.1fr_1.6fr]"
                  >
                    <span className="t-display-s">{s.label.ar}</span>
                    <span>{s.ar.offerings[0]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FleetStage locale="ar" long>
          <h2 className="t-display-m">2,471 مركبة على خريطة واحدة.</h2>
        </FleetStage>
        <section id="websites" className="band">
          <WebsiteScene locale="ar">
            <h2 className="t-display-m">اكتب اسم عملك وشاهد موقعك.</h2>
          </WebsiteScene>
        </section>
        <AutomationScene locale="ar">
          <h2 className="t-display-m">من الفوضى إلى خط مستقيم.</h2>
        </AutomationScene>
        <FunnelStage locale="ar">
          <h2 className="t-display-m">تتبّع كل دولار حتى آخره.</h2>
        </FunnelStage>
        <section id="work" className="band">
          <div className="wrap">
            <h2 className="t-display-m mb-10">ماذا بنيت، ولمن.</h2>
            <ul className="border-b-2 border-text">
              {caseStudies.map((c) => (
                <li key={c.slug} className="border-t-2 border-text">
                  <Link
                    href={`/ar/work/${c.slug}`}
                    className="row-hover grid items-center gap-x-8 gap-y-1 py-6 lg:grid-cols-[1.1fr_1.6fr]"
                  >
                    <span className="t-display-s">{c.ar.title}</span>
                    <span>{c.ar.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <AboutBand locale="ar" />
      </main>
      <SiteFooter locale="ar" />
    </>
  );
}
