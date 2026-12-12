import { ContactView, contactMeta } from "@/views/Contact";

export const metadata = contactMeta("fr");

export default function Page() {
  return <ContactView lang="fr" />;
}
