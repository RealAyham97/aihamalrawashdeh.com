import { JsonLd } from "@/components/json-ld";
import { Mosaic } from "@/components/mosaic/mosaic";
import { Numbers } from "@/components/numbers";
import { AutomationScene } from "@/components/scenes/automation-scene";
import { FleetStage } from "@/components/scenes/fleet-stage";
import { QueryScene } from "@/components/scenes/query-scene";
import { WebsiteScene } from "@/components/scenes/website-scene";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WorkList } from "@/components/work-list";
import { absoluteUrl, breadcrumbs, pageMeta, personRef } from "@/lib/seo";
import Link from "next/link";

const DESCRIPTION =
  "Freelance IT services from Amman, Jordan: websites, Power BI dashboards, automation, and data analysis from one person, with the experience behind them.";

// Title kept short enough that the "· Aiham AlRawashdeh" template suffix still
// fits inside the ~60 characters Google renders before truncating.
export const metadata = pageMeta({
  title: "Freelance IT Services in Amman, Jordan",
  description: DESCRIPTION,
  path: "/it",
});

// This page is the hub for the /services/* pages beneath it, so it carries the
// same Service shape they do — without it the hub was semantically weaker than
// its own spokes.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Freelance IT services",
  serviceType: "IT services",
  description: DESCRIPTION,
  url: absoluteUrl("/it"),
  inLanguage: "en",
  areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "MENA", "Worldwide"],
  provider: personRef,
};

const breadcrumbJsonLd = breadcrumbs("en", ["IT Services", "/it"]);

const SERVICES = [
  {
    href: "/services/web-development",
    title: "Web development",
    text: "Fast, SEO-ready websites and web apps built with Next.js and React.",
  },
  {
    href: "/services/dashboards",
    title: "Power BI dashboards",
    text: "KPI reporting and business intelligence your team checks daily.",
  },
  {
    href: "/services/automation",
    title: "AI and workflow automation",
    text: "Approvals, reminders, and reports that run without anyone chasing them.",
  },
  {
    href: "/services/data-analysis",
    title: "Data and business analysis",
    text: "Metrics, requirements, and recommendations you can act on.",
  },
];

export default function ITPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Mosaic />
      <SiteNav />
      <main>
        <section className="band is-night">
          <QueryScene>
            <h1>
              <span className="t-display-l block">
                Built like an analyst, shipped like a developer.
              </span>{" "}
              <span className="mt-4 block text-lg font-medium leading-snug">
                Freelance IT services from Amman: websites, Power BI dashboards and automation
              </span>
            </h1>
          </QueryScene>
        </section>
        <section id="services" className="band">
          <div className="wrap">
            <div className="split">
              <h2 className="t-display-m">What I help with.</h2>
              <p>
                I offer freelance web development, Power BI dashboards, automation, and data
                analysis from Amman, Jordan, working remotely with clients across MENA and
                worldwide. Every build starts with the numbers: what the business needs to know,
                then the website, dashboard, or analysis that answers it.
              </p>
            </div>
            <ul className="border-b-2 border-text">
              {SERVICES.map((s) => (
                <li key={s.href} className="border-t-2 border-text">
                  <Link
                    href={s.href}
                    className="row-hover grid items-center gap-x-8 gap-y-1 py-6 lg:grid-cols-[1.1fr_1.6fr]"
                  >
                    <span className="t-display-s">{s.title}</span>
                    <span>{s.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn mt-10">
              Start a project
            </Link>
          </div>
        </section>
        <FleetStage>
          <h2 className="t-display-m">2,471 vehicles, one map.</h2>
        </FleetStage>
        <section id="websites" className="band">
          <WebsiteScene>
            <h2 className="t-display-m">Type your business. Get a website.</h2>
          </WebsiteScene>
        </section>
        <AutomationScene>
          <h2 className="t-display-m">Drag the mess straight.</h2>
        </AutomationScene>
        <WorkList />
        <Numbers />
      </main>
      <SiteFooter />
    </>
  );
}
