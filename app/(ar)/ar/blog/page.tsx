import { BlogIndex, blogMeta } from "@/components/blog-index";

export const metadata = blogMeta("ar");

export default function BlogPage() {
  return <BlogIndex locale="ar" />;
}
