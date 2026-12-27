"use client";
import type { Locale } from "@/content/experience";
import { cn } from "@/lib/cn";
import { localePath, siteName } from "@/lib/seo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const LINKS: Record<Locale, { href: string; label: string; lang?: Locale }[]> = {
  en: [
    { href: "/it", label: "IT" },
    { href: "/marketing", label: "Marketing" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/ar", label: "العربية", lang: "ar" },
    { href: "/contact", label: "Contact" },
  ],
  ar: [
    { href: "/ar/services/web-development", label: "المواقع" },
    { href: "/ar/services/dashboards", label: "لوحات البيانات" },
    { href: "/ar/services/digital-marketing", label: "التسويق" },
    { href: "/ar/blog", label: "المدونة" },
    { href: "/ar/faq", label: "الأسئلة الشائعة" },
    { href: "/", label: "English", lang: "en" },
    { href: "/ar/contact", label: "تواصل معي" },
  ],
};
const TEXT = {
  en: { menu: "Menu", close: "Close", main: "Main" },
  ar: { menu: "القائمة", close: "إغلاق", main: "القائمة الرئيسية" },
};

const BRIGHT = ["--saffron", "--teal", "--red", "--stone", "--paper", "--teal", "--rose"];
/** One menu tile: bright around the edge, garnet behind the links. */
function tile(i: number, cols: number, rows: number) {
  const x = i % cols;
  const y = Math.floor(i / cols);
  const edge = x === 0 || y === 0 || x === cols - 1 || y === rows - 1;
  const ground = (x + y) % 2 ? "--garnet" : "--garnet-deep";
  return {
    color: `var(${edge ? BRIGHT[(x * 3 + y * 2) % BRIGHT.length] : ground})`,
    // Steps away from the Menu button in the top right corner.
    delay: cols - 1 - x + y,
  };
}
/** The same tiles laid out 6 by 12 on a phone and 12 by 6 on a wide screen. */
const TILES = Array.from({ length: 72 }, (_, i) => {
  const tall = tile(i, 6, 12);
  const wide = tile(i, 12, 6);
  return {
    "--c": tall.color,
    "--d": tall.delay,
    "--wide-c": wide.color,
    "--wide-d": wide.delay,
  } as CSSProperties;
});

// A post under /blog still belongs to Blog.
const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function SiteNav({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // On a wide screen the links fold into the Menu button once the page scrolls.
  const [folded, setFolded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // A phone, upright or on its side, always has the button.
    const fold = () => setFolded(innerWidth > 820 && innerHeight > 500 && scrollY > 80);
    fold();
    addEventListener("scroll", fold, { passive: true });
    return () => removeEventListener("scroll", fold);
  }, []);

  // Escape and a tap outside close the menu. While it covers the page,
  // nothing underneath can be reached.
  useEffect(() => {
    if (!open) return;
    const stop = new AbortController();
    const on = { signal: stop.signal };
    addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape") return;
        setOpen(false);
        button.current?.focus(); // the link in focus is about to hide
      },
      on,
    );
    addEventListener(
      "pointerdown",
      (e) => !ref.current?.contains(e.target as Node) && setOpen(false),
      on,
    );
    const under = document.querySelectorAll("main, footer");
    for (const el of under) el.setAttribute("inert", "");
    return () => {
      stop.abort();
      for (const el of under) el.removeAttribute("inert");
    };
  }, [open]);

  return (
    <header ref={ref} className={cn("nav", folded && "is-folded")}>
      <Link href={localePath(locale, "/")} className="nav-mark">
        {siteName(locale)}
      </Link>
      <div className="nav-side">
        <button
          ref={button}
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? t.close : t.menu}
        </button>
        {/* A new element for each form, so the row can't animate into the menu. */}
        <nav
          key={folded ? "menu" : "row"}
          id="site-menu"
          aria-label={t.main}
          className={cn("nav-links", open && "is-open")}
        >
          <div className="nav-tiles" aria-hidden="true">
            {TILES.map((style, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed grid, position is identity
              <i key={i} style={style} />
            ))}
          </div>
          {LINKS[locale].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              lang={l.lang}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
              className={l.href.endsWith("/contact") ? "is-go" : undefined}
              style={{ "--n": i } as CSSProperties}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
