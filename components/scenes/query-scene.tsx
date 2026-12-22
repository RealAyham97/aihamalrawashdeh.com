"use client";
import { type Locale, jobs, monthsIn, period } from "@/content/experience";
import { useInViewOnce } from "@/hooks/use-in-view-once";
import { type ReactNode, useEffect, useState } from "react";

type Row = { label: string; value: number; title: string; text: string; bullets?: string[] };
type Question = {
  ask: string;
  unit: string;
  start: number;
  sql: (row: number) => string;
  rows: Row[];
};

const TOOLS = ["Power BI", "Power Automate", "Palantir Foundry", "Next.js", "AI Automation"];

const TEXT = {
  en: {
    intro:
      "Six years across streaming, audit, aviation and automotive, stored as a table. Pick a question and watch the query run, then point at a column to pull that row.",
    asks: ["Where have you worked?", "Which tool keeps coming back?", "Jordan or abroad?"],
    months: "months",
    jobs: "jobs",
    countries: { Jordan: "Jordan", UAE: "United Arab Emirates" },
    ready: "Ready",
    running: "Running",
    done: "1 row returned",
    list: ", ",
  },
  ar: {
    intro:
      "ست سنوات بين البث والتدقيق والطيران والسيارات، محفوظة في جدول. اختر سؤالاً وشاهد الاستعلام يعمل، ثم أشر إلى أي عمود لعرض سجله.",
    asks: ["أين عملت؟", "ما الأداة التي تتكرر؟", "في الأردن أم خارجه؟"],
    months: "شهراً",
    jobs: "وظائف",
    countries: { Jordan: "الأردن", UAE: "الإمارات العربية المتحدة" },
    ready: "جاهز",
    running: "قيد التنفيذ",
    done: "النتيجة: سجل واحد",
    list: "، ",
  },
};

function questions(locale: Locale): Question[] {
  const t = TEXT[locale];
  const names = (list: typeof jobs) => list.map((j) => j.company[locale]).join(t.list);
  const countries = ["Jordan", "UAE"] as const;
  return [
    {
      ask: t.asks[0],
      unit: t.months,
      start: jobs.length - 1,
      sql: (i) => `SELECT company, role, months\nFROM   experience\nWHERE  id = ${jobs[i].id};`,
      rows: jobs.map((j) => ({
        label: j.short[locale],
        value: monthsIn(j),
        title: j.company[locale],
        text: `${j.role[locale]}. ${j.place[locale]}. ${period(j, locale)}.`,
        bullets: j.bullets[locale],
      })),
    },
    {
      ask: t.asks[1],
      unit: t.jobs,
      start: 0,
      sql: (i) =>
        `SELECT tool, COUNT(DISTINCT job) AS jobs\nFROM   experience_tools\nWHERE  tool = '${TOOLS[i]}'\nGROUP BY tool;`,
      rows: TOOLS.map((tool) => {
        const used = jobs.filter((j) => j.stack.includes(tool));
        return { label: tool, value: used.length, title: tool, text: names(used) };
      }),
    },
    {
      ask: t.asks[2],
      unit: t.months,
      start: 0,
      sql: (i) =>
        `SELECT country, SUM(months) AS months\nFROM   experience\nWHERE  country = '${countries[i]}'\nGROUP BY country;`,
      rows: countries.map((c) => {
        const there = jobs.filter((j) => j.country === c);
        return {
          label: t.countries[c],
          value: there.reduce((sum, j) => sum + monthsIn(j), 0),
          title: t.countries[c],
          text: names(there),
        };
      }),
    },
  ];
}

const paint = (sql: string) =>
  sql
    .split(/(\b(?:SELECT|FROM|WHERE|GROUP BY|COUNT|SUM|AS|DISTINCT)\b|'[^']*'?|\d+)/)
    .map((s, i) =>
      i % 2 === 0 ? (
        s
      ) : /^['\d]/.test(s) ? (
        <i key={`${i}-${s}`}>{s}</i>
      ) : (
        <b key={`${i}-${s}`}>{s}</b>
      ),
    );

/** The live query: a résumé you can ask questions. `children` is the heading. */
export function QueryScene({
  children,
  more,
  locale = "en",
}: { children: ReactNode; more?: ReactNode; locale?: Locale }) {
  const t = TEXT[locale];
  const all = questions(locale);
  const { ref, inView } = useInViewOnce<HTMLDivElement>("0px 0px -25% 0px");
  const [current, setCurrent] = useState(0);
  const [row, setRow] = useState(all[0].start);
  // Characters of the query typed so far. The chart waits for the last one,
  // which also keeps this month's count out of the server's HTML.
  const [typed, setTyped] = useState(0);
  // Bumped by every click, so asking the same question runs it again.
  const [run, setRun] = useState(0);

  const q = all[current];
  const full = q.sql(q.start).length;
  const done = typed >= full;

  // biome-ignore lint/correctness/useExhaustiveDependencies: run restarts the typing
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(full);
      return;
    }
    setTyped(0);
    const timer = setInterval(() => {
      setTyped((n) => {
        if (n >= full) clearInterval(timer);
        return n + 3;
      });
    }, 22);
    return () => clearInterval(timer);
  }, [inView, full, run]);

  const ask = (i: number) => {
    setCurrent(i);
    setRow(all[i].start);
    setTyped(0);
    setRun((n) => n + 1);
  };

  const max = Math.max(...q.rows.map((r) => r.value));
  // One block and its gap. The tallest column is 140px, whatever it counts.
  const step = Math.min(36, 140 / max);
  const gap = step < 4 ? step / 3 : 2;

  return (
    <div className="two wrap">
      <div className="copy">
        {children}
        <p>{t.intro}</p>
        <div className="asks">
          {all.map((x, i) => (
            <button key={x.ask} type="button" aria-pressed={i === current} onClick={() => ask(i)}>
              {x.ask}
            </button>
          ))}
        </div>
        {more}
      </div>

      <div ref={ref} className="query">
        <div className="q-head">
          <span dir="ltr">experience.sql</span>
          <span>{done ? t.done : typed ? t.running : t.ready}</span>
        </div>
        <pre dir="ltr">{paint(done ? q.sql(row) : q.sql(q.start).slice(0, typed))}</pre>
        <div className="q-chart">
          {done &&
            q.rows.map((r, i) => (
              <button
                key={`${run}-${r.label}`}
                type="button"
                className="q-col"
                aria-label={`${r.title}: ${r.value} ${q.unit}`}
                aria-pressed={i === row}
                onFocus={() => setRow(i)}
                onClick={() => setRow(i)}
              >
                <em>{r.value}</em>
                <span className="q-stack" style={{ gap }} onPointerEnter={() => setRow(i)}>
                  {Array.from({ length: r.value }, (_, k) => (
                    <i
                      // biome-ignore lint/suspicious/noArrayIndexKey: identical blocks, never reordered
                      key={k}
                      style={{ height: step - gap, animationDelay: `${i * 70 + k * 16}ms` }}
                    />
                  ))}
                </span>
                <span className="q-label">{r.label}</span>
              </button>
            ))}
        </div>
        {/* Every row is stacked in one cell, so the tallest sets the height and
            the card never resizes. */}
        <div className="q-rows">
          {q.rows.map((r, i) => (
            <div key={r.title} className={i === row ? "is-on" : undefined}>
              <h3 className="t-display-s">{r.title}</h3>
              <p>{r.text}</p>
              {r.bullets && (
                <ul>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
