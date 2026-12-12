import { LegalView, legalMeta } from "@/views/Legal";

export const metadata = legalMeta("fr");

export default function Page() {
  return <LegalView lang="fr" />;
}
