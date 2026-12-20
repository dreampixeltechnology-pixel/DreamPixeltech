import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/dashboard/', '/checkout'] }],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
