import ArabicHome from "@/app/(ar)/ar/page";
import Home from "@/app/(en)/page";
import { GET } from "@/app/llms.txt/route";
import sitemap from "@/app/sitemap";
import { projects } from "@/content/projects";
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

// The nav reads the current path, which only exists inside Next's router.
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

beforeAll(() => {
  // jsdom has none of these, and the scenes ask for all of them.
  class Observer {
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }));
  HTMLCanvasElement.prototype.getContext = () => null;
});
// The 3D engine needs a graphics card.
vi.mock("@/components/mosaic/engine", () => ({ startMosaic: () => () => {} }));

describe("home page", () => {
  it("has one heading with the headline, the name once, the role and the place", () => {
    render(<Home />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe(
      "I spot what's broken, then I build what fixes it. Aiham AlRawashdeh, Full-Stack Developer & Digital Marketer in Amman, Jordan",
    );
    expect(h1.querySelector(".sr-only, [aria-hidden]")).toBeNull();
  });

  it("lists only shipped projects, with the featured one open", () => {
    render(<Home />);
    for (const p of projects) {
      const row = screen.queryByRole("heading", { level: 3, name: p.title })?.closest("details");
      expect(row?.open).toBe(p.status === "shipped" ? Boolean(p.featured) : undefined);
    }
  });
});

describe("Arabic home page", () => {
  const sections = (page: React.ReactElement) => {
    const { container, unmount } = render(page);
    const ids = [...container.querySelectorAll("main > section")].map((s) => s.id);
    unmount();
    return ids;
  };
  it("has the same sections as the English one, in the same order", () => {
    expect(sections(<ArabicHome />)).toEqual(sections(<Home />));
  });

  it("says every shipped project in Arabic", () => {
    for (const p of projects) if (p.status === "shipped") expect(p.ar, p.slug).toBeDefined();
  });
});

describe("llms.txt", () => {
  it("is plain text that summarises the site and links only real pages", async () => {
    const res = GET();
    expect(res.headers.get("content-type")).toContain("text/plain");
    const body = await res.text();
    expect(body).toMatch(/^# Aiham AlRawashdeh\n\n> /);
    const pages = new Set(sitemap().map((e) => e.url));
    const links = [...body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBe(pages.size);
    for (const link of links) expect(pages).toContain(link);
  });
});
