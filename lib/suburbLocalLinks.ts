import { blogPosts } from "@/data/blogPosts";
import { agencyTitleSuburbs } from "@/data/suburbMetaOverrides";
import { suburbs } from "@/data/suburbs";

export interface SuburbLocalLink {
    href: string;
    label: string;
}

/**
 * Links from a suburb's installation page to its location page (when it has
 * one) and to the guides that name the suburb in relatedSuburbs. Suburbs in
 * the agency title trial get none, so the trial pages stay unchanged.
 */
export function getSuburbLocalLinks(slug: string): SuburbLocalLink[] {
    if (agencyTitleSuburbs.has(slug)) return [];

    const locationLinks = suburbs
        .filter((suburb) => suburb.slug === slug)
        .map((suburb) => ({
            href: `/locations/${suburb.region}/${suburb.slug}`,
            label: `Floor preparation and flooring services in ${suburb.name}`,
        }));
    const guideLinks = blogPosts
        .filter((post) => post.relatedSuburbs?.includes(slug))
        .map((post) => ({ href: `/blog/${post.slug}`, label: post.title }));

    return [...locationLinks, ...guideLinks];
}
