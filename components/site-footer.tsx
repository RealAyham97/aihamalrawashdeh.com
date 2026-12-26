import { resumeRequest } from "@/content/contact";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { formatAmmanTime } from "@/lib/format";
import Link from "next/link";
import { LiveLocalTime } from "./live-local-time";

export function SiteFooter() {
  return (
    <footer className="foot u-gutter bg-night py-10 text-[#ecd5d0]">
      <div className="wrap flex flex-wrap justify-between gap-x-12 gap-y-6">
        <div>
          <p className="font-display text-xl font-bold text-white">{profile.name}</p>
          <p>
            It’s <LiveLocalTime initial={formatAmmanTime()} /> in Amman
          </p>
        </div>
        <nav aria-label="Services" className="flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="link font-medium">
              {s.label.en}
            </Link>
          ))}
        </nav>
        <div className="flex gap-x-8">
          <a href={resumeRequest.href} className="link font-medium">
            Request résumé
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
