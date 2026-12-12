import { ServicesView, servicesMeta } from "@/views/Services";

export const metadata = servicesMeta("fr");

export default function Page() {
  return <ServicesView lang="fr" />;
}
