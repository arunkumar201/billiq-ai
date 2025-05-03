import { type NextRequest, NextResponse } from 'next/server';

// Define allowed origins (add your frontend and any other trusted domains)
const allowedOrigins = [process.env.NEXT_PUBLIC_WEB_URL || 'http://localhost:3000'];

export function middleware(request: NextRequest) {
  const origin = request.headers.get('origin');
  const isApiRoute = request.nextUrl.pathname.startsWith('/api/');

  if (isApiRoute) {
    const response = NextResponse.next();

    if (origin) {
      if (allowedOrigins.includes(origin)) {
        response.headers.set('Access-Control-Allow-Origin', origin);
      } else {
        if (process.env.NODE_ENV === 'development') {
          response.headers.set('Access-Control-Allow-Origin', origin);
        }
      }
    }

    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, X-CSRF-Token',
    );

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*'],
};
