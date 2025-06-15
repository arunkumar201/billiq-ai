import { betterFetch } from "@better-fetch/fetch";
import type { Session } from "better-auth";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const logger = console;

const PROTECTED_ROUTES = ["/protected", "/dashboard"];
const VERIFICATION_ROUTES = ["/auth/verify-email"];
const AUTH_ROUTES = ["/auth/sign-in", "/auth/sign-up"];

function isRouteMatch(pathname: string, routes: string[]): boolean {
  return routes.some((route) => pathname.startsWith(route));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  try {
    if (!isRouteMatch(pathname, [...PROTECTED_ROUTES, ...VERIFICATION_ROUTES])) {
      return NextResponse.next();
    }

    const { data: session } = await betterFetch<Session>("/api/auth/get-session", {
      baseURL: request.nextUrl.origin,
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
      query: {
        disableCookieCache: true,
      },
    });

    // Verification routes
    if (isRouteMatch(pathname, VERIFICATION_ROUTES)) {
      return NextResponse.next();
    }

    // Auth routes
    if (isRouteMatch(pathname, AUTH_ROUTES)) {
      if (session) {
        logger.info("Redirecting authenticated user to dashboard");
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
      return NextResponse.next();
    }

    // Protected routes
    if (isRouteMatch(pathname, PROTECTED_ROUTES)) {
      if (!session) {
        logger.info("Unauthenticated access to protected route");
        const signInUrl = new URL("/auth/sign-in", request.url);
        signInUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(signInUrl);
      }
      return NextResponse.next();
    }

    return NextResponse.next();
  } catch (error) {
    logger.error("Middleware error", {
      error: error instanceof Error ? error.message : "Unknown error",
      pathname,
    });

    if (!isRouteMatch(pathname, AUTH_ROUTES)) {
      const signInUrl = new URL("/auth/sign-in", request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }

    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/protected/:path*", "/dashboard/:path*", "/api/v1/:path*", "/auth/:path*"],
};
