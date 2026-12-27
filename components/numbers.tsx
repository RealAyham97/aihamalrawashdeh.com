import type { Locale } from "@/content/experience";
import { numbers } from "@/content/numbers";
import { KpiTile } from "./kpi-tile";

export function Numbers({ locale = "en" }: { locale?: Locale }) {
  return (
    <section id="numbers" className="band pt-0!">
      <div className="wrap nums">
        {numbers.map((n) => (
          <KpiTile key={n.label.en} {...n} label={n.label[locale]} />
        ))}
      </div>
    </section>
  );
}
