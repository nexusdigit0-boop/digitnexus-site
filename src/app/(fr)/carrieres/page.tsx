import { CareersView, careersMeta } from "@/views/Careers";

export const metadata = careersMeta("fr");

export default function Page() {
  return <CareersView lang="fr" />;
}
