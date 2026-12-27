"use client";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { localePath } from "@/lib/seo";
import Link from "next/link";
import { useState } from "react";
import { BriefSentence } from "./brief-sentence";

const TEXT = {
  en: {
    title: "What needs fixing?",
    send: "Send this to Aiham",
    reply: "You’ll get a reply within 24 hours.",
  },
  ar: {
    title: "ما الذي يحتاج إصلاحاً؟",
    send: "أرسل هذا إلى أيهم",
    reply: "سيصلك الرد خلال 24 ساعة.",
  },
};

/** The home page's ending: the tiles say hello, and the visitor fills in a sentence. */
export function HelloStage({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const [value, setValue] = useState({ who: 0, what: 0, when: 0 });
  return (
    <section id="contact" className="stage is-hello" data-stage="hello">
      <div className="pin">
        <div className="hello-note">
          <h2 className="t-display-m">{t.title}</h2>
          <BriefSentence value={value} onChange={setValue} locale={locale} />
          <div className="buttons">
            <Link
              href={localePath(
                locale,
                `/contact?who=${value.who}&what=${value.what}&when=${value.when}#message`,
              )}
              className="btn is-paper"
            >
              {t.send}
            </Link>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              LinkedIn
            </a>
          </div>
          <p>{t.reply}</p>
        </div>
      </div>
    </section>
  );
}
