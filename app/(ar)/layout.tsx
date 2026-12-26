import { SiteDocument, rootMetadata } from "@/components/site-document";
import { profile } from "@/content/profile";
import type { Metadata } from "next";

// Every Arabic page sets its own title, so only the name after it changes here.
export const metadata: Metadata = {
  ...rootMetadata,
  title: { default: profile.ar.name, template: `%s · ${profile.ar.name}` },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="ar">{children}</SiteDocument>;
}
