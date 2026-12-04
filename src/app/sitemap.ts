/**
 * Sitemap — Automatically generated for Siket Solutions.
 * Lists all pages in both English and Amharic for Google indexing.
 * Update lastModified dates when making major content changes.
 */
import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const pages = ['', '/services', '/portfolio', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];

  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    // English
    entries.push({
      url: `${SITE_URL}/en${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'weekly' : 'monthly',
      priority: page === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${SITE_URL}/en${page}`,
          am: `${SITE_URL}/am${page}`,
        },
      },
    });
  }

  return entries;
}
