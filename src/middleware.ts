import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Paths that don't require authentication
  const publicPaths = ['/api/essl/auth/login', '/api/essl/auth/login-api'];
  
  // Check if the current path is a public path or an internal Next.js path
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));
  const isNextInternalPath = pathname.startsWith('/_next') || pathname.startsWith('/favicon.ico');

  if (isPublicPath || isNextInternalPath) {
    return NextResponse.next();
  }

  // Check for authentication cookie
  const authToken = request.cookies.get('auth_token');

  if (!authToken) {
    // Redirect to login page if not authenticated
    const loginUrl = new URL('/api/essl/auth/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/essl/auth/login (login page)
     * - api/essl/auth/login-api (login logic)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api/essl/auth/login|api/essl/auth/login-api|_next/static|_next/image|favicon.ico).*)',
  ],
};
