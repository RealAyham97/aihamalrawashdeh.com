import { BlogIndex, blogMeta } from "@/components/blog-index";

export const metadata = blogMeta("en");

export default function BlogPage() {
  return <BlogIndex locale="en" />;
}
