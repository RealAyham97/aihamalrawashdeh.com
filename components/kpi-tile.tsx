"use client";
import { useInViewOnce } from "@/hooks/use-in-view-once";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export function KpiTile({ value, prefix = "", suffix = "", label }: Props) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const mv = useMotionValue(0);
  // Start at the real number so the server HTML (crawlers, previews, no-JS) is right.
  const [display, setDisplay] = useState(value);
  const [countUp, setCountUp] = useState(false);

  // Count up only for tiles still off screen at load, so no one sees the number drop to 0.
  useEffect(() => {
    const rect = ref.current?.getBoundingClientRect();
    if (reducedMotion || !rect || (rect.top < window.innerHeight && rect.bottom > 0)) return;
    setDisplay(0);
    setCountUp(true);
  }, [ref, reducedMotion]);

  useEffect(() => {
    if (!inView || !countUp) return;
    const controls = animate(mv, value, {
      duration: reducedMotion ? 0 : 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, countUp, value, mv, reducedMotion]);

  return (
    <div ref={ref} className="min-w-0">
      <div className="t-tile num">
        <bdi dir="ltr">
          {prefix}
          {display}
          {suffix}
        </bdi>
      </div>
      <div className="mt-2">{label}</div>
    </div>
  );
}
