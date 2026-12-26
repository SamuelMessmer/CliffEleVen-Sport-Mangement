import { notFoundMetadata } from "../../../i18n/not-found";
import NotFound from "../../../views/NotFound";

export const metadata = notFoundMetadata("en");

export default function Page() {
  return <NotFound lang="en" />;
}
