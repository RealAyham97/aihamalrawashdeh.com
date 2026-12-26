import { metadata as arBlog } from "@/app/(ar)/ar/blog/page";
import { metadata as arContact } from "@/app/(ar)/ar/contact/page";
import { metadata as arFaq } from "@/app/(ar)/ar/faq/page";
import { metadata as arHome } from "@/app/(ar)/ar/page";
import { metadata as blog } from "@/app/(en)/blog/page";
import { metadata as contact } from "@/app/(en)/contact/page";
import { metadata as faq } from "@/app/(en)/faq/page";
import { metadata as it_ } from "@/app/(en)/it/page";
import { metadata as root } from "@/app/(en)/layout";
import { metadata as marketing } from "@/app/(en)/marketing/page";
import { metadata as home } from "@/app/(en)/page";
import sitemap from "@/app/sitemap";
import { postMeta } from "@/components/blog-post";
import { caseStudyMeta } from "@/components/case-study";
import { MarkdownBody } from "@/components/markdown-body";
import { caseStudies } from "@/content/case-studies";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { pageMeta, siteName } from "@/lib/seo";
import { render, screen } from "@testing-library/react";
import type { Metadata } from "next";
import { describe, expect, it, vi } from "vitest";

// Next only provides this module during its own build.
vi.mock("next/font/google", () => {
  const font = () => ({ variable: "" });
  return {
    Handjet: font,
    IBM_Plex_Mono: font,
    IBM_Plex_Sans: font,
    IBM_Plex_Sans_Arabic: font,
    Kufam: font,
  };
});

const LOCALES = ["en", "ar"] as const;
const all: Metadata[] = [
  ...[it_, marketing, blog, contact, faq, arHome, arBlog, arContact, arFaq],
  ...LOCALES.flatMap((l) => [
    ...services.map((s) =>
      pageMeta({
        title: s[l].metaTitle,
        description: s[l].metaDescription,
        path: `/services/${s.slug}`,
        locale: l,
        translated: true,
      }),
    ),
    ...caseStudies.map((c) => caseStudyMeta(c.slug, l)),
    ...posts.filter((p) => p[l]).map((p) => postMeta(p.slug, l)),
  ]),
];
const pages = all.map((m) => [String(m.alternates?.canonical), m] as const);
const sitemapPaths = sitemap().map((entry) => new URL(entry.url).pathname);

describe("search result text", () => {
  // Google cuts longer ones off. The root layouts add the name to every title.
  it.each(pages)("%s fits", (path, m) => {
    const name = siteName(path.startsWith("/ar") ? "ar" : "en");
    expect(`${m.title} · ${name}`.length).toBeLessThanOrEqual(60);
    expect(String(m.description).length).toBeLessThanOrEqual(160);
  });

  it("is different on every page", () => {
    expect(new Set(all.map((m) => m.title)).size).toBe(all.length);
    expect(new Set(all.map((m) => m.description)).size).toBe(all.length);
  });
});

describe("languages", () => {
  // Google ignores a translation link that the other page doesn't return.
  it("links every translated page to a page that links back", () => {
    const links = new Map(
      [["/", home] as const, ...pages].map(([path, m]) => [path, m.alternates?.languages]),
    );
    for (const [path, languages] of links) {
      if (!languages) continue;
      expect(Object.values(languages)).toContain(path);
      for (const other of Object.values(languages))
        expect(links.get(`${other}`)).toEqual(languages);
    }
  });

  it("puts every page in the sitemap once, and nothing else", () => {
    expect([...sitemapPaths].sort()).toEqual(["/", ...pages.map(([path]) => path)].sort());
  });
});

it("the home page's search result text fits", () => {
  expect((root.title as { default: string }).default.length).toBeLessThanOrEqual(60);
  expect(String(root.description).length).toBeLessThanOrEqual(160);
});

describe("blog links", () => {
  it("opens the site's own pages in the same tab and other sites in a new one", () => {
    render(<MarkdownBody content="[ours](/contact) and [theirs](https://example.com)" />);
    expect(screen.getByRole("link", { name: "ours" })).not.toHaveAttribute("target");
    expect(screen.getByRole("link", { name: "theirs" })).toHaveAttribute("target", "_blank");
  });

  it("only points at pages that exist, in the reader's language", () => {
    for (const l of LOCALES) {
      for (const { service, [l]: text } of [...posts, ...caseStudies]) {
        expect(getService(service)).toBeDefined();
        for (const [, path] of text?.body.matchAll(/\]\((\/[^)]*)\)/g) ?? []) {
          expect(sitemapPaths).toContain(path);
          expect(path.startsWith("/ar/")).toBe(l === "ar");
        }
      }
    }
  });

  it("has a project behind every case study", () => {
    for (const c of caseStudies) expect(projects.map((p) => p.slug)).toContain(c.slug);
  });
});

describe("share previews", () => {
  // A page's own openGraph replaces the root one, so the image must come along.
  it.each([
    ["it", it_],
    ["marketing", marketing],
    ["contact", contact],
    ["faq", faq],
  ])("%s has a share image for Open Graph and X", (_, meta) => {
    const og = meta.openGraph as { images?: unknown };
    const tw = meta.twitter as { images?: unknown };
    expect(og.images).toBeTruthy();
    expect(tw.images).toBeTruthy();
  });
});
