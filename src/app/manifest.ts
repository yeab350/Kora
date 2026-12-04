/**
 * Web app manifest for Siket Solutions.
 */
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Siket Solutions',
    short_name: 'Siket',
    description: 'Your success, built digitally. Websites, apps, and local SEO in Addis Ababa.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0F2D6B',
    theme_color: '#0F2D6B',
    lang: 'en',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
