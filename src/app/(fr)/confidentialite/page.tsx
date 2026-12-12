import { PrivacyView, privacyMeta } from "@/views/Privacy";

export const metadata = privacyMeta("fr");

export default function Page() {
  return <PrivacyView lang="fr" />;
}
