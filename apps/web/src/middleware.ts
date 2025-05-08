import type { auth } from "@/lib/auth";
import { betterFetch } from "@better-fetch/fetch";
import { type NextRequest, NextResponse } from "next/server";

type Session = typeof auth.$Infer.Session;

export async function middleware(request: NextRequest) {
  const apiUrl = new URL("/api/auth/get-session", request.nextUrl.origin);

  const { data: session } = await betterFetch<Session>(apiUrl.toString(), {
    headers: {
      cookie: request.headers.get("cookie") || "",
    },
  });

  const isProtectedRoute = ["/protected", "/dashboard"].some((route) =>
    request.nextUrl.pathname.startsWith(route),
  );

  const isVerificationRoute = ["/auth/verify-email"].some((route) =>
    request.nextUrl.pathname.startsWith(route),
  );

  if (isVerificationRoute) {
    return NextResponse.next();
  }

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/protected", "/dashboard", "/api/v1/:path*"],
};
