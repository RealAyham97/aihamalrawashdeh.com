import "@/app/globals.css";
import { JsonLd } from "@/components/json-ld";
import { CHECK_3D } from "@/components/mosaic/check-3d";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { SITE_URL, personRef } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import {
  Handjet,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  Kufam,
} from "next/font/google";
import Script from "next/script";

const GITHUB_URL = "https://github.com/RealAyham97";
// GA4 measurement ID. Public by design — it ships to every client in the tag
// itself — so it lives here rather than in an environment variable.
const GA_MEASUREMENT_ID = "G-J417WFYT2Z";
// Home-page search result text: keyword-relevant, distinct from the hero tagline.
const HOME_TITLE = `${profile.name} · Freelance Developer & Marketer, Jordan`;
const HOME_DESCRIPTION =
  "Freelance full-stack developer and digital marketer in Amman, Jordan. Websites, Power BI dashboards, and data-driven marketing with measurable results.";

const display = Kufam({ subsets: ["latin", "arabic"], variable: "--font-kufam", display: "swap" });
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});
// Not preloaded: only real code uses it.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});
const tile = Handjet({
  subsets: ["latin"],
  axes: ["ELGR", "ELSH"],
  variable: "--font-handjet",
  display: "swap",
});
// Not preloaded: unicode-range keeps it from downloading where there is no Arabic.
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

/** Shared by both root layouts. The Arabic one replaces the title template. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s · ${profile.name}` },
  description: HOME_DESCRIPTION,
  // No canonical here on purpose: a blanket canonical would propagate to every
  // child route and make each page look like a duplicate of the home page.
  // The home page sets its own in app/(en)/page.tsx; other routes use pageMeta().
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION },
  robots: { index: true, follow: true },
};

// Contact details (email, phone) are intentionally kept out of the structured
// data so they aren't exposed sitewide in page source. Reach out via /contact.
const personJsonLd = {
  "@context": "https://schema.org",
  ...personRef,
  // Other spellings people search for.
  alternateName: [profile.ar.name, "Ayham AlRawashdeh"],
  jobTitle: profile.role,
  image: `${SITE_URL}/aiham-alrawashdeh.webp`,
  description: HOME_DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
  knowsAbout: [
    "Full-stack development",
    "Web development",
    "Digital marketing",
    "SEO",
    "Data analysis",
    "Business analysis",
    "Business intelligence",
    "Power BI",
    "AI automation",
  ],
  knowsLanguage: ["en", "ar"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "American University of Madaba" },
  hasOccupation: {
    "@type": "Occupation",
    name: "Freelance Full-Stack Developer & Digital Marketer",
    occupationLocation: { "@type": "City", name: "Amman" },
    skills:
      "Web development, Power BI dashboards, data analysis, business analysis, SEO, paid advertising",
  },
  // Where the work is actually offered, and what is on offer. Deliberately
  // modelled on Person rather than LocalBusiness/ProfessionalService: there
  // is no premises customers visit, and LocalBusiness markup without one is a
  // structured-data guideline risk.
  areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "MENA", "Worldwide"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Freelance services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.label.en,
        url: `${SITE_URL}/services/${s.slug}`,
      },
    })),
  },
  sameAs: [profile.socials.linkedin, GITHUB_URL],
};

/** The <html> and everything every page loads. Each language has a root layout that renders it. */
export function SiteDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning // the script below marks it before React starts
      className={`${display.variable} ${sans.variable} ${mono.variable} ${tile.variable} ${arabic.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, not user input */}
        <script dangerouslySetInnerHTML={{ __html: CHECK_3D }} />
        <JsonLd data={personJsonLd} />
      </head>
      <body>
        {children}

        {/* Google tag (gtag.js). Here, so it loads on every route. afterInteractive keeps it off the critical path — it runs
            once hydration is done rather than blocking first paint. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
