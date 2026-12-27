"use client";
import { type Brief, brief } from "@/content/contact";
import type { Locale } from "@/content/experience";
import { useEffect, useRef } from "react";

const LABEL = {
  en: { who: "Who you are", what: "What you need", when: "When you need it" },
  ar: { who: "من أنت", what: "ما الذي تحتاجه", when: "متى تحتاجه" },
};

/**
 * The fill-in sentence. Its answers become the contact message. Phones get
 * full-width lists of our own, because theirs can't be styled.
 */
export function BriefSentence({
  value,
  onChange,
  locale = "en",
}: { value: Brief; onChange: (b: Brief) => void; locale?: Locale }) {
  const label = LABEL[locale];
  const choices = brief[locale];
  const ref = useRef<HTMLDivElement>(null);

  // A tap anywhere else closes an open list.
  useEffect(() => {
    const close = (e: PointerEvent) => {
      const open = ref.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (open && !open.contains(e.target as Node)) open.open = false;
    };
    addEventListener("pointerdown", close);
    return () => removeEventListener("pointerdown", close);
  }, []);

  const gap = (key: keyof Brief) => (
    <>
      <select
        className="wide-only"
        aria-label={label[key]}
        value={value[key]}
        onChange={(e) => onChange({ ...value, [key]: Number(e.target.value) })}
      >
        {choices[key].map((option, i) => (
          <option key={option} value={i}>
            {option}
          </option>
        ))}
      </select>
      <details className="pick">
        <summary aria-label={`${label[key]}: ${choices[key][value[key]]}`}>
          {choices[key][value[key]]}
        </summary>
        <ul>
          {choices[key].map((option, i) => (
            <li key={option}>
              <button
                type="button"
                aria-pressed={value[key] === i}
                onClick={(e) => {
                  onChange({ ...value, [key]: i });
                  const list = e.currentTarget.closest("details");
                  if (!list) return;
                  list.open = false;
                  list.querySelector("summary")?.focus();
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
  return (
    <div ref={ref} className="brief">
      {locale === "ar" ? (
        <>
          مرحباً أيهم، أدير {gap("who")} وأحتاج إلى {gap("what")} {gap("when")}
        </>
      ) : (
        <>
          Hi Aiham, I run {gap("who")} and I need {gap("what")} {gap("when")}
        </>
      )}
      <span className="wide-only">.</span>
    </div>
  );
}
