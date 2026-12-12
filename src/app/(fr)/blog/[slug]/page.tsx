import type { Metadata } from "next";
import { BlogPostView, blogPostMeta, blogPostParams } from "@/views/BlogPost";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = blogPostParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return blogPostMeta("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogPostView lang="fr" slug={(await params).slug} />;
}
