"use client";
import { mosaic } from "@/components/mosaic/state";
import type { Locale } from "@/content/experience";
import { cn } from "@/lib/cn";
import { funnel } from "@/lib/funnel";
import { type ReactNode, useEffect, useState } from "react";

const START = { budget: 2000, cpc: 0.8, ask: 4, buy: 20 };
type Key = keyof typeof START;

const SLIDERS: { key: Key; min: number; max: number; step: number; show: (v: number) => string }[] =
  [
    { key: "budget", min: 500, max: 10000, step: 100, show: (v) => `$${v.toLocaleString("en")}` },
    { key: "cpc", min: 0.2, max: 3, step: 0.05, show: (v) => `$${v.toFixed(2)}` },
    { key: "ask", min: 1, max: 20, step: 0.5, show: (v) => `${v}%` },
    { key: "buy", min: 5, max: 60, step: 1, show: (v) => `${v}%` },
  ];

const TEXT = {
  en: {
    intro:
      "Each tile is a visitor your ads paid for. The pale ones leave, the dark red ones enquire and the bright red ones buy. Move the numbers to see why I tune the page before I raise the budget.",
    labels: {
      budget: "Monthly budget",
      cpc: "Cost per click",
      ask: "Visitors who enquire",
      buy: "Enquiries that buy",
    },
    outs: ["Visitors", "Enquiries", "Customers", "Cost each"],
    note: "Starting numbers are examples, not results.",
  },
  ar: {
    intro:
      "كل قطعة زائر دفعت إعلاناتك ثمن وصوله. القطع الفاتحة تغادر، والحمراء الداكنة تستفسر، والحمراء الزاهية تشتري. حرّك الأرقام لترى لماذا أحسّن الصفحة قبل أن أرفع الميزانية.",
    labels: {
      budget: "الميزانية الشهرية",
      cpc: "تكلفة النقرة",
      ask: "زوار يستفسرون",
      buy: "استفسارات تتحول إلى شراء",
    },
    outs: ["زوار", "استفسارات", "عملاء", "تكلفة العميل"],
    note: "الأرقام الأولية أمثلة وليست نتائج.",
  },
};

/** Ad spend as a dollar sign made of visitors, driven by four sliders. */
export function FunnelStage({
  children,
  more,
  locale = "en",
  long,
}: { children: ReactNode; more?: ReactNode; locale?: Locale; long?: boolean }) {
  const t = TEXT[locale];
  const [deal, setDeal] = useState(START);

  const { visitors, enquiries, customers, costEach } = funnel(deal);
  useEffect(() => {
    mosaic.deal = { enquiries, customers };
    mosaic.wake();
  }, [enquiries, customers]);

  const outs = [visitors, enquiries, customers].map((n) => n.toLocaleString("en"));
  outs.push(costEach === null ? "–" : `$${costEach.toLocaleString("en")}`);

  return (
    <section id="funnel" className={cn("stage is-funnel", long && "is-long")} data-stage="funnel">
      <div className="pin">
        <div className="copy">
          {children}
          <p>{t.intro}</p>
          <div className="sliders">
            {SLIDERS.map(({ key, min, max, step, show }) => (
              <label key={key}>
                {t.labels[key]}
                <output className="t-tile" dir="ltr">
                  {show(deal[key])}
                </output>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={deal[key]}
                  aria-valuetext={show(deal[key])}
                  onChange={(e) => setDeal({ ...deal, [key]: Number(e.target.value) })}
                />
              </label>
            ))}
          </div>
          <dl className="facts">
            {t.outs.map((label, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="t-tile" dir="ltr">
                  {outs[i]}
                </dd>
              </div>
            ))}
          </dl>
          <p className="fine">{t.note}</p>
          {more}
        </div>
      </div>
    </section>
  );
}
