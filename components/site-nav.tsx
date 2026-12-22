"use client";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "/it", label: "IT" },
  { href: "/marketing", label: "Marketing" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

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

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // On a wide screen the links fold into the Menu button once the page scrolls.
  const [folded, setFolded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const fold = () => setFolded(innerWidth > 820 && scrollY > 80); // a phone always has the button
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
      <Link href="/" className="nav-mark">
        {profile.name}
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
          {open ? "Close" : "Menu"}
        </button>
        {/* A new element for each form, so the row can't animate into the menu. */}
        <nav
          key={folded ? "menu" : "row"}
          id="site-menu"
          aria-label="Main"
          className={cn("nav-links", open && "is-open")}
        >
          <div className="nav-tiles" aria-hidden="true">
            {TILES.map((style, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed grid, position is identity
              <i key={i} style={style} />
            ))}
          </div>
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
              className={l.href === "/contact" ? "is-go" : undefined}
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
