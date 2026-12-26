import { about } from "@/content/about";
import { caseStudies } from "@/content/case-studies";
import { postsIn } from "@/content/posts";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { SITE_URL } from "@/lib/seo";

// A plain-text guide to the site for AI assistants (https://llmstxt.org).
// Built from the same content as the pages, so it can't drift from them.
export const dynamic = "force-static";

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;

export function GET() {
  const body = [
    `# ${profile.name}`,
    `> ${profile.role} in ${profile.location}. ${profile.availability}`,
    ...about.paragraphs,
    "## Services",
    services.map((s) => link(s.label.en, `/services/${s.slug}`, s.en.metaDescription)).join("\n"),
    "## Case studies",
    caseStudies.map((c) => link(c.en.title, `/work/${c.slug}`, c.en.description)).join("\n"),
    "## Pages",
    [
      link("Home", "", "Who I am, my experience, and how to work with me"),
      link("IT services", "/it", "Websites, Power BI dashboards, automation, and selected work"),
      link("Digital marketing", "/marketing", "Arabic and English campaigns, SEO, and analytics"),
      link("FAQ", "/faq", "How projects work, availability, and languages"),
      link("Contact", "/contact", "Send a message about a freelance project or a full-time role"),
    ].join("\n"),
    "## Blog",
    [
      link("Blog", "/blog"),
      ...postsIn("en").map(({ post, text }) =>
        link(text.title, `/blog/${post.slug}`, text.description),
      ),
    ].join("\n"),
    "## In Arabic",
    [
      link("الرئيسية", "/ar"),
      ...services.map((s) => link(s.label.ar, `/ar/services/${s.slug}`)),
      ...caseStudies.map((c) => link(c.ar.title, `/ar/work/${c.slug}`)),
      link("المدونة", "/ar/blog"),
      ...postsIn("ar").map(({ post, text }) => link(text.title, `/ar/blog/${post.slug}`)),
      link("الأسئلة الشائعة", "/ar/faq"),
      link("تواصل معي", "/ar/contact"),
    ].join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
