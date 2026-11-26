/**
 * Locale-aware navigation utilities from next-intl.
 * Import Link, useRouter, usePathname, and redirect from here
 * instead of 'next/link' or 'next/navigation' to get automatic
 * locale prefix handling.
 */
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, useRouter, usePathname, redirect } = createNavigation(routing);
