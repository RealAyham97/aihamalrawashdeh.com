import { AboutBand } from "@/components/about-band";
import { JsonLd } from "@/components/json-ld";
import { Mosaic } from "@/components/mosaic/mosaic";
import { Numbers } from "@/components/numbers";
import { AutomationScene } from "@/components/scenes/automation-scene";
import { EyeStage } from "@/components/scenes/eye-stage";
import { FleetStage } from "@/components/scenes/fleet-stage";
import { FunnelStage } from "@/components/scenes/funnel-stage";
import { HelloStage } from "@/components/scenes/hello-stage";
import { LaptopScene } from "@/components/scenes/laptop-scene";
import { PadelScene } from "@/components/scenes/padel-scene";
import { QueryScene } from "@/components/scenes/query-scene";
import { WebsiteScene } from "@/components/scenes/website-scene";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WorkList } from "@/components/work-list";
import { resumeRequest } from "@/content/contact";
import { profile } from "@/content/profile";
import { SITE_URL, localePath, pageMeta, personRef } from "@/lib/seo";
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
        <FleetStage
          locale="ar"
          more={
            <Link href="/ar/services/dashboards" className="link">
              لوحات معلومات Power BI
            </Link>
          }
        >
          <h2 className="t-display-m">2,471 مركبة على خريطة واحدة.</h2>
        </FleetStage>
        <section id="experience" className="band is-night">
          <QueryScene
            locale="ar"
            more={
              <a href={localePath("ar", resumeRequest.href)} className="link">
                اطلب سيرتي الذاتية
              </a>
            }
          >
            <h2 className="t-display-m">اسأل سيرتي الذاتية.</h2>
          </QueryScene>
        </section>
        <section id="websites" className="band">
          <WebsiteScene
            locale="ar"
            more={
              <Link href="/ar/services/web-development" className="link">
                تصميم وبرمجة المواقع
              </Link>
            }
          >
            <h2 className="t-display-m">اكتب اسم عملك وشاهد موقعك.</h2>
          </WebsiteScene>
        </section>
        <AutomationScene
          locale="ar"
          more={
            <Link href="/ar/services/automation" className="link">
              الأتمتة والذكاء الاصطناعي
            </Link>
          }
        >
          <h2 className="t-display-m">من الفوضى إلى خط مستقيم.</h2>
        </AutomationScene>
        <LaptopScene locale="ar">
          <h2 className="t-display-m">ثم يجب أن يجده الناس.</h2>
          <p>
            تحسين محركات البحث وإعلانات Google وMeta وSnapchat، بالعربية والإنجليزية.{" "}
            <Link href="/ar/services/digital-marketing" className="link min-h-0!">
              اطّلع على خدمات التسويق
            </Link>
          </p>
        </LaptopScene>
        <FunnelStage locale="ar">
          <h2 className="t-display-m">تتبّع كل دولار حتى آخره.</h2>
        </FunnelStage>
        <PadelScene locale="ar" />
        <WorkList locale="ar" />
        <Numbers locale="ar" />
        <AboutBand locale="ar" />
        <HelloStage locale="ar" />
      </main>
      <SiteFooter locale="ar" />
    </>
  );
}
