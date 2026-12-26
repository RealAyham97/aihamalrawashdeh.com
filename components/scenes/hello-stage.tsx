"use client";
import { profile } from "@/content/profile";
import Link from "next/link";
import { useState } from "react";
import { BriefSentence } from "./brief-sentence";

/** The home page's ending: the tiles say hello, and the visitor fills in a sentence. */
export function HelloStage() {
  const [value, setValue] = useState({ who: 0, what: 0, when: 0 });
  return (
    <section id="contact" className="stage is-hello is-mid" data-stage="hello">
      <div className="pin">
        <div className="hello-note">
          <h2 className="t-display-m">What needs fixing?</h2>
          <BriefSentence value={value} onChange={setValue} />
          <div className="buttons">
            <Link
              href={`/contact?who=${value.who}&what=${value.what}&when=${value.when}#message`}
              className="btn is-paper"
            >
              Send this to Aiham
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
          <p>You’ll get a reply within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}
