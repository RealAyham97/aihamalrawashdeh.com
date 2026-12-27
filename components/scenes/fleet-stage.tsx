"use client";
import { mosaic } from "@/components/mosaic/state";
import { FLEET, GLASS } from "@/components/mosaic/tiles";
import type { Locale } from "@/content/experience";
import { cn } from "@/lib/cn";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

const TEXT = {
  en: {
    intro:
      "Every tile is one vehicle on the fleet map I worked on at Gargash Group in Dubai. My two-level Power BI dashboard checked that fleet data against the new Palantir Foundry one, number by number. Heavy vehicles were on a separate dashboard, for 3,500+ in all.",
    savings: "Estimated annual savings",
    idle: "Idle time reduction",
    group: "Arrange the tiles",
    views: ["Count by brand", "Share of fleet"],
    vehicles: "vehicles",
  },
  ar: {
    intro:
      "كل قطعة تمثل مركبة على خريطة الأسطول التي عملت عليها في مجموعة قرقاش في دبي. لوحة Power BI التي بنيتها من مستويين طابقت بيانات الأسطول مع لوحة Palantir Foundry الجديدة، رقماً برقم. أما المركبات الثقيلة فكانت على لوحة منفصلة، ليتجاوز المجموع 3,500 مركبة.",
    savings: "التوفير السنوي المقدّر",
    idle: "انخفاض وقت التوقف",
    group: "ترتيب القطع",
    views: ["العدد حسب العلامة", "الحصة من الأسطول"],
    vehicles: "مركبة",
  },
};

const pick = (i: number) => {
  mosaic.pick = i;
  mosaic.wake();
};

/** The mosaic as a fleet dashboard. `long` gives it scroll to change into and out of. */
export function FleetStage({
  children,
  more,
  locale = "en",
  long,
}: { children: ReactNode; more?: ReactNode; locale?: Locale; long?: boolean }) {
  const t = TEXT[locale];
  const [share, setShare] = useState(0);

  useEffect(() => {
    mosaic.share = share;
    mosaic.wake();
  }, [share]);
  useEffect(
    () => () => {
      mosaic.share = 0;
      mosaic.pick = -1;
    },
    [],
  );

  return (
    <section id="dashboards" className={cn("stage is-fleet", long && "is-long")} data-stage="fleet">
      <div className="pin">
        <div className="copy">
          {children}
          <p>{t.intro}</p>
          <dl className="facts">
            <div>
              <dt>{t.savings}</dt>
              <dd className="t-tile" dir="ltr">
                ~$200K
              </dd>
            </div>
            <div>
              <dt>{t.idle}</dt>
              <dd className="t-tile" dir="ltr">
                20–25%
              </dd>
            </div>
          </dl>
          {/* biome-ignore lint/a11y/useSemanticElements: a fieldset can't be laid out inline */}
          <div className="seg" role="group" aria-label={t.group}>
            {t.views.map((v, i) => (
              <button key={v} type="button" aria-pressed={share === i} onClick={() => setShare(i)}>
                {v}
              </button>
            ))}
          </div>
          {more}
        </div>
        <div className="fleet-labels" data-share={share}>
          {FLEET.map((f, i) => (
            <button
              key={f.en}
              type="button"
              data-fleet-label
              style={{ "--brand": GLASS[f.c], "--count": f.count } as CSSProperties}
              aria-label={`${f[locale]}: ${f.count} ${t.vehicles}`}
              onPointerEnter={() => pick(i)}
              onPointerLeave={() => pick(-1)}
              onFocus={() => pick(i)}
              onBlur={() => pick(-1)}
            >
              <b className="t-tile">{f.count}</b>
              {f[locale]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
