import { numbers } from "@/content/numbers";
import { KpiTile } from "./kpi-tile";

export function Numbers() {
  return (
    <section id="numbers" className="band pt-0!">
      <div className="wrap nums">
        {numbers.map((n) => (
          <KpiTile key={n.label} {...n} />
        ))}
      </div>
    </section>
  );
}
