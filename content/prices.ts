import type { Locale } from "@/content/experience";

type Text = Record<Locale, string>;

/** Prices are in Jordanian dinars. Without a max, the price is a starting price. */
export type Price = { min: number; max?: number; monthly?: boolean; name: Text; scope: Text };

/** By service slug. The note says what costs extra or is only quoted. */
export const prices: Record<string, { items: Price[]; note: Text }> = {
  dashboards: {
    items: [
      {
        min: 250,
        name: { en: "One-page dashboard", ar: "لوحة من صفحة واحدة" },
        scope: {
          en: "One page from one clean source, such as an Excel file. Takes about a week.",
          ar: "صفحة واحدة من مصدر واحد مرتّب، مثل ملف إكسل. تستغرق نحو أسبوع.",
        },
      },
      {
        min: 650,
        name: { en: "Dashboard with several sources", ar: "لوحة من عدة مصادر" },
        scope: {
          en: "Several pages, with your sources cleaned and joined into one model.",
          ar: "عدة صفحات، مع تنظيف مصادر بياناتك وربطها في نموذج واحد.",
        },
      },
    ],
    note: {
      en: "Power BI licenses are separate. Larger setups are quoted after a free call.",
      ar: "تراخيص Power BI غير مشمولة. والمشاريع الأكبر تُسعّر بعد مكالمة مجانية.",
    },
  },
  "data-analysis": {
    items: [
      {
        min: 200,
        name: { en: "One-off data analysis", ar: "تحليل بيانات لمرة واحدة" },
        scope: {
          en: "One business question, answered in a short written report and a call.",
          ar: "سؤال واحد عن عملك، وإجابته في تقرير مكتوب مختصر ومكالمة شرح.",
        },
      },
    ],
    note: {
      en: "Business analysis and recurring reports are quoted after a free call.",
      ar: "تحليل الأعمال والتقارير الدورية تُسعّر بعد مكالمة مجانية.",
    },
  },
  "web-development": {
    items: [
      {
        min: 300,
        name: { en: "Portfolio or static website", ar: "موقع شخصي أو تعريفي" },
        scope: {
          en: "One language and up to 5 pages, with your text and photos.",
          ar: "بلغة واحدة وحتى 5 صفحات، بنصوصك وصورك الجاهزة.",
        },
      },
      {
        min: 800,
        max: 3000,
        name: { en: "Online store", ar: "متجر إلكتروني" },
        scope: {
          en: "Depends on your products, payment, and delivery.",
          ar: "يعتمد السعر على المنتجات وطرق الدفع والتوصيل.",
        },
      },
    ],
    note: {
      en: "Domain and hosting are separate. A second language or more pages adds to the price. No photos yet? I can arrange a photographer in Amman, quoted separately. Web apps are quoted after a free call.",
      ar: "اسم النطاق والاستضافة غير مشمولين. وإضافة لغة ثانية أو صفحات أكثر ترفع السعر. ليست لديك صور؟ أرتّب لك مصوّراً في عمّان بسعر منفصل. وتطبيقات الويب تُسعّر بعد مكالمة مجانية.",
    },
  },
  "digital-marketing": {
    items: [
      {
        min: 300,
        monthly: true,
        name: { en: "SEO", ar: "تحسين محركات البحث (سيو)" },
        scope: {
          en: "Ongoing work on your pages, keywords, and content, with a monthly report. 3-month minimum.",
          ar: "عمل مستمر على صفحاتك وكلماتك المفتاحية ومحتواك، مع تقرير شهري. الحد الأدنى 3 أشهر.",
        },
      },
    ],
    note: {
      en: "Paid ads and social media are quoted after a free call. You pay the ad platforms directly.",
      ar: "الإعلانات الممولة وإدارة التواصل الاجتماعي تُسعّر بعد مكالمة مجانية. وتدفع تكلفة الإعلانات للمنصات مباشرة.",
    },
  },
  automation: {
    items: [
      {
        min: 180,
        name: { en: "One workflow", ar: "أتمتة مهمة واحدة" },
        scope: {
          en: "One task across two or three apps, tested before handover.",
          ar: "مهمة واحدة بين تطبيقين أو ثلاثة، مع اختبارها قبل التسليم.",
        },
      },
      {
        min: 600,
        name: { en: "Process with several steps", ar: "أتمتة عملية من عدة خطوات" },
        scope: {
          en: "Several steps and apps, such as an approval with more than one stage.",
          ar: "عدة خطوات وتطبيقات، مثل موافقة تمر بأكثر من مرحلة.",
        },
      },
    ],
    note: {
      en: "You pay software subscriptions and AI usage directly. AI agents are quoted after a free call.",
      ar: "تدفع اشتراكات البرامج واستخدام الذكاء الاصطناعي مباشرة. ووكلاء الذكاء الاصطناعي يُسعّرون بعد مكالمة مجانية.",
    },
  },
};

export function priceText({ min, max, monthly }: Price, locale: Locale) {
  const [from, to] = [min, max].map((n) => n?.toLocaleString("en"));
  // Arabic grammar: 300 دينار, but 250 ديناراً.
  const dinar = (max ?? min) % 100 ? "ديناراً" : "دينار";
  if (locale === "ar")
    return `من ${from}${to ? ` إلى ${to}` : ""} ${dinar}${monthly ? " شهرياً" : ""}`;
  return `${to ? `${from}–${to}` : `From ${from}`} JOD${monthly ? " a month" : ""}`;
}

/** The same prices as structured data for search engines. */
export const priceOffers = (slug: string, locale: Locale) =>
  prices[slug].items.map((p) => ({
    "@type": "Offer",
    name: p.name[locale],
    description: p.scope[locale],
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceCurrency: "JOD",
      minPrice: p.min,
      ...(p.max && { maxPrice: p.max }),
      ...(p.monthly && { unitCode: "MON" }),
    },
  }));
