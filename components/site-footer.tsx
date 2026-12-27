import { resumeRequest } from "@/content/contact";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { formatAmmanTime } from "@/lib/format";
import { localePath, siteName } from "@/lib/seo";
import Link from "next/link";
import { LiveLocalTime } from "./live-local-time";

const TEXT = {
  en: { services: "Services", time: ["It’s", "in Amman"], resume: "Request résumé" },
  ar: { services: "الخدمات", time: ["الساعة الآن", "في عمّان"], resume: "اطلب سيرتي الذاتية" },
};

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  return (
    <footer className="foot u-gutter bg-night py-10 text-[#ecd5d0]">
      <div className="wrap flex flex-wrap justify-between gap-x-12 gap-y-6">
        <div>
          <p className="font-display text-xl font-bold text-white">{siteName(locale)}</p>
          <p>
            {t.time[0]} <LiveLocalTime initial={formatAmmanTime()} /> {t.time[1]}
          </p>
        </div>
        <nav aria-label={t.services} className="flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={localePath(locale, `/services/${s.slug}`)}
              className="link font-medium"
            >
              {s.label[locale]}
            </Link>
          ))}
        </nav>
        <div className="flex gap-x-8">
          <a href={localePath(locale, resumeRequest.href)} className="link font-medium">
            {t.resume}
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link font-medium"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
