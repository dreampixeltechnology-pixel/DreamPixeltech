import type { MetadataRoute } from 'next';
import type { RowDataPacket } from 'mysql2/promise';
import { dbQuery, isDatabaseConfigured } from '@/lib/db';
import { SITE_CONFIG, TOOL_SHELLS } from '@/lib/site-data';

interface SlugRow extends RowDataPacket {
  slug: string;
  updated_at: Date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/services',
    '/shop',
    '/tools',
    ...TOOL_SHELLS.map((t) => `/tools/${t.slug}`),
    '/apps',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/refund-policy',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === '' || path === '/blog' || path === '/shop' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  if (!isDatabaseConfigured()) return staticRoutes;

  try {
    const [blogs, products] = await Promise.all([
      dbQuery<SlugRow[]>("SELECT slug, updated_at FROM blogs WHERE status = 'published' LIMIT 500"),
      dbQuery<SlugRow[]>("SELECT slug, updated_at FROM products WHERE status = 'published' LIMIT 500"),
    ]);
    return [
      ...staticRoutes,
      ...blogs.map((r) => ({ url: `${baseUrl}/blog/${r.slug}`, lastModified: new Date(r.updated_at), changeFrequency: 'weekly' as const, priority: 0.75 })),
      ...products.map((r) => ({ url: `${baseUrl}/shop/${r.slug}`, lastModified: new Date(r.updated_at), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ];
  } catch {
    return staticRoutes;
  }
}
