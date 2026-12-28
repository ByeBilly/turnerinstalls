import { MetadataRoute } from 'next';
import { floorPreparationSuburbs, suburbs } from '@/data/suburbs';
import { flooringInstallationSuburbs } from '@/data/flooringInstallationSuburbs';
import { blogPosts } from '@/data/blogPosts';
import { BASE_URL } from '@/lib/business';
import { getSuburbLocalLinks } from '@/lib/suburbLocalLinks';

// Dates the page copy or in-page links really changed. Update the matching
// entry in every publish that edits a page; never stamp the build time, and
// never bump pages that did not change, or Google stops trusting lastmod.
const CONTENT_LAST_UPDATED = new Date('2026-10-13'); // pages with no entry below
const INSTALL_SUBURBS_UPDATED = new Date('2026-12-07');
const INSTALL_SUBURBS_LOCAL_LINKS_ADDED = new Date('2026-12-28'); // only suburbs that show them
const FLOOR_PREP_SUBURBS_UPDATED = new Date('2026-10-21');
const PAGE_UPDATED: Record<string, string> = {
    '': '2026-12-24',
    '/blog': '2026-10-21',
    '/flooring-installation-brisbane': '2026-12-07',
    '/residential': '2026-12-07',
    '/locations/gold-coast': '2026-12-24',
    '/locations/sunshine-coast': '2026-12-07',
    '/services/floor-preparation': '2026-12-24',
    '/services/subfloor-repairs': '2026-12-24',
    '/services/concrete-grinding': '2026-12-24',
    '/services/floor-levelling-concrete-grinding': '2026-12-24',
    '/services/adhesive-removal': '2026-12-24',
    '/services/epoxy-removal': '2026-12-24',
    '/services/floor-levelling': '2026-12-24',
    '/services/industrial-surface-prep': '2026-12-24',
    '/services/moisture-barriers': '2026-12-24',
};

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = BASE_URL;

    // 1. Static public pages.
    // AI discovery files are intentionally available at their public URLs,
    // but they are not submitted as page URLs in the XML sitemap.
    const staticPages = [
        '',
        '/about',
        '/contact',
        '/services',
        '/service-areas',
        '/blog',
        '/flooring-installation-brisbane',
        '/residential',
        '/commercial',
        '/reviews',
        '/privacy-policy',
        '/locations/brisbane',
        '/locations/gold-coast',
        '/locations/gympie',
        '/locations/ipswich',
        '/locations/sunshine-coast',
        '/locations/toowoomba',
        '/services/floor-preparation',
        '/services/subfloor-repairs',
        '/services/concrete-grinding',
        '/services/floor-levelling-concrete-grinding',
        '/services/adhesive-removal',
        '/services/epoxy-removal',
        '/services/floor-levelling',
        '/services/industrial-surface-prep',
        '/services/moisture-barriers',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: PAGE_UPDATED[route] ? new Date(PAGE_UPDATED[route]) : CONTENT_LAST_UPDATED,
        changeFrequency: 'monthly' as const,
        priority: route === '' ? 1.0 : 0.8,
    }));

    // 2. Flooring Installation suburb pages (Oxley catchment)
    const flooringInstallationPages = flooringInstallationSuburbs.map((suburb) => ({
        url: `${baseUrl}/flooring-installation/${suburb.slug}`,
        lastModified: getSuburbLocalLinks(suburb.slug).length > 0
            ? INSTALL_SUBURBS_LOCAL_LINKS_ADDED
            : INSTALL_SUBURBS_UPDATED,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    // 3. Blog posts — real per-post date instead of "now", so freshness
    // signals reflect when a post actually last changed.
    const blogPages = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt ?? post.publishedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // 4. Suburb home pages (curated suburbs.ts list only).
    const locationPages = suburbs.map((suburb) => {
        const suburbPath = `/locations/${suburb.region}/${suburb.slug}`;

        return {
            url: `${baseUrl}${suburbPath}`,
            lastModified: CONTENT_LAST_UPDATED,
            changeFrequency: 'weekly' as const,
            priority: 0.9, // High priority for local domination
        };
    });

    // 5. Floor preparation suburb pages — the full merged list (curated
    // suburbs.ts + every flooringInstallationSuburbs entry), since floor prep
    // is offered everywhere flooring installation is.
    const floorPreparationPages = floorPreparationSuburbs.map((suburb) => {
        const suburbPath = `/locations/${suburb.region}/${suburb.slug}`;

        return {
            url: `${baseUrl}${suburbPath}/floor-preparation`,
            lastModified: FLOOR_PREP_SUBURBS_UPDATED,
            changeFrequency: 'weekly' as const,
            priority: 0.9, // High priority for "money keywords"
        };
    });

    return [...staticPages, ...flooringInstallationPages, ...blogPages, ...locationPages, ...floorPreparationPages];
}
