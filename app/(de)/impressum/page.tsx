import LegalPage from "../../components/LegalPage";
import { impressum } from "../../i18n/legal-impressum";
import { legalMetadata } from "../../views/RootShell";

export const metadata = legalMetadata("de", "/impressum", impressum.de.metaTitle);

export default function Page() {
  return <LegalPage doc={impressum.de.doc} />;
}
