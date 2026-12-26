import LegalPage from "../../components/LegalPage";
import { datenschutz } from "../../i18n/legal-datenschutz";
import { legalMetadata } from "../../views/RootShell";

export const metadata = legalMetadata("de", "/datenschutz", datenschutz.de.metaTitle);

export default function Page() {
  return <LegalPage doc={datenschutz.de.doc} />;
}
