import Link from "next/link";

const LABEL = { en: "Read this page in English", ar: "اقرأ هذه الصفحة بالعربية" };

/** Link to the same page in another language. `to` is the language it opens. */
export function LanguageLink({ href, to }: { href: string; to: "en" | "ar" }) {
  return (
    <Link href={href} lang={to} dir={to === "ar" ? "rtl" : "ltr"} className="link">
      {LABEL[to]}
    </Link>
  );
}
