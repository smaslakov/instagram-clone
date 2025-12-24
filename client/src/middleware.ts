import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { validateAccessToken } from '@/api/validateAccessToken';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/_next') || pathname.includes('.')) {
    return NextResponse.next();
  }

  const unprotectedPaths = ['/sign-in', '/sign-up'];
  const isUnprotected = unprotectedPaths.some((path) =>
    pathname.startsWith(path),
  );

  if (isUnprotected) {
    return NextResponse.next();
  }

  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  try {
    const response = await validateAccessToken();
    if (response.status !== 200) {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  } catch (error) {
    console.error('Authentication validation error:', error);
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!sign-in|sign-up).*)'],
};
