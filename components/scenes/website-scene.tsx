"use client";
import type { Locale } from "@/content/experience";
import { cn } from "@/lib/cn";
import { type CSSProperties, type ReactNode, useEffect, useId, useState } from "react";

type Copy = {
  title: string;
  text: string;
  cta: string;
  items: [string, string, string];
  type: string;
};
type Business = {
  id: string;
  name: Record<Locale, string>;
  /** Ground colour of the sketch, the colour drawn on it, and one accent. */
  ground: string;
  ink: string;
  accent: string;
  en: Copy;
  ar: Copy;
  /** Picture in tiles: k ink, s ink softened, a accent. */
  art: string[];
};

const BUSINESSES: Business[] = [
  {
    id: "cafe",
    name: { en: "Café", ar: "مقهى" },
    ground: "var(--red)",
    ink: "#fff",
    accent: "var(--saffron)",
    en: {
      title: "Slow coffee, all day.",
      text: "Specialty beans, fresh pastry and a table by the window.",
      cta: "See the menu",
      items: ["Coffee bar", "Fresh pastry", "Open late"],
      type: "Café",
    },
    ar: {
      title: "قهوة على مهل، طوال اليوم.",
      text: "قهوة مختصة ومعجنات طازجة وطاولة بجانب النافذة.",
      cta: "شاهد القائمة",
      items: ["ركن القهوة", "معجنات طازجة", "مفتوح حتى وقت متأخر"],
      type: "مقهى",
    },
    art: [
      "...a..a.....",
      "....a..a....",
      "...a..a.....",
      "............",
      ".kkkkkkkk...",
      ".ksssssskkk.",
      ".kkkkkkkk.k.",
      ".kkkkkkkkkk.",
      "..kkkkkk....",
      "aaaaaaaaaa..",
    ],
  },
  {
    id: "clinic",
    name: { en: "Clinic", ar: "عيادة" },
    ground: "var(--teal)",
    ink: "#fff",
    accent: "var(--saffron)",
    en: {
      title: "Care that starts on time.",
      text: "Family doctors, dentists and lab tests under one roof.",
      cta: "Book a visit",
      items: ["Family medicine", "Dental", "Lab tests"],
      type: "Clinic",
    },
    ar: {
      title: "رعاية تبدأ في موعدها.",
      text: "أطباء أسرة وأسنان وفحوصات مخبرية في مكان واحد.",
      cta: "احجز موعداً",
      items: ["طب الأسرة", "طب الأسنان", "فحوصات مخبرية"],
      type: "عيادة",
    },
    art: [
      "....kkkk....",
      "....kssk....",
      "....kssk....",
      "kkkkksskkkkk",
      "ksssssssssak",
      "ksssssssssak",
      "kkkkksskkkkk",
      "....kssk....",
      "....kssk....",
      "....kkkk....",
    ],
  },
  {
    id: "estate",
    name: { en: "Real estate", ar: "عقارات" },
    ground: "var(--garnet)",
    ink: "#fff",
    accent: "var(--saffron)",
    en: {
      title: "Homes worth the view.",
      text: "Villas and apartments, photographed properly and priced clearly.",
      cta: "Browse homes",
      items: ["Villas", "Apartments", "Land"],
      type: "Real estate",
    },
    ar: {
      title: "بيوت تستحق إطلالتها.",
      text: "فلل وشقق بصور واضحة وأسعار معلنة.",
      cta: "تصفّح البيوت",
      items: ["فلل", "شقق", "أراضٍ"],
      type: "عقارات",
    },
    art: [
      ".....kk.....",
      "....kkkk....",
      "...kkkkkk...",
      "..kkkkkkkk..",
      ".kkkkkkkkkk.",
      "..ssssssss..",
      "..saassaas..",
      "..saassaas..",
      "..sssaasss..",
      "kkkkkaakkkkk",
    ],
  },
  {
    id: "store",
    name: { en: "Store", ar: "متجر" },
    ground: "var(--saffron)",
    ink: "var(--coal)",
    accent: "var(--red)",
    en: {
      title: "Picked today, packed today.",
      text: "Small batches, honest prices, delivered to your door.",
      cta: "Shop now",
      items: ["New in", "Best sellers", "Gifts"],
      type: "Online store",
    },
    ar: {
      title: "نختارها ونجهّزها اليوم.",
      text: "كميات محدودة وأسعار صادقة وتوصيل إلى بابك.",
      cta: "تسوّق الآن",
      items: ["وصل حديثاً", "الأكثر مبيعاً", "هدايا"],
      type: "متجر إلكتروني",
    },
    art: [
      "....kkkk....",
      "...k....k...",
      "...k....k...",
      ".kkkkkkkkkk.",
      ".kkkkkkkkkk.",
      ".kkssssssk..",
      ".kkssaassk..",
      ".kkssssssk..",
      ".kkkkkkkkkk.",
      ".kkkkkkkkkk.",
    ],
  },
];

