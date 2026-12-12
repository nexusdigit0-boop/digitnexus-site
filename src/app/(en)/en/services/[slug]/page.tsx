import type { Metadata } from "next";
import { ServiceView, serviceMeta, serviceParams } from "@/views/Service";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return serviceMeta("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ServiceView lang="en" slug={(await params).slug} />;
}
