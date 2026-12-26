import { ContactDesk } from "@/components/contact-desk";
import { Mosaic } from "@/components/mosaic/mosaic";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact: Freelance Work in Jordan",
  description:
    "Get in touch with Aiham AlRawashdeh about web development, dashboards, and digital marketing projects, in Amman and remotely.",
  path: "/contact",
  translated: true,
});

export default function ContactPage() {
  return (
    <>
      <Mosaic />
      <SiteNav />
      <main>
        <ContactDesk />
      </main>
      <SiteFooter />
    </>
  );
}
