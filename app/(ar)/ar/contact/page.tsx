import { ContactDesk } from "@/components/contact-desk";
import { Mosaic } from "@/components/mosaic/mosaic";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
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
      <Mosaic />
      <SiteNav locale="ar" />
      <main>
        <ContactDesk locale="ar" />
      </main>
      <SiteFooter locale="ar" />
    </>
  );
}
