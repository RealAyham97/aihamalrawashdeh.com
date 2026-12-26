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
import { SITE_URL, alternatesFor, personRef } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

// Self-referential canonical for the home page (the root layout sets none).
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: alternatesFor("/") },
};

// The root entity for the site. The Person in the root layout describes who
// runs it; this describes the site itself and names that Person as publisher,
// which is what ties the two together for search engines.
const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: profile.name,
  alternateName: profile.ar.name,
  url: SITE_URL,
  inLanguage: ["en", "ar"],
  publisher: personRef,
};

export default function Home() {
  return (
    <>
      <JsonLd data={webSiteJsonLd} />
      <Mosaic />
      <SiteNav />
      <main>
        <EyeStage />
        <FleetStage
          long
          more={
            <Link href="/services/dashboards" className="link">
              Power BI dashboards
            </Link>
          }
        >
          <h2 className="t-display-m">2,471 vehicles, one map.</h2>
        </FleetStage>
        <section id="experience" className="band is-night">
          <QueryScene
            more={
              <a href={resumeRequest.href} className="link">
                Request my résumé
              </a>
            }
          >
            <h2 className="t-display-m">Ask my résumé a question.</h2>
          </QueryScene>
        </section>
        <section id="websites" className="band">
          <WebsiteScene
            more={
              <Link href="/services/web-development" className="link">
                Website and web app development
              </Link>
            }
          >
            <h2 className="t-display-m">Type your business. Get a website.</h2>
          </WebsiteScene>
        </section>
        <AutomationScene
          more={
            <Link href="/services/automation" className="link">
              AI and workflow automation
            </Link>
          }
        >
          <h2 className="t-display-m">Drag the mess straight.</h2>
        </AutomationScene>
        <LaptopScene>
          <h2 className="t-display-m">Then people have to find it.</h2>
          <p>
            SEO, Google, Meta and Snapchat ads, in Arabic and English.{" "}
            <Link href="/marketing" className="link min-h-0!">
              See my marketing work
            </Link>
          </p>
        </LaptopScene>
        <FunnelStage>
          <h2 className="t-display-m">Follow every dollar down.</h2>
        </FunnelStage>
        <PadelScene />
        <WorkList />
        <Numbers />
        <AboutBand />
        <HelloStage />
      </main>
      <SiteFooter />
    </>
  );
}
