import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { LanguageLink } from "@/components/language-link";
import { PageHead } from "@/components/page-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Freelance Web, BI & Marketing FAQ",
  description:
    "Common questions about working with Aiham AlRawashdeh on freelance web development, Power BI dashboards, data analysis, and digital marketing.",
  path: "/faq",
  translated: true,
});

const faqs = [
  {
    q: "What services do you offer?",
    a: "I work across two main areas: IT Services (web development, data analysis, business analysis, and business intelligence) and Digital Marketing (paid acquisition, SEO, and analytics). Both are data-driven and built around measurable outcomes.",
  },
  {
    q: "Do you build Power BI dashboards as a freelancer?",
    a: "Yes, it's one of my most requested services. I build interactive Power BI dashboards that pull your data from Excel, databases, and Google Analytics into one place, with training for your team and ongoing support if you want it.",
  },
  {
    q: "Can you build my website and also market it?",
    a: "Yes, and that's the point of hiring one person for both: I build sites SEO-ready from day one, then run the ads, SEO, and analytics after launch, so the build and the marketing work as one connected system instead of two disconnected vendors.",
  },
  {
    q: "Do you work in Arabic as well as English?",
    a: "Yes, natively in both. That covers Arabic keyword research, ad copy, content, and landing pages, which matters across MENA where most searches happen in Arabic.",
  },
  {
    q: "Who do you typically work with?",
    a: "Early-stage founders who need growth strategy, and mid-sized businesses that want to surface operational insights from their data. I've worked across automotive, aviation, consulting, and media.",
  },
  {
    q: "Where are you based? Do you work remotely?",
    a: "I'm based in Amman, Jordan, and work with clients remotely and in-person across the region.",
  },
  {
    q: "How do I start working with you?",
    a: "The easiest way is through the Contact page. Drop me a message with a brief description of what you're trying to solve and I'll get back to you within 24 hours.",
  },
  {
    q: "Are you available for freelance or consulting engagements?",
    a: "Yes. I'm open to freelance projects, consulting engagements, and full-time roles. Short-term or long-term, it depends on the scope and fit.",
  },
  {
    q: "What does a typical project look like?",
    a: "It usually starts with a discovery session to understand the problem, followed by a scoped proposal. From there, it depends on the work. A small dashboard takes about a week, larger dashboards and automations typically run 2–6 weeks, and marketing campaigns are ongoing.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <SiteNav />
      <main>
        <PageHead title="FAQ">
          <LanguageLink href="/ar/faq" to="ar" />
        </PageHead>
        <section className="band">
          <div className="wrap">
            <FaqList items={faqs} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
