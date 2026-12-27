import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import Image from "next/image";

/** A client's logo, centred on their own colour, in the space a project picture would fill. */
export function LogoPlate({
  logo,
  locale,
  className,
}: { logo: NonNullable<Project["logo"]>; locale: "en" | "ar"; className?: string }) {
  const { alt, background, ...image } = logo;
  return (
    <div
      className={cn("grid w-full place-items-center rounded-md", className)}
      style={{ background }}
    >
      <Image {...image} alt={alt[locale]} sizes="280px" className="h-auto w-2/5 max-w-70!" />
    </div>
  );
}
