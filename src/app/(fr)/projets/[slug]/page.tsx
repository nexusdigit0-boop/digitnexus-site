import type { Metadata } from "next";
import { ProjectView, projectMeta, projectParams } from "@/views/Project";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMeta("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectView lang="fr" slug={(await params).slug} />;
}
