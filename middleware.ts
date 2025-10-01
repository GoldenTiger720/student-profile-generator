import createMiddleware from 'next-intl/middleware';
import { locales } from './i18n/request';

export default createMiddleware({
  locales,
  defaultLocale: 'en',
  localePrefix: 'always'
});

export const config = {
  matcher: ['/', '/(en|pt-BR|zh)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)', '/api/auth/:path*']
};
