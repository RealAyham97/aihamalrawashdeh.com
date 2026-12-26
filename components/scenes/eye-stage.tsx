"use client";
import { mosaic } from "@/components/mosaic/state";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { localePath } from "@/lib/seo";
import Link from "next/link";

const TEXT = {
  en: {
    ...profile,
    join: ", ",
    at: " in ",
    intro:
      "Websites, dashboards, automations, and the marketing that gets them used, in Arabic and English.",
    ask: "Tell me what’s broken",
    shock: "Break the eye",
  },
  ar: {
    ...profile.ar,
    join: "، ",
    at: " في ",
    intro: "مواقع ولوحات بيانات وأتمتة، والتسويق الذي يوصلها إلى الناس، بالعربية والإنجليزية.",
    ask: "أخبرني ما الذي يحتاج إصلاحاً",
    shock: "بعثر العين",
  },
};

/** The home page's opening: the mosaic as an eye that looks back. */
export function EyeStage({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  return (
    <section id="top" className="stage is-eye" data-stage="eye">
      <div className="pin">
        <div className="hero-copy" data-stage-fade>
          {/* One h1 with the headline and who it is, so search engines get both. */}
          <h1>
            <span className="t-display-l block">{t.pitch}</span>{" "}
            <span className="mt-3 block text-lg font-medium leading-snug">
              {t.name + t.join + t.role + t.at + t.location}
            </span>
          </h1>
          <div>
            <p>{t.intro}</p>
            <div className="buttons mt-5 max-[820px]:mt-3.5">
              <Link href={localePath(locale, "/contact")} className="btn">
                {t.ask}
              </Link>
              <button
                type="button"
                className="btn is-ghost needs-3d"
                onClick={() => mosaic.shock(2.3)}
              >
                {t.shock}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
