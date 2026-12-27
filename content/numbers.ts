import type { Locale } from "./experience";

export type Kpi = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: Record<Locale, string>;
};

export const numbers: Kpi[] = [
  { value: 6, suffix: "+", label: { en: "Years of experience", ar: "سنوات من الخبرة" } },
  { value: 20, suffix: "+", label: { en: "Projects", ar: "مشروعاً" } },
  { value: 5, label: { en: "Industries", ar: "قطاعات" } },
  {
    value: 200,
    prefix: "$",
    suffix: "K",
    label: { en: "Est. annual savings (Palantir)", ar: "توفير سنوي مقدّر (Palantir)" },
  },
];
