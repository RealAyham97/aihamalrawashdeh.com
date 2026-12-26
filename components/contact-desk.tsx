"use client";
import { type Brief, briefMessage, briefReason, readBrief, resumeRequest } from "@/content/contact";
import { profile } from "@/content/profile";
import { useEffect, useState } from "react";
import { ContactForm } from "./contact-form";
import { BriefSentence } from "./scenes/brief-sentence";

/** The fill-in sentence over the greeting, then the form it writes into. */
export function ContactDesk() {
  // Null until the visitor fills in the sentence, here or on the home page.
  const [brief, setBrief] = useState<Brief | null>(null);
  const [wantsResume, setWantsResume] = useState(false);
  useEffect(() => {
    const { search } = window.location;
    setBrief(readBrief(search));
    setWantsResume(new URLSearchParams(search).has("resume"));
  }, []);

  const asked = wantsResume ? resumeRequest.draft : undefined;

  return (
    <>
      <section className="stage is-hello" data-stage="hello">
        <div className="pin">
          <div className="hello-note">
            <h1 className="t-display-m">What needs fixing?</h1>
            <BriefSentence value={brief ?? { who: 0, what: 0, when: 0 }} onChange={setBrief} />
            <p>Your answers fill in the message below. Change anything before you send it.</p>
          </div>
        </div>
      </section>
      <section id="message" className="band">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-5">
            <h2 className="t-display-m">Send it to me.</h2>
            <p>Tell me what you need and I’ll reply within 24 hours.</p>
            <p>{profile.availability}</p>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="link"
            >
              Message me on LinkedIn
            </a>
          </div>
          <ContactForm
            draft={brief ? { message: briefMessage(brief), reason: briefReason(brief) } : asked}
          />
        </div>
      </section>
    </>
  );
}
