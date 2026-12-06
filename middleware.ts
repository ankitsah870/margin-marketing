import { NextResponse, type NextRequest } from "next/server";

/** Aliases of this project named "<something>-v2.vercel.app" show the second site; every other address shows the current site. */
const isV2Host = (host: string) => host.endsWith("-v2.vercel.app");

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const { pathname } = req.nextUrl;

  // On the v2 address, its homepage is the v2 home.
  if (isV2Host(host)) {
    return pathname === "/" ? NextResponse.rewrite(new URL("/v2", req.url)) : undefined;
  }
  // Keep v2 off the main address; locally it stays reachable for previewing.
  if (pathname.startsWith("/v2") && !host.startsWith("localhost")) {
    return NextResponse.redirect(new URL("/", req.url));
  }
}

export const config = { matcher: ["/", "/v2/:path*"] };
