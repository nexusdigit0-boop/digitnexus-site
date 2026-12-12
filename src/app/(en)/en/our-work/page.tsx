import { ShowcaseView, showcaseMeta } from "@/views/Showcase";

export const metadata = showcaseMeta("en");

export default function Page() {
  return <ShowcaseView lang="en" />;
}
