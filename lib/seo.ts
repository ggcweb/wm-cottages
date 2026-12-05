import type { Metadata } from 'next';
import { SITE_URL, contact } from '@/lib/site';

interface PageMetaInput {
    /** Path with leading and trailing slash, e.g. `/cabins/`. */
    path: string;
    title: string;
    description: string;
    image: { src: string; width: number; height: number; alt: string };
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/**
 * Metadata for a standalone page. Next replaces (rather than merges) nested
 * objects like `openGraph`, so every page spells out the full set.
 */
export function pageMetadata({ path, title, description, image }: PageMetaInput): Metadata {
    const url = absoluteUrl(path);
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            type: 'website',
            locale: 'en_US',
            siteName: contact.name,
            images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image.src],
        },
    };
}

export interface Crumb {
    name: string;
    path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: crumb.name,
            item: absoluteUrl(crumb.path),
        })),
    };
}
