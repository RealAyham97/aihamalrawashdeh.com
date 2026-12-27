"use client";
import { clamp, drawEye } from "@/components/mosaic/tiles";
import type { Locale } from "@/content/experience";
import { profile } from "@/content/profile";
import { useInViewOnce } from "@/hooks/use-in-view-once";
import { cn } from "@/lib/cn";
import { type ReactNode, useEffect, useRef } from "react";

/** Keeps the flat eye looking at the pointer or finger, and blinking. Returns how to stop it. */
function watch(canvas: HTMLCanvasElement) {
  drawEye(canvas);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const stop = new AbortController();
  const on = { signal: stop.signal, passive: true };
  const at = { x: 0, y: 0 };
  const eye = { x: 0, y: 0 };
  let shut = 0;
  let drawn = "";
  let blinkAt = performance.now() + 2500;
  let raf = requestAnimationFrame(function loop(now) {
    raf = requestAnimationFrame(loop);
    const r = canvas.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = 15.4 / r.width;
    const x = clamp((at.x - r.left - r.width / 2) * k * 0.3, -1.7, 1.7);
    const y = clamp((r.top + r.height / 2 - at.y) * k * 0.16, -0.55, 0.5);
    eye.x += (x - eye.x) * 0.12;
    eye.y += (y - eye.y) * 0.12;
    if (now > blinkAt + 450) blinkAt = now + 3000 + Math.random() * 3000;
    shut = now > blinkAt ? Math.sin(((now - blinkAt) / 450) * Math.PI) : 0;
    // 2,471 tiles, so only when the picture would change.
    const next = [eye.x, eye.y, shut].map((n) => n.toFixed(2)).join();
    if (next !== drawn) drawEye(canvas, eye.x, eye.y, shut);
    drawn = next;
  });
  const look = (p: { clientX: number; clientY: number }) => {
    at.x = p.clientX;
    at.y = p.clientY;
  };
  const r = canvas.getBoundingClientRect();
  look({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
  addEventListener("pointermove", look, on);
  addEventListener("pointerdown", look, on);
  addEventListener("touchmove", (e) => look(e.touches[0]), on);
  canvas.addEventListener(
    "click",
    () => {
      blinkAt = performance.now();
    },
    on,
  );
  return () => {
    stop.abort();
    cancelAnimationFrame(raf);
  };
}

/** A laptop that opens on this site. Its eye follows the pointer or finger. */
export function LaptopScene({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const { pitch } = locale === "ar" ? profile.ar : profile;
  const { ref, inView } = useInViewOnce<HTMLDivElement>("0px 0px -30% 0px");
  const eye = useRef<HTMLCanvasElement>(null);
  useEffect(() => (inView && eye.current ? watch(eye.current) : undefined), [inView]);

  return (
    <section id="marketing" className="lap-section">
      <div className="lap-copy">{children}</div>
      <div
        ref={ref}
        className={cn("laptop", inView && "is-open")}
        role="img"
        aria-label={`${locale === "ar" ? "حاسوب محمول يُفتح على هذا الموقع" : "A laptop opens on this site"}: ${pitch}`}
      >
        <div className="lid">
          <div className="screen">
            <canvas ref={eye} width="900" height="420" />
            <b>{pitch}</b>
          </div>
        </div>
        <div className="deck">
          <div className="keys">
            {Array.from({ length: 56 }, (_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: identical keys
              <i key={i} />
            ))}
          </div>
          <div className="pad" />
        </div>
      </div>
    </section>
  );
}
