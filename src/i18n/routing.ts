/**
 * i18n routing configuration for next-intl
 * Defines supported locales and the default locale
 */
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'am'],
  defaultLocale: 'en',
  localePrefix: 'always',
});
