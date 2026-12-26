import { PageHead } from "@/components/page-head";
import { SiteDocument, rootMetadata } from "@/components/site-document";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Page not found · الصفحة غير موجودة",
  description: "There is no page at this address.",
  robots: { index: false },
};

/** Every unknown address, in both languages, because one static page serves them all. */
export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en">
      <SiteNav />
      <main>
        <PageHead title="You found what's broken." />
        <section className="band">
          <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
            <div className="space-y-5">
              <h2 className="t-display-m">This page doesn't exist.</h2>
              <p>The link may be old, or the address may have a typo.</p>
              <div className="buttons">
                <Link href="/" className="btn">
                  Go to the home page
                </Link>
                <Link href="/contact" className="link">
                  Tell me about it
                </Link>
              </div>
            </div>
            <div lang="ar" dir="rtl" className="space-y-5">
              <h2 className="t-display-m">هذه الصفحة غير موجودة.</h2>
              <p>قد يكون الرابط قديماً، أو في العنوان خطأ مطبعي.</p>
              <div className="buttons">
                <Link href="/ar" className="btn">
                  اذهب إلى الصفحة الرئيسية
                </Link>
                <Link href="/ar/contact" className="link">
                  أخبرني عنه
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </SiteDocument>
  );
}
