import Link from "next/link";
import { flooringInstallationSuburbs } from "@/data/flooringInstallationSuburbs";
import ServiceHero from "@/components/ServiceHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOCTA from "@/components/SEOCTA";
import { siteImages } from "@/data/siteImages";
import ModernGallery from "@/components/ModernGallery";
import FAQSection from "@/components/FAQSection";
import FAQSchema from "@/components/FAQSchema";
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

const floorTypes = [
    {
        name: "Timber flooring",
        copy: "Solid and engineered boards. We plan board direction to suit the light and the room, keep the expansion gaps the product needs, and finish doorways and wet-area edges with clean transitions.",
    },
    {
        name: "Hybrid flooring",
        copy: "Rigid-core planks that click together as a floating floor. The locking joints are sensitive to dips and humps, so the slab or timber base is brought within the maker's flatness limit first.",
    },
    {
        name: "Vinyl plank flooring",
        copy: "Direct-stick vinyl plank (LVP) shows every bump under it. We grind, patch and level the base smooth, then trowel the adhesive and roll the planks for a quiet, solid bond.",
    },
    {
        name: "Laminate flooring",
        copy: "A hard-wearing timber look for busy homes. Laid over the right underlay on a flat base, with expansion room around cabinets and neat scotia or skirting finishes.",
    },
];

const installSteps = [
    { title: "Enquiry and photos", copy: "Send your suburb, the rough floor area and a few photos of the floor you have now, so we understand the job early." },
    { title: "Site measure", copy: "We look at the floor, the levels, access and the trims you will need." },
    { title: "Written quote", copy: "One quote that covers the uplift, the floor prep, the installation and taking the rubbish away." },
    { title: "Floor preparation", copy: "The old floor comes up and the base is ground, patched or self-levelled as needed." },
    { title: "Installation and handover", copy: "We lay the new floor, fit the trims, clean up and walk you through the finished job." },
];

const subfloorChecks = [
    ["Flatness", "High spots, slab undulations and dips beyond what the flooring maker allows."],
    ["Movement", "Bouncy joists, loose sheets and loose fixings in older timber subfloors."],
    ["Contaminants", "Paint overspray, curing compounds and loose debris that stop things bonding."],
    ["Old adhesive", "Carpet glue, tile adhesive and old coatings left on the slab."],
];

const faqs = [
    {
        question: "Do you remove the existing flooring?",
        answer: "Yes. We lift carpet, tiles, slate, vinyl and smoothedge, and take the rubbish away on our own truck.",
    },
    {
        question: "Can new flooring go over tiles?",
        answer: "Sometimes. Hybrid can go over tiles that are flat and firmly bonded, after the lips are ground and the grout lines filled, as long as the doors still clear. Hollow or uneven tiles come up first. Our hybrid-over-tiles guide explains how we decide.",
    },
    {
        question: "How do you handle uneven floors?",
        answer: "We grind down the high spots, patch damaged areas and pour self-levelling compound into the lows, so the floor is within the product's flatness limit before anything is laid.",
    },
    {
        question: "Why does the subfloor matter so much?",
        answer: "Most flooring problems, like clicking joints, gaps between boards or vinyl that shows every dip, come from what is under the floor. The flooring maker's warranty also depends on the base meeting its installation guide.",
    },
    {
        question: "What helps you quote quickly?",
        answer: "Your suburb, the rough floor area in square metres, what is on the floor now, what you want to lay, a few photos and when you would like it done.",
    },
];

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
                        Flooring Installation in <span className="text-yellow-500">Brisbane</span>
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

            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-3xl font-black mb-4 text-slate-900">Flooring we install</h2>
                    <p className="mb-8 max-w-3xl text-slate-600">
                        We match the installation method to the product and the floor underneath it.
                    </p>
                    <div className="grid gap-5 md:grid-cols-2">
                        {floorTypes.map((t) => (
                            <div key={t.name} className="border border-slate-200 p-6">
                                <h3 className="text-lg font-black text-slate-900 mb-2">{t.name}</h3>
                                <p className="text-slate-600 leading-relaxed">{t.copy}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-slate-50 border-y border-slate-200">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-3xl font-black mb-4 text-slate-900">Our flooring installation process</h2>
                    <p className="mb-8 max-w-3xl text-slate-600">
                        One crew from the first message to the handover, so nobody is waiting on another trade.
                    </p>
                    <ol className="grid gap-5 md:grid-cols-5">
                        {installSteps.map((step, i) => (
                            <li key={step.title} className="bg-white border border-slate-200 p-5">
                                <span className="text-sm font-black text-yellow-600">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="mt-1 mb-2 font-black text-slate-900">{step.title}</h3>
                                <p className="text-sm leading-6 text-slate-600">{step.copy}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-5">
                    <h2 className="text-3xl font-black mb-4 text-slate-900">What we check before installing</h2>
                    <p className="mb-6 text-slate-700 leading-relaxed">
                        Skipping the subfloor check is the quickest way to creaking boards, gapping joins or a voided
                        product warranty. Before our Brisbane flooring installers lay anything, we look at:
                    </p>
                    <ul className="space-y-3 text-slate-700">
                        {subfloorChecks.map(([title, copy]) => (
                            <li key={title} className="flex items-start gap-3">
                                <span className="text-yellow-500 mt-1">✓</span>
                                <span><strong className="text-slate-900">{title}:</strong> {copy}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-slate-700 leading-relaxed">
                        When we find problems, our own{" "}
                        <Link href="/services/floor-preparation" className="font-semibold text-yellow-700 underline underline-offset-4">floor preparation</Link>{" "}
                        and{" "}
                        <Link href="/services/concrete-grinding" className="font-semibold text-yellow-700 underline underline-offset-4">concrete grinding</Link>{" "}
                        gear brings the floor back to spec before installation starts.
                    </p>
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

            <FAQSection title="Flooring installation questions" items={faqs} />

            <SEOCTA
                title="Brisbane Flooring—Get a Quote"
                subtitle="We're based in Oxley and service 30+ suburbs. Free site visits. No obligation."
                buttonText="Get Brisbane Quote"
            />

            <FAQSchema faqs={faqs} />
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