/** Words inside the sketched site, in the sketch's own language. */
const SITE = {
  en: { nav: ["About", "Services", "Contact"], unnamed: "Your business" },
  ar: { nav: ["من نحن", "خدماتنا", "اتصل بنا"], unnamed: "اسم عملك" },
};
/** Words around it, in the page's language. */
const TEXT = {
  en: {
    intro:
      "A sketch in seconds, so you can picture the real one. Mine ship fast, rank-ready, and in Arabic or English from the same code.",
    start: "Qamar",
    name: "Business name",
    kind: "Kind of business",
    lang: "Language",
    screen: "Screen",
    screens: ["Desktop", "Phone"],
    serp: "How it could look in search results",
  },
  ar: {
    intro:
      "نموذج خلال ثوانٍ لتتخيل الموقع الحقيقي. مواقعي سريعة وجاهزة لمحركات البحث، وبالعربية أو الإنجليزية من الشيفرة نفسها.",
    start: "قمر",
    name: "اسم عملك",
    kind: "نوع العمل",
    lang: "اللغة",
    screen: "الشاشة",
    screens: ["حاسوب", "هاتف"],
    serp: "كيف قد يظهر في نتائج البحث",
  },
};

const NAME_MAX = 26;

/**
 * Type a business name, get a sketch of its site. `children` is the heading.
 * A link ending in `?business=Petra Café#websites` arrives with the name filled in.
 */
export function WebsiteScene({
  children,
  more,
  locale = "en",
}: { children: ReactNode; more?: ReactNode; locale?: Locale }) {
  const t = TEXT[locale];
  const nameId = useId();
  const [name, setName] = useState(t.start);
  const [pick, setPick] = useState(0);
  const [lang, setLang] = useState<Locale>(locale);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const invited = new URLSearchParams(window.location.search).get("business")?.trim();
    if (invited) setName(invited.slice(0, NAME_MAX));
  }, []);

  const b = BUSINESSES[pick];
  const copy = b[lang];
  const shown = name.trim() || SITE[lang].unnamed;
  const slug = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || "yourbusiness";
  const url = `${slug}.com${lang === "ar" ? "/ar" : ""}`;
  const dir = lang === "ar" ? "rtl" : "ltr";
  const paint: Record<string, string> = {
    k: b.ink,
    s: `color-mix(in srgb, ${b.ink} 45%, ${b.ground})`,
    a: b.accent,
  };

  return (
    <div className="two is-flipped wrap">
      <div className="copy">
        {children}
        <p>{t.intro}</p>
        <div className="grid w-full gap-2">
          <label htmlFor={nameId} className="font-semibold">
            {t.name}
          </label>
          <input
            id={nameId}
            className="field biz"
            maxLength={NAME_MAX}
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset can't be laid out inline */}
        <div className="asks" role="group" aria-label={t.kind}>
          {BUSINESSES.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
              {x.name[locale]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2.5">
          {/* biome-ignore lint/a11y/useSemanticElements: see above */}
          <div className="seg is-plain" role="group" aria-label={t.lang}>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              English
            </button>
            <button
              type="button"
              lang="ar"
              aria-pressed={lang === "ar"}
              onClick={() => setLang("ar")}
            >
              العربية
            </button>
          </div>
          {/* biome-ignore lint/a11y/useSemanticElements: see above */}
          <div className="seg is-plain" role="group" aria-label={t.screen}>
            {t.screens.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-pressed={phone === (i === 1)}
                onClick={() => setPhone(i === 1)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <figure className="serp">
          <figcaption>{t.serp}</figcaption>
          <div dir={dir} lang={lang}>
            <cite dir="ltr">{url}</cite>
            <strong>
              {shown} | {copy.type}
            </strong>
            <span>{copy.text}</span>
          </div>
        </figure>
        {more}
      </div>

      <div className={cn("browser", phone && "is-phone")}>
        <div className="bar" dir="ltr">
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
        <div
          key={`${b.id}-${lang}`}
          className="mini"
          dir={dir}
          lang={lang}
          style={{ "--c": b.ground, "--k": b.ink } as CSSProperties}
        >
          <div className="m-nav">
            <b>{shown}</b>
            <span>
              {SITE[lang].nav.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </div>
          <div className="m-hero">
            <div>
              <p className="m-title">{copy.title}</p>
              <p className="m-text">{copy.text}</p>
              <span className="m-cta">{copy.cta}</span>
            </div>
            <div className="pix" aria-hidden="true">
              {b.art.flatMap((line, y) =>
                [...line].map((code, x) => (
                  <i
                    // biome-ignore lint/suspicious/noArrayIndexKey: a fixed grid, position is identity
                    key={`${x}-${y}`}
                    style={
                      paint[code]
                        ? { background: paint[code], animationDelay: `${180 + (x + y) * 26}ms` }
                        : { visibility: "hidden" }
                    }
                  />
                )),
              )}
            </div>
          </div>
          <div className="m-row">
            {copy.items.map((x) => (
              <div key={x}>{x}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
