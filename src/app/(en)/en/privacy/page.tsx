import { PrivacyView, privacyMeta } from "@/views/Privacy";

export const metadata = privacyMeta("en");

export default function Page() {
  return <PrivacyView lang="en" />;
}
