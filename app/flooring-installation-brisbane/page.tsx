import Link from "next/link";
import { flooringInstallationSuburbs } from "@/data/flooringInstallationSuburbs";
import ServiceHero from "@/components/ServiceHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOCTA from "@/components/SEOCTA";
import { siteImages } from "@/data/siteImages";
import ModernGallery from "@/components/ModernGallery";
import type { Metadata } from "next";
import { buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { buildServiceSchema } from "@/lib/business";

const ogTitle = "Flooring Installation Brisbane";
const ogDescription = "Flooring installation in Brisbane with the floor prep included: uplift, grinding and self-levelling, then timber, hybrid, vinyl or laminate laid by the same crew.";
const ogImage = { url: "/installspics/finished/finished-timber-floor-display.jpg", width: 1200, height: 630, alt: "Turner Installs finished timber flooring, Brisbane" };

export const metadata: Metadata = buildPageMetadata({
    title: "Flooring Installation Brisbane",
    description: "Turner Installs installs timber, hybrid, vinyl plank and laminate flooring across Brisbane. Get one quote for old floor removal, subfloor prep and installation.",
    path: "/flooring-installation-brisbane",
    ogTitle,
    ogSubtitle: ogDescription,
});

export default function FlooringInstallationBrisbanePage() {
    return (
        <>
            <Breadcrumbs items={[
                { name: "Home", url: "/" },
                { name: "Flooring Installation Brisbane", url: "/flooring-installation-brisbane" },
            ]} />
            <ServiceHero
                title={
                    <>
                        Flooring Installation <span className="text-yellow-500">Brisbane</span>
                    </>
                }
                subtitle="Premium timber, hybrid, vinyl and laminate flooring across Brisbane, Ipswich, Logan, and Moreton Bay. Oxley-based. 30+ suburbs."
                imagePath="/installspics/finished/brisbane-city-view-flooring.jpg"
                imageAlt="Turner Installs finished flooring project example"
                imageNote="Turner Installs project example"
                label="BRISBANE WIDE"
            />

            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-5">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Brisbane's Local Flooring Installer
                    </h2>
                    <p className="text-slate-700 leading-relaxed mb-6">
                        Turner Installs is based in Oxley with easy access to the Ipswich Motorway, Centenary Highway, and Gateway. Our central location means 30 minutes covers most of Brisbane and Ipswich, with Logan and Moreton Bay (including Narangba) within easy reach. We install timber flooring, hybrid flooring, vinyl plank flooring, and laminate flooring for homeowners across Brisbane, Ipswich, Logan, and Moreton Bay.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                        With 15+ years of experience and three generations of flooring expertise, we bring local knowledge, fast site visits, and a high-end finish to every project. Whether you're in a heritage Queenslander in Paddington or a new build in Springfield, we've got you covered.
                    </p>
                </div>
            </section>

            <section className="py-16 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-5">
                    <h2 className="text-2xl md:text-3xl font-black mb-6">
                        Flooring installation when the floor needs prep first
                    </h2>
                    <p className="text-slate-300 leading-relaxed mb-4">
                        Tiles coming up, an uneven slab, old glue under the carpet, a springy Queenslander subfloor: most
                        Brisbane installs need some preparation before the new floor can go down. We do the uplift, grinding,
                        repairs and self-levelling ourselves, then lay the new floor on the surface we prepared. One quote
                        covers both, and the floor is checked against your product&apos;s installation guide before we start.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/services/floor-preparation" className="rounded-full bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 hover:bg-yellow-300">
                            Floor preparation Brisbane
                        </Link>
                        <Link href="/blog/do-you-need-floor-preparation-before-new-flooring" className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold hover:border-yellow-400 hover:text-yellow-300">
                            Does my floor need prep?
                        </Link>
                        <Link href="/blog/hybrid-flooring-over-tiles-brisbane" className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold hover:border-yellow-400 hover:text-yellow-300">
                            Hybrid over tiles
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-slate-50 border-y border-slate-200">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-3xl font-black mb-4 border-l-8 border-yellow-400 pl-6 text-slate-900 uppercase">
                        Flooring Installation - Brisbane West
                    </h2>
                    <p className="mb-8 pl-6 text-slate-600 max-w-3xl">
                        Based in Oxley, Turner Installs is positioned for fast site visits across Brisbane's western suburbs, Ipswich, Logan, Moreton Bay, and nearby areas. We focus on proper preparation, clean installation, and a high-end finish rather than treating every suburb as a separate sales pitch.
                    </p>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {[
                            ["Brisbane West", "Oxley, Graceville, Sherwood, Chelmer, Corinda, Jindalee, Kenmore and nearby suburbs."],
                            ["Ipswich & Springfield", "Springfield, Springfield Lakes, Redbank Plains and surrounding growth areas."],
                            ["Logan", "Springwood, Daisy Hill and reachable Logan renovation work."],
                            ["Moreton Bay", "North Lakes, Narangba and suitable projects north of Brisbane."],
                        ].map(([title, copy]) => (
                            <div key={title} className="bg-white border border-slate-200 p-5 shadow-sm">
                                <h3 className="text-base font-black text-slate-900 uppercase mb-3">
                                    {title}
                                </h3>
                                <p className="text-sm leading-6 text-slate-600">
                                    {copy}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-5">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Our Services
                    </h2>
                    <ul className="space-y-3 text-slate-700">
                        {[
                            "Timber floor installation",
                            "Hybrid floor installation",
                            "Vinyl plank flooring",
                            "Laminate flooring",
                            "Floor preparation (grinding, levelling)",
                            "Adhesive removal",
                            "Subfloor repair",
                        ].map((s, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="text-yellow-500 mt-1">✓</span>
                                <span>{s}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <ModernGallery
                title="Turner Installs Project Examples"
                description="Finished flooring examples from known Turner Installs projects. Location-specific pages identify projects where the exact location is known."
                images={siteImages.home.transformations}
                limit={4}
            />

            <section className="py-12 bg-white border-t border-slate-200">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-2xl font-black mb-3 border-l-8 border-yellow-400 pl-6 text-slate-900 uppercase">
                        Suburbs We Service
                    </h2>
                    <p className="mb-5 pl-6 text-sm text-slate-600 max-w-3xl">
                        Quick links for flooring installation suburbs across Brisbane, Ipswich, Logan, Moreton Bay, and nearby areas.
                    </p>
                    <div className="pl-6 flex flex-wrap gap-x-4 gap-y-2 text-sm leading-6">
                        {flooringInstallationSuburbs.map((suburb) => (
                            <Link
                                key={suburb.slug}
                                href={`/flooring-installation/${suburb.slug}`}
                                className="text-slate-600 underline-offset-4 hover:text-yellow-700 hover:underline"
                            >
                                {suburb.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <SEOCTA
                title="Brisbane Flooring—Get a Quote"
                subtitle="We're based in Oxley and service 30+ suburbs. Free site visits. No obligation."
                buttonText="Get Brisbane Quote"
            />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: safeJsonLd(buildServiceSchema({
 name: "Flooring Installation Brisbane",
 description: "Timber, hybrid, vinyl plank and laminate flooring installation across Brisbane, with floor preparation and old floor removal. Based in Oxley.",
 url: "/flooring-installation-brisbane",
 areaServed: ["Brisbane", "Ipswich", "Logan"],
 })),
                }}
            />
        </>
    );
}
