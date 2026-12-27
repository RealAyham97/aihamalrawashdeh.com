import { LogoPlate } from "@/components/logo-plate";
import { caseStudies } from "@/content/case-studies";
import type { Locale } from "@/content/experience";
import { projects } from "@/content/projects";
import { localePath } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

const shipped = projects.filter((p) => p.status === "shipped");

const TEXT = {
  en: {
    title: "What I’ve built and who for.",
    hint: "Open a row for the full story.",
    shipped: "Shipped",
    client: (name: string) => `For ${name}`,
    study: (name: string) => `Read the ${name} case study`,
    visit: (name: string) => `Visit ${name}`,
    code: "View the code",
  },
  ar: {
    title: "ماذا بنيت، ولمن.",
    hint: "افتح أي صف لقراءة القصة كاملة.",
    shipped: "أُنجز",
    client: (name: string) => `لصالح ${name}`,
    study: (name: string) => `اقرأ دراسة حالة ${name}`,
    visit: (name: string) => `زُر موقع ${name}`,
    code: "اطّلع على الكود",
  },
};

/** Each shipped project as a row that opens to its full story. The featured one starts open. */
export function WorkList({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const rows = locale === "ar" ? shipped.map((p) => ({ ...p, ...p.ar })) : shipped;
  return (
    <section id="work" className="band">
      <div className="wrap">
        <div className="split">
          <h2 className="t-display-m">{t.title}</h2>
          <p>{t.hint}</p>
        </div>
        <div className="work">
          {rows.map((p) => (
            <details key={p.slug} name="work" open={p.featured}>
              <summary className="row-hover">
                <h3 className="t-display-s">{p.title}</h3>
                <span className="sum">{p.summary}</span>
                <span className="state">{t.shipped}</span>
              </summary>
              <div className="work-more">
                <div className="space-y-5">
                  {p.client && <p className="font-semibold">{t.client(p.client)}</p>}
                  <p>{p.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.metrics && (
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                      {p.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col-reverse justify-end">
                          <dt className="text-[0.9375rem] text-text-muted">{m.label}</dt>
                          <dd className="t-tile text-[2.5rem] text-accent">
                            <bdi dir="ltr">{m.value}</bdi>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {caseStudies.some((c) => c.slug === p.slug) && (
                    <Link href={localePath(locale, `/work/${p.slug}`)} className="link me-6">
                      {t.study(p.title)}
                    </Link>
                  )}
                  {p.links?.live && (
                    <a
                      href={p.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {t.visit(p.title)}
                    </a>
                  )}
                  {p.links?.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {t.code}
                    </a>
                  )}
                </div>
                {p.logo && <LogoPlate logo={p.logo} locale={locale} className="aspect-video" />}
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.imageAlt ?? p.title}
                    width={1600}
                    height={900}
                    className="h-auto w-full self-start rounded-md"
                    sizes="(max-width: 820px) 100vw, 760px"
                  />
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
