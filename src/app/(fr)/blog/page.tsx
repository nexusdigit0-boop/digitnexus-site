import { BlogView, blogMeta } from "@/views/Blog";

export const metadata = blogMeta("fr");

export default function Page() {
  return <BlogView lang="fr" />;
}
