import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, resolvePreferredLocale } from "./app/i18n/config";

const PUBLIC_FILE = /\.(?:ico|png|jpg|jpeg|gif|webp|svg|woff|woff2|ttf|otf|css|js|map|json|xml|txt|webmanifest)$/i;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/health" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/manifest.webmanifest" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/");
  const firstSegment = segments[1];

  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const preferredLocale = resolvePreferredLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get("accept-language")
  );

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = pathname === "/" ? `/${preferredLocale}` : `/${preferredLocale}${pathname}`;

  return NextResponse.redirect(redirectUrl, 307);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images|health|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|favicon\\.ico).*)",
  ],
};
