import { websiteCost } from "@/content/articles/website-cost-jordan";
import { priceText, prices } from "@/content/prices";
import { services } from "@/content/services";
import { describe, expect, it } from "vitest";

describe("prices", () => {
  it("has a price for every service", () => {
    expect(Object.keys(prices).sort()).toEqual(services.map((s) => s.slug).sort());
  });

  it("reads naturally in both languages", () => {
    const [site, store] = prices["web-development"].items;
    const [seo] = prices["digital-marketing"].items;
    expect(priceText(site, "en")).toBe("From 300 JOD");
    expect(priceText(store, "en")).toBe("800–3,000 JOD");
    expect(priceText(store, "ar")).toBe("من 800 إلى 3,000 دينار");
    expect(priceText(prices.dashboards.items[0], "ar")).toBe("من 250 ديناراً");
    expect(priceText(seo, "en")).toBe("From 300 JOD a month");
    expect(priceText(seo, "ar")).toBe("من 300 دينار شهرياً");
  });

  it("opens every service page with the name, the city, and the lowest price", () => {
    for (const { slug, en, ar } of services) {
      const { min } = prices[slug].items[0];
      expect(`${en.h1} ${en.lead}`).toMatch(new RegExp(`Amman.*Aiham AlRawashdeh.* ${min} JOD`));
      expect(`${ar.h1} ${ar.lead}`).toMatch(new RegExp(`عمّان.*أيهم الرواشدة.* ${min} دينار`));
    }
  });

  it("matches the prices written in the questions and the cost guide", () => {
    for (const l of ["en", "ar"] as const) {
      const answers = (slug: string) =>
        services
          .find((s) => s.slug === slug)
          ?.[l].faqs.map((f) => f.a)
          .join(" ");
      for (const { min } of prices.dashboards.items)
        expect(answers("dashboards")).toContain(` ${min} `);
      for (const { min } of prices["web-development"].items) {
        expect(answers("web-development")).toContain(` ${min} `);
        expect(websiteCost[l]?.body).toContain(` ${min} `);
      }
    }
  });
});
