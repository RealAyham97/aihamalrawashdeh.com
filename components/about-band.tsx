import { about } from "@/content/about";
import { resumeRequest } from "@/content/contact";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { siteName } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

const TEXT = {
  en: {
    title: "Who I am.",
    paragraphs: about.paragraphs,
    availability: profile.availability,
    cta: { href: resumeRequest.href, label: "Request my résumé" },
  },
  ar: {
    title: "من أنا.",
    paragraphs: about.ar,
    availability: profile.ar.availability,
    cta: { href: "/ar/contact", label: "أخبرني عن مشروعك" },
  },
};

export function AboutBand({ locale = "en" }: { locale?: Locale }) {
  const { title, paragraphs, availability, cta } = TEXT[locale];
  const [lead, ...story] = paragraphs;
  return (
    <section id="about" className="band is-teal p-0!">
      {/* The photo ends at its right edge, so it stays on the right in Arabic too. */}
      <div dir="ltr" className="grid items-end lg:grid-cols-[1.15fr_1fr]">
        <div
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="space-y-5 self-center px-(--gut) pt-18 pb-10 lg:py-24 lg:pr-[5vw] lg:pl-[max(var(--gut),calc((100vw-1400px)/2))]"
        >
          <h2 className="t-display-m">{title}</h2>
          <p className="text-[1.375rem] leading-snug">{lead}</p>
          {story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-semibold">{availability}</p>
          <Link href={cta.href} className="btn is-paper">
            {cta.label}
          </Link>
        </div>
        <Image
          src="/aiham-cutout.webp"
          alt={siteName(locale)}
          width={1254}
          height={1254}
          sizes="(max-width: 1023px) 100vw, 700px"
          className="ml-auto h-auto w-full max-w-md! lg:max-w-175!"
        />
      </div>
    </section>
  );
}
