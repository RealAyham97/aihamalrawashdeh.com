import { BlogPost, postMeta } from "@/components/blog-post";
import { postsIn } from "@/content/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return postsIn("en").map(({ post }) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  return postMeta((await params).slug, "en");
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogPost slug={(await params).slug} locale="en" />;
}
