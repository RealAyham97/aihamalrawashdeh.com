"use client";
import { clamp, mix, smooth } from "@/components/mosaic/tiles";
import type { Locale } from "@/content/experience";
import { type ReactNode, useEffect, useRef } from "react";

type Point = [number, number];

const TEXT = {
  en: {
    intro:
      "At Gargash I automated a four-stage approval for employee car rentals. This is what that does to a request. Step names here are examples.",
    steps: ["Request", "Manager", "Finance", "HR", "Fleet desk", "Keys"],
    ends: ["By hand", "Automated"],
    slider: "From by hand to automated",
  },
  ar: {
    intro:
      "في مجموعة قرقاش أتمتُّ موافقة من أربع مراحل لاستئجار سيارات الموظفين. هذا ما تفعله الأتمتة بالطلب. أسماء الخطوات هنا أمثلة.",
    steps: ["الطلب", "المدير", "المالية", "الموارد البشرية", "قسم الأسطول", "المفاتيح"],
    ends: ["يدوي", "مؤتمت"],
    slider: "من العمل اليدوي إلى المؤتمت",
  },
};
/** Where each step sits when the work is done by hand, as a share of the box. */
const MESS: Point[] = [
  [0.05, 0.3],
  [0.44, 0.06],
  [0.2, 0.84],
  [0.74, 0.34],
  [0.56, 0.92],
  [0.93, 0.66],
];
const TILT = [-7, 5, 9, -5, 6, -8];
/** The way a request really travels by hand: back and forth between steps. */
const ROUTE = [0, 2, 1, 3, 2, 4, 1, 4, 3, 5];
const TOKENS = 9;

/** A smooth line through every point (Catmull-Rom), u from 0 to 1. */
function spline(points: Point[], u: number): Point {
  const s = u * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(s));
  const t = s - i;
  const at = (k: number) => points[clamp(k, 0, points.length - 1)];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const axis = (q: 0 | 1) =>
    0.5 *
    (2 * b[q] +
      (c[q] - a[q]) * t +
      (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t +
      (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3);
  return [axis(0), axis(1)];
}

/** A request's path, from tangled to straight. `children` is the heading. */
export function AutomationScene({
  children,
  more,
  locale = "en",
}: { children: ReactNode; more?: ReactNode; locale?: Locale }) {
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);

  // Drawn by hand on every frame, so none of this goes through React state.
  useEffect(() => {
    const box = boxRef.current;
    const slider = sliderRef.current;
    if (!box || !slider) return;
    const paths = box.querySelectorAll("path");
    const tokens = [...box.querySelectorAll("rect")];
    const nodes = [...box.querySelectorAll<HTMLElement>("[data-step]")];
    const rtl = getComputedStyle(box).direction === "rtl";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let [value, goal, travel, last, raf, W, H] = [0, 0, 0, 0, 0, 0, 0];
    let touched = false;
    let tidy: ReturnType<typeof setTimeout> | undefined;

    const draw = () => {
      const e = smooth(value);
      const tall = W < 640;
      const at = MESS.map(([mx, my], i): Point => {
        const line: Point = tall ? [0.5, 0.05 + i * 0.18] : [0.06 + i * 0.176, 0.5];
        const x = mix(tall ? my : mx, line[0], e);
        const across = tall ? clamp(x, 0.16, 0.84) : x;
        return [rtl ? 1 - across : across, mix(tall ? mx : my, line[1], e)];
      });
      const knots = ROUTE.map((step, k): Point => {
        const s = (k / (ROUTE.length - 1)) * 5;
        const i = Math.min(4, Math.floor(s));
        const straight = (q: 0 | 1) => mix(at[i][q], at[i + 1][q], s - i);
        return [mix(at[step][0], straight(0), e), mix(at[step][1], straight(1), e)];
      });
      const point = (u: number): Point => {
        const [x, y] = spline(knots, u);
        return [x * W, y * H];
      };
      const line = Array.from({ length: 201 }, (_, i) => {
        const [x, y] = point(i / 200);
        return `${x.toFixed(1)} ${y.toFixed(1)}`;
      });
      for (const p of paths) p.setAttribute("d", `M${line.join("L")}`);
      nodes.forEach((n, i) => {
        n.style.transform = `translate(-50%, -50%) translate(${at[i][0] * W}px, ${at[i][1] * H}px) rotate(${(1 - e) * TILT[i]}deg)`;
      });
      tokens.forEach((r, i) => {
        const [x, y] = point((travel + i / TOKENS) % 1);
        const turn = (1 - e) * (travel * 2400 + i * 50);
        r.setAttribute("transform", `translate(${x} ${y}) rotate(${turn})`);
      });
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      value += (goal - value) * (1 - Math.exp(-dt * 5));
      travel += dt * mix(0.018, 0.19, smooth(value));
      if (!touched) slider.value = String(value * 100);
      draw();
    };
    const onInput = () => {
      touched = true;
      goal = Number(slider.value) / 100;
      if (calm) {
        value = goal;
        draw();
      }
    };
    slider.addEventListener("input", onInput);

    const resize = new ResizeObserver(() => {
      W = box.clientWidth;
      H = box.clientHeight;
      draw();
    });
    resize.observe(box);
    const seen = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        clearTimeout(tidy);
        if (!entry.isIntersecting || calm) return;
        last = performance.now();
        raf = requestAnimationFrame(loop);
        // Straightens itself if nobody takes the slider.
        tidy = setTimeout(() => {
          if (!touched) goal = 1;
        }, 2600);
      },
      { rootMargin: "-5%" },
    );
    seen.observe(box);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tidy);
      slider.removeEventListener("input", onInput);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <section id="automation" className="band is-teal">
      <div className="wrap">
        <div className="split">
          {children}
          <div>
            <p>{t.intro}</p>
            {more}
          </div>
        </div>
        <div ref={boxRef} className="flow">
          <svg aria-hidden="true">
            <path className="flow-back" />
            <path className="flow-line" />
            <g>
              {Array.from({ length: TOKENS }, (_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: identical tokens
                <rect key={i} width="18" height="18" rx="3" x="-9" y="-9" />
              ))}
            </g>
          </svg>
          {t.steps.map((s) => (
            <div key={s} data-step>
              {s}
            </div>
          ))}
        </div>
        <div className="flow-slider">
          <span>{t.ends[0]}</span>
          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="100"
            defaultValue="0"
            aria-label={t.slider}
          />
          <span>{t.ends[1]}</span>
        </div>
      </div>
    </section>
  );
}
