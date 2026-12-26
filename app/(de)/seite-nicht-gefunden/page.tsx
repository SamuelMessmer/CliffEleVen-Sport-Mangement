import { notFoundMetadata } from "../../i18n/not-found";
import NotFound from "../../views/NotFound";

export const metadata = notFoundMetadata("de");

export default function Page() {
  return <NotFound lang="de" />;
}
