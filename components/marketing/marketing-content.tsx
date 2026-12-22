import Link from "next/link";

const SERVICES = [
  {
    title: "Paid ads",
    text: "Campaign strategy, creative, targeting, and optimization on Google Ads, Facebook, Instagram, and Snapchat.",
  },
  {
    title: "Social media management",
    text: "Content and community for LinkedIn, Snapchat, Instagram, and Facebook.",
  },
  { title: "SEO", text: "Technical and content work that wins the searches that matter." },
  {
    title: "Analytics",
    text: "Dashboards and reporting that tie spend and posts to real results.",
  },
];

const BACKGROUND = [
  {
    title: "Saudi-market campaigns and content strategy",
    where: "Madeed, June to December 2026",
  },
  {
    title: "Mastering Social Media Marketing & SEO with AI Integration",
    where: "SAE Institute, April to June 2026",
  },
];

export function MarketingContent() {
  return (
    <>
      <section id="services" className="band">
        <div className="wrap">
          <div className="split">
            <h2 className="t-display-m">What I help with.</h2>
            <p>
              I help brands get in front of the right people and turn attention into measurable
              results. That means building and running paid ad campaigns, managing social media
              accounts, sharpening SEO so the right searches find you, and wiring everything to
              analytics so every campaign and every post can be traced to an outcome.
            </p>
          </div>
          <dl className="border-b-2 border-text">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="grid items-center gap-x-8 gap-y-1 border-t-2 border-text py-6 lg:grid-cols-[1.1fr_1.6fr]"
              >
                <dt className="t-display-s">{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
          <div className="buttons mt-10">
            <Link href="/contact" className="btn">
              Start a project
            </Link>
            <Link href="/services/digital-marketing" className="link">
              See the full digital marketing service
            </Link>
          </div>
        </div>
      </section>

      <section className="band is-card">
        <div className="wrap">
          <h2 className="t-display-m mb-10">Where it comes from.</h2>
          <ul className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {BACKGROUND.map((b) => (
              <li key={b.title}>
                <h3 className="t-display-s">{b.title}</h3>
                <p className="mt-2 text-text-muted">{b.where}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
