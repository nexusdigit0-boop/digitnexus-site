import { AboutView, aboutMeta } from "@/views/About";

export const metadata = aboutMeta("fr");

export default function Page() {
  return <AboutView lang="fr" />;
}
