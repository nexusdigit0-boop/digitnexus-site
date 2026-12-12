import type { Metadata } from "next";
import { ProjectView, projectMeta, projectParams } from "@/views/Project";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMeta("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectView lang="en" slug={(await params).slug} />;
}
