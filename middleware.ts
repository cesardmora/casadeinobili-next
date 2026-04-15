import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['es', 'en', 'hr'];
const defaultLocale = 'en';

function getLocale(request: NextRequest): string {
  // Check if the pathname already has a locale
  const pathname = request.nextUrl.pathname;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return '';

  // Try to get locale from cookie
  const localeCookie = request.cookies.get('cdn_lang')?.value;
  if (localeCookie && locales.includes(localeCookie)) {
    return localeCookie;
  }

  // Try to get locale from Accept-Language header
  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    for (const lang of acceptLanguage.split(',')) {
      const code = lang.split(';')[0].trim().split('-')[0];
      if (locales.includes(code)) {
        return code;
      }
    }
  }

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const locale = getLocale(request);
  if (!locale) return NextResponse.next();

  // Redirect to locale-prefixed path
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next), assets, and API routes
    '/((?!_next|api|favicon|images|fonts).*)',
  ],
};
