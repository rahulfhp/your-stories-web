import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Domain-based routing
 *
 * This proxy routes users based on the domain they're accessing:
 * - stories.yourhourapp.com: Shows app pages (/, /bookmarked, /profile, /screentime, /search, /write)
 * - yourhourapp.com: Shows website/info pages (/, /faqs, /blogs, /blog, /privacy-policy)
 */

// Define which pages should be accessible on subdomain vs main domain
const SUBDOMAIN_PAGES = [
  '/',
  '/bookmarked',
  '/profile',
  '/screentime',
  '/search',
  '/write',
];

const MAIN_DOMAIN_PAGES = [
  '/faqs',
  '/blogs',
  '/blog/',
  '/privacy-policy',
];

// Domains that serve app pages (subdomain)
const APP_DOMAINS = ['stories.yourhourapp.com'];

// Domains that serve website pages (main domain equivalent)
const WEBSITE_DOMAINS = ['yourhourapp.com', 'www.yourhourapp.com'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Extract the domain (remove port if present)
  const domain = hostname.split(':')[0];

  // For localhost, allow both (for development)
  const isLocalhost = domain === 'localhost' || domain.startsWith('localhost:') || domain.startsWith('127.0.0.1');

  // Check if it's an app domain (stories subdomain)
  const isAppDomain = !isLocalhost && APP_DOMAINS.some(appDomain => domain === appDomain);

  // Check if it's a website domain (demo subdomain or main domain)
  const isWebsiteDomain = !isLocalhost && WEBSITE_DOMAINS.some(websiteDomain => domain === websiteDomain);

  // Keep the public website URL at / while loading its separate route bundle.
  if (isAppDomain && pathname === '/website-home') {
    return NextResponse.redirect(new URL('/', request.url));
  }
  if (isWebsiteDomain && pathname === '/') {
    const websiteUrl = request.nextUrl.clone();
    websiteUrl.pathname = '/website-home';
    const response = NextResponse.rewrite(websiteUrl);
    response.headers.set('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    return response;
  }

  // If accessing app pages on website domain, redirect to root
  if (isWebsiteDomain) {
    const isAppPage = SUBDOMAIN_PAGES.some(page =>
      pathname === page || pathname.startsWith(page + '/')
    );

    if (isAppPage && pathname !== '/') {
      // Redirect to website home page (root)
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // If accessing website pages on app domain, redirect
  if (isAppDomain) {
    const isWebsitePage = MAIN_DOMAIN_PAGES.some(page =>
      pathname === page || pathname.startsWith(page + '/')
    );

    if (isWebsitePage) {
      // Redirect to app home
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

// Configure which routes should be processed by the proxy
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|ads\\.txt|app-ads\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
