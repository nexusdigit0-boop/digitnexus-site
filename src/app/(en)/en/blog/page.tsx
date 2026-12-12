import { BlogView, blogMeta } from "@/views/Blog";

export const metadata = blogMeta("en");

export default function Page() {
  return <BlogView lang="en" />;
}
