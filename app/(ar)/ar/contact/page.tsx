import { ContactForm } from "@/components/contact-form";
import { LanguageLink } from "@/components/language-link";
import { PageHead } from "@/components/page-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { profile } from "@/content/profile";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "تواصل معي: مطور ومسوّق في الأردن",
  description:
    "تواصل مع أيهم الرواشدة لبناء موقع أو لوحة معلومات Power BI أو أتمتة أو حملة تسويق رقمي، في عمّان وعن بُعد في الخليج والمنطقة العربية.",
  path: "/contact",
  locale: "ar",
  translated: true,
});

export default function ArabicContactPage() {
  return (
    <>
      <SiteNav locale="ar" />
      <main>
        <PageHead title="ما الذي يحتاج إصلاحاً؟">
          <LanguageLink href="/contact" to="en" />
        </PageHead>
        <section id="message" className="band">
          <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
            <div className="space-y-5">
              <h2 className="t-display-m">أرسل لي رسالة.</h2>
              <p>أخبرني بما تحتاجه وسأرد عليك خلال 24 ساعة.</p>
              <p>{profile.ar.availability}</p>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="link"
              >
                راسلني على لينكدإن
              </a>
            </div>
            <ContactForm locale="ar" />
          </div>
        </section>
      </main>
      <SiteFooter locale="ar" />
    </>
  );
}
