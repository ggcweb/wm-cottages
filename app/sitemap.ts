import type { MetadataRoute } from 'next';
import { CONTENT_UPDATED, SITE_URL, pages } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date(CONTENT_UPDATED);
    return [
        {
            url: `${SITE_URL}/`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 1,
        },
        ...pages.map((page) => ({
            url: `${SITE_URL}${page.href}`,
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: page.href === '/cabins/' ? 0.9 : 0.8,
        })),
    ];
}
