import { notFound } from "next/navigation";
import Link from "next/link";
import {
    flooringInstallationSuburbs,
    getFlooringInstallationSuburb,
} from "@/data/flooringInstallationSuburbs";
import ServiceHero from "@/components/ServiceHero";
import SEOCTA from "@/components/SEOCTA";
import InternalLinks from "@/components/InternalLinks";
import ModernGallery from "@/components/ModernGallery";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSchema from "@/components/FAQSchema";
import FAQSection from "@/components/FAQSection";
import RecentJobs from "@/components/RecentJobs";
import FloorPrepUpliftModule from "@/components/FloorPrepUpliftModule";
import SuburbLogisticsProof from "@/components/SuburbLogisticsProof";
import { getSuburbLocalLinks } from "@/lib/suburbLocalLinks";
import type { Metadata } from "next";
import { agencyTitleSuburbs, suburbMetaDescriptions } from "@/data/suburbMetaOverrides";
import { buildServiceSchema } from "@/lib/business";
import { buildPageMetadata, safeJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
    return flooringInstallationSuburbs.map((suburb) => ({
        suburb: suburb.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ suburb: string }>;
}): Promise<Metadata> {
    const { suburb } = await params;
    const data = getFlooringInstallationSuburb(suburb);
    if (!data) return {};

    // Drop "& Floor Prep" only when the full title (with " | Turner Installs") would pass ~65 characters.
    const fullTitle = `${data.name} Flooring Installation & Floor Prep`;
    const title = agencyTitleSuburbs.has(data.slug)
        ? `Flooring Installation ${data.name}`
        : `${fullTitle} | Turner Installs`.length > 65
            ? `${data.name} Flooring Installation`
            : fullTitle;
    const description = suburbMetaDescriptions[data.slug]
        ?? `Flooring installation in ${data.name} with floor prep by the same crew: uplift, grinding and levelling, then timber, hybrid, vinyl or laminate. Free quote.`;
    return buildPageMetadata({
        title,
        description,
        path: `/flooring-installation/${data.slug}`,
        ogTitle: `${data.name} Flooring Installation`,
        ogSubtitle: `Timber, hybrid, vinyl and laminate flooring with floor prep in ${data.name}.`,
        ogImage: data.recentJobs?.[0]?.image?.src,
    });
}

const services = [
    "Timber floor installation",
    "Hybrid floor installation",
    "Vinyl plank flooring",
    "Laminate flooring",
    "Old flooring uplift and removal",
    "Tile, carpet and adhesive removal",
    "Concrete grinding and floor preparation",
    "Floor levelling before installation",
    "Floor replacements",
    "Renovation flooring upgrades",
];

const projectExampleImages = [
    {
        src: "/installspics/finished/finished-timber-floor-display.jpg",
        alt: "Turner Installs finished timber flooring project example",
        caption: "Turner Installs project example",
    },
    {
        src: "/installspics/finished/finishedfloor.jpg",
        alt: "Turner Installs finished flooring project example",
        caption: "Turner Installs project example",
    },
    {
        src: "/installspics/finished/new-farm-apartment-flooring.jpg",
        alt: "New Farm apartment flooring project by Turner Installs",
        caption: "New Farm project shown",
    },
    {
        src: "/installspics/finished/paddington-queenslander-flooring.jpg",
        alt: "Paddington Queenslander timber flooring project by Turner Installs",
        caption: "Paddington project shown",
    },
    {
        src: "/installspics/finished/the-gap-timber-flooring.jpg",
        alt: "The Gap timber flooring project by Turner Installs",
        caption: "The Gap project shown",
    },
    {
        src: "/images/Timber-Oxley.jpeg",
        alt: "Youngs Crossing timber-look flooring project by Turner Installs",
        caption: "Youngs Crossing project shown",
    },
];

function projectIndex(slug: string) {
    return Array.from(slug).reduce((sum, char) => sum + char.charCodeAt(0), 0) % projectExampleImages.length;
}

function rotatedProjectExamples(slug: string) {
    const start = projectIndex(slug);
    return [
        ...projectExampleImages.slice(start),
        ...projectExampleImages.slice(0, start),
    ];
}

function neutralProjectExamples(slug: string) {
    return rotatedProjectExamples(slug).map((image) => ({
        ...image,
        alt: "Turner Installs finished flooring project example",
        caption: "Finished flooring project example",
    }));
}

export default async function FlooringInstallationSuburbPage({
    params,
}: {
    params: Promise<{ suburb: string }>;
}) {
    const { suburb } = await params;
    const data = getFlooringInstallationSuburb(suburb);

    if (!data) {
        notFound();
    }

    const nearbyLinks = data.nearbySuburbs
        .map((slug) => flooringInstallationSuburbs.find((s) => s.slug === slug))
        .filter(Boolean);
    const localLinks = getSuburbLocalLinks(data.slug);
    const serviceDescription = `Flooring installation in ${data.name} with floor preparation, old floor uplift, adhesive removal, rubbish removal, levelling and clean subfloor handover.`;
    const useRecentJobImages = data.slug !== "spring-hill";
    const recentJobImages = (useRecentJobImages ? (data.recentJobs ?? []) : [])
        .map((job) => job.image)
        .filter((image): image is NonNullable<typeof image> => Boolean(image));
    const fallbackProjectImages = neutralProjectExamples(data.slug);
    const heroProject = recentJobImages[0]
        ? {
            ...recentJobImages[0],
            caption: `${data.name} recent flooring project`,
        }
        : fallbackProjectImages[0];
    // One list drives both the visible FAQ and the FAQPage schema: Google only
    // honours FAQ markup whose questions are actually shown on the page.
    const faqs = [
                {
                    question: `Do you provide flooring installation quotes in ${data.name}?`,
                    answer: `Yes, Turner Installs provides free site measures and detailed quotes for homes and businesses in ${data.name} and surrounding suburbs.`
                },
                {
                    question: `What flooring types do you install in ${data.name}?`,
                    answer: "We specialise in luxury vinyl plank (LVP), hybrid flooring, engineered timber, laminate, and commercial plank installation."
                }
    ];
    const galleryProjects = recentJobImages.length
        ? [
            ...recentJobImages,
            ...fallbackProjectImages,
        ]
        : fallbackProjectImages;

    return (
        <>
            <Breadcrumbs items={[
                { name: "Home", url: "/" },
                { name: "Flooring Installation Brisbane", url: "/flooring-installation-brisbane" },
                { name: data.name, url: `/flooring-installation/${data.slug}` }
            ]} />
            <ServiceHero
                title={data.h1Title || <>Flooring Installation in <span className="text-yellow-500">{data.name}</span></>}
                subtitle={`Premium timber, hybrid, vinyl and laminate flooring for ${data.name} homes. Local installer based near Oxley.`}
                imagePath={heroProject.src}
                imageAlt={heroProject.alt}
                imageNote={heroProject.caption}
                label={`${data.name.toUpperCase()} (${data.postcode})`}
            />

            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-5">
                    <p className="text-lg text-slate-700 leading-relaxed">
                        {data.introParagraph}
                    </p>
                    <p className="mt-6 text-lg text-slate-700 leading-relaxed">
                        If the existing floor in {data.name} needs to come up first, we can handle that
                        before installation: carpet and vinyl uplift, ceramic tile removal, smoothedge
                        and staple removal, adhesive grinding, rubbish removal, levelling and substrate
                        preparation for a cleaner finished floor.
                    </p>
                </div>
            </section>

            <section className="py-16 bg-slate-50 border-y border-slate-200">
                <div className="max-w-3xl mx-auto px-5">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Why {data.name} Homeowners Choose Us
                    </h2>
                    <p className="text-slate-700 leading-relaxed mb-6">
                        {data.localRelevance}
                    </p>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-5">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Flooring, Uplift and Floor Preparation in {data.name}
                    </h2>
                    <ul className="space-y-3 text-slate-700">
                        {services.map((service, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="text-yellow-500 mt-1">✓</span>
                                <span>{service}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <FloorPrepUpliftModule suburbName={data.name} variantKey={data.slug} />

            <SuburbLogisticsProof
                suburbName={data.name}
                regionName="Brisbane"
            />

            <section className="py-16 bg-slate-50 border-y border-slate-200">
                <div className="max-w-3xl mx-auto px-5">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Why Choose a Local Installer
                    </h2>
                    <p className="text-slate-700 leading-relaxed">
                        {data.whyChooseLocal}
                    </p>
                </div>
            </section>

            <ModernGallery
                title="Recent Turner Installs flooring projects"
                description={`Turner Installs flooring examples shown without claiming they are ${data.name} jobs unless the location is verified.`}
                images={galleryProjects}
                limit={4}
            />

            <InternalLinks type="services" />

            {nearbyLinks.length > 0 && (
                <section className="py-12 bg-slate-900 border-t border-white/5">
                    <div className="max-w-4xl mx-auto px-5">
                        <h3 className="text-lg font-bold text-gray-400 mb-4 uppercase tracking-widest">
                            Flooring Installation in Nearby Suburbs
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {nearbyLinks.map((s) =>
                                s ? (
                                    <Link
                                        key={s.slug}
                                        href={`/flooring-installation/${s.slug}`}
                                        className="text-sm text-yellow-400 hover:text-yellow-300 transition-colors border border-yellow-400/30 hover:border-yellow-400/60 px-4 py-2 rounded"
                                    >
                                        {s.name}
                                    </Link>
                                ) : null
                            )}
                        </div>
                    </div>
                </section>
            )}

            {localLinks.length > 0 && (
                <section className="py-12 bg-white border-t border-slate-200">
                    <div className="max-w-4xl mx-auto px-5">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">
                            Local Pages and Guides for {data.name}
                        </h2>
                        <ul className="space-y-3">
                            {localLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-900 font-medium underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-yellow-700"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <RecentJobs suburbName={data.name} jobs={useRecentJobImages ? data.recentJobs : undefined} />

            <FAQSection items={faqs} />

            <SEOCTA
                title={data.ctaText}
                subtitle="Get a free quote from the local flooring experts. Fast response, quality finish."
                buttonText={`Get ${data.name} Quote`}
            />

            <FAQSchema faqs={faqs} />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: safeJsonLd(buildServiceSchema({
 name: `Flooring Installation ${data.name}`,
 description: serviceDescription,
 url: `/flooring-installation/${data.slug}`,
 areaServed: [`${data.name} ${data.postcode}`],
 })),
                }}
            />
        </>
    );
}
