import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { notFoundMetadata } from "../../i18n/not-found";

// Every path under a language that no other route claims lands here and is
// handed to app/[lang]/not-found.tsx. Without this catch-all an unknown URL
// never reaches the [lang] segment, and Next answers with its bare default
// 404 page (no header, no footer, no language).
//
// The route has to render on request: the layout pre-builds only the two
// languages, so no path of this route exists ahead of time.
export const dynamic = "force-dynamic";

// Next sends the head of a 404 twice: the one in the HTML comes from
// not-found.tsx, the one the browser applies afterwards from this page.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return notFoundMetadata((await params).lang);
}

export default function CatchAll() {
  notFound();
}
