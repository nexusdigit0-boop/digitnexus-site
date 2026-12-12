import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { siteMetadata } from "@/lib/siteMetadata";

export { viewport } from "@/components/Shell";
export const metadata: Metadata = siteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
