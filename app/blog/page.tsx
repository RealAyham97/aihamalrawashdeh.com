import { JsonLd } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { SITE_URL, pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Writing on development, data, and digital marketing, with a focus on the MENA region.",
  path: "/blog",
});

// The index itself had no structured data — only the individual posts did.
// Listing the posts here lets the index be understood as a collection rather
// than an unlabelled page of links.
const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${profile.name} — Blog`,
  description:
    "Writing on development, data, and digital marketing, with a focus on the MENA region.",
  url: `${SITE_URL}/blog`,
  inLanguage: "en",
  author: { "@type": "Person", name: profile.name, url: SITE_URL },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: profile.name, url: SITE_URL },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
  ],
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <SiteNav />
      <main>
        <PageHead title="Blog" />
        <section className="band">
          <ul className="wrap space-y-16">
            {sorted.map((post) => (
              <li key={post.slug}>
                <article className="split mb-0!">
                  <h2 className="t-display-m">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:underline hover:decoration-saffron hover:underline-offset-8"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <div className="space-y-4">
                    <time dateTime={post.date} className="text-text-muted">
                      {formatDate(post.date)}
                    </time>
                    <p>{post.description}</p>
                    <ul className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
