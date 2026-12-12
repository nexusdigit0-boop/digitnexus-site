import { LegalView, legalMeta } from "@/views/Legal";

export const metadata = legalMeta("en");

export default function Page() {
  return <LegalView lang="en" />;
}
