import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import Image from "next/image";
import Link from "next/link";

const shipped = projects.filter((p) => p.status === "shipped");

/** Each shipped project as a row that opens to its full story. The featured one starts open. */
export function WorkList() {
  return (
    <section id="work" className="band">
      <div className="wrap">
        <div className="split">
          <h2 className="t-display-m">What I’ve built and who for.</h2>
          <p>Open a row for the full story.</p>
        </div>
        <div className="work">
          {shipped.map((p) => (
            <details key={p.slug} name="work" open={p.featured}>
              <summary className="row-hover">
                <h3 className="t-display-s">{p.title}</h3>
                <span className="sum">{p.summary}</span>
                <span className="state">Shipped</span>
              </summary>
              <div className="work-more">
                <div className="space-y-5">
                  {p.client && <p className="font-semibold">For {p.client}</p>}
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
                          <dd className="t-tile text-[2.5rem] text-accent">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {caseStudies.some((c) => c.slug === p.slug) && (
                    <Link href={`/work/${p.slug}`} className="link me-6">
                      Read the {p.title} case study
                    </Link>
                  )}
                  {p.links?.live && (
                    <a
                      href={p.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Visit {p.title}
                    </a>
                  )}
                  {p.links?.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      View the code
                    </a>
                  )}
                </div>
                {p.logo && (
                  <Image
                    {...p.logo}
                    alt={p.logo.alt.en}
                    sizes="240px"
                    className="h-auto w-full max-w-60! self-start"
                  />
                )}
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
