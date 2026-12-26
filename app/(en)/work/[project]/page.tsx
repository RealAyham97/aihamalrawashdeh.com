import { CaseStudyPage, caseStudyMeta } from "@/components/case-study";
import { caseStudies } from "@/content/case-studies";

type Props = { params: Promise<{ project: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ project: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  return caseStudyMeta((await params).project, "en");
}

export default async function ProjectPage({ params }: Props) {
  return <CaseStudyPage slug={(await params).project} locale="en" />;
}
