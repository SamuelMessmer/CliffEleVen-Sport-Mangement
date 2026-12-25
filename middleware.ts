import { NextRequest, NextResponse } from "next/server";

// German lives on the root URLs (/, /impressum, /datenschutz), English under
// /en. Internally both are served from app/[lang]/…, so root requests are
// rewritten to /de and a direct /de… request is redirected to the clean URL.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/de" || pathname.startsWith("/de/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/de${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|images|.*\\..*).*)"],
};
