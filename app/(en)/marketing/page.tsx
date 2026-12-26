import { JsonLd } from "@/components/json-ld";
import { MarketingContent } from "@/components/marketing/marketing-content";
import { ParallaxZoomHero } from "@/components/marketing/parallax-zoom-hero";
import { Mosaic } from "@/components/mosaic/mosaic";
import { FunnelStage } from "@/components/scenes/funnel-stage";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { absoluteUrl, breadcrumbs, pageMeta, personRef } from "@/lib/seo";

const DESCRIPTION =
  "Arabic and English marketing for Jordan, Saudi Arabia, and the Gulf: see how ad spend turns into customers, and the campaigns and content work behind it.";

// Shortened so the template suffix still fits inside the rendered SERP title.
export const metadata = pageMeta({
  title: "Arabic & English Marketing for MENA",
  description: DESCRIPTION,
  path: "/marketing",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Arabic and English digital marketing",
  serviceType: "Digital marketing",
  description: DESCRIPTION,
  url: absoluteUrl("/marketing"),
  inLanguage: ["en", "ar"],
  areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "MENA", "Worldwide"],
  provider: personRef,
};

const breadcrumbJsonLd = breadcrumbs("en", ["Digital Marketing", "/marketing"]);

export default function MarketingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Mosaic />
      <SiteNav />
      <main>
        <ParallaxZoomHero />
        <FunnelStage>
          <h2 className="t-display-m">Follow every dollar down.</h2>
        </FunnelStage>
        <MarketingContent />
      </main>
      <SiteFooter />
    </>
  );
}
