/**
 * i18n routing configuration for next-intl
 * Defines supported locales and the default locale
 */
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'am'],
  defaultLocale: 'en',
  // Prefix strategy: always add locale prefix in URL (/en, /am)
  localePrefix: 'as-needed', // default locale (en) has no prefix, /am for Amharic
});
