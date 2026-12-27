import type { Locale } from "@/content/experience";
import { siteName } from "@/lib/seo";
import Image from "next/image";

export function Portrait({ locale = "en" }: { locale?: Locale }) {
  return (
    <Image
      src="/aiham-alrawashdeh.webp"
      alt={siteName(locale)}
      width={1254}
      height={1254}
      sizes="320px"
      className="mt-8 h-auto w-full max-w-80! rounded-md"
    />
  );
}
