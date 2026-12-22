import type { ReactNode } from "react";
import { MosaicBand } from "./mosaic/band";

/** Opening of the quiet reading pages: a heading over a strip of mosaic. */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="pt-28 lg:pt-36">
      <div className="u-gutter pb-8">
        <div className="wrap">
          <h1 className="t-display-l">{title}</h1>
          {children}
        </div>
      </div>
      <MosaicBand />
    </section>
  );
}
