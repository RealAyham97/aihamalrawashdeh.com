"use client";
import { type Brief, briefMessage, briefReason, readBrief, resumeRequest } from "@/content/contact";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { useEffect, useState } from "react";
import { ContactForm } from "./contact-form";
import { BriefSentence } from "./scenes/brief-sentence";

const TEXT = {
  en: {
    title: "What needs fixing?",
    how: "Your answers fill in the message below. Change anything before you send it.",
    send: "Send it to me.",
    reply: "Tell me what you need and I’ll reply within 24 hours.",
    availability: profile.availability,
    linkedin: "Message me on LinkedIn",
  },
  ar: {
    title: "ما الذي يحتاج إصلاحاً؟",
    how: "تملأ إجاباتك الرسالة في الأسفل. غيّر ما تشاء قبل إرسالها.",
    send: "أرسل لي رسالة.",
    reply: "أخبرني بما تحتاجه وسأرد عليك خلال 24 ساعة.",
    availability: profile.ar.availability,
    linkedin: "راسلني على لينكدإن",
  },
};

/** The fill-in sentence over the greeting, then the form it writes into. */
export function ContactDesk({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  // Null until the visitor fills in the sentence, here or on the home page.
  const [brief, setBrief] = useState<Brief | null>(null);
  const [wantsResume, setWantsResume] = useState(false);
  useEffect(() => {
    const { search } = window.location;
    setBrief(readBrief(search));
    setWantsResume(new URLSearchParams(search).has("resume"));
  }, []);

  const asked = wantsResume
    ? { message: resumeRequest.message[locale], reason: "resume" as const }
    : undefined;

  return (
    <>
      <section className="stage is-hello" data-stage="hello">
        <div className="pin">
          <div className="hello-note">
            <h1 className="t-display-m">{t.title}</h1>
            <BriefSentence
              value={brief ?? { who: 0, what: 0, when: 0 }}
              onChange={setBrief}
              locale={locale}
            />
            <p>{t.how}</p>
          </div>
        </div>
      </section>
      <section id="message" className="band">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-5">
            <h2 className="t-display-m">{t.send}</h2>
            <p>{t.reply}</p>
            <p>{t.availability}</p>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="link"
            >
              {t.linkedin}
            </a>
          </div>
          <ContactForm
            locale={locale}
            draft={
              brief ? { message: briefMessage(brief, locale), reason: briefReason(brief) } : asked
            }
          />
        </div>
      </section>
    </>
  );
}
