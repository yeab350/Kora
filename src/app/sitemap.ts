/**
 * Sitemap — Automatically generated for Kora Digital.
 * Lists all pages in both English and Amharic for Google indexing.
 * Update lastModified dates when making major content changes.
 */
import { MetadataRoute } from 'next';

const BASE_URL = 'https://koradigital.et'; // [PLACEHOLDER — update when domain is live]

const pages = ['', '/services', '/portfolio', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    // English (default — no prefix)
    entries.push({
      url: `${BASE_URL}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'weekly' : 'monthly',
      priority: page === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${BASE_URL}${page}`,
          am: `${BASE_URL}/am${page}`,
        },
      },
    });
  }

  return entries;
}
