import LegalPage from "../../../components/LegalPage";
import { impressum } from "../../../i18n/legal-impressum";
import { legalMetadata } from "../../../views/RootShell";

export const metadata = legalMetadata("en", "/impressum", impressum.en.metaTitle);

export default function Page() {
  return <LegalPage doc={impressum.en.doc} />;
}
