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

const COLS = 6;
const ROWS = 12;
const BRIGHT = ["--saffron", "--teal", "--red", "--stone", "--paper", "--teal", "--rose"];
/** The phone menu's tiles: bright around the edge, garnet behind the links. */
const TILES = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const edge = x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1;
  const ground = (x + y) % 2 ? "--garnet" : "--garnet-deep";
  return {
    "--c": `var(${edge ? BRIGHT[(x * 3 + y * 2) % BRIGHT.length] : ground})`,
    // Steps away from the Menu button in the top right corner.
    "--d": COLS - 1 - x + y,
  } as CSSProperties;
});

// A post under /blog still belongs to Blog.
const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Escape and a tap outside close the phone menu. While it covers the page,
  // nothing underneath can be reached.
  useEffect(() => {
    if (!open) return;
    const stop = new AbortController();
    const on = { signal: stop.signal };
    addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false), on);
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
    <header ref={ref} className="nav">
      <Link href="/" className="nav-mark">
        {profile.name}
      </Link>
      <div className="nav-side">
        <nav id="site-menu" aria-label="Main" className={cn("nav-links", open && "is-open")}>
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
        <button
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
