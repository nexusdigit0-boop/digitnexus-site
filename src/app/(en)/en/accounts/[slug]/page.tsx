import type { Metadata } from "next";
import { AccountView, accountMeta, accountParams } from "@/views/Account";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = accountParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return accountMeta("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <AccountView lang="en" slug={(await params).slug} />;
}
