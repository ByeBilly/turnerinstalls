import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import FAQSchema from "@/components/FAQSchema";

const ogTitle = "Residential Flooring Brisbane";
const ogDescription = "Upgrade your Brisbane home with professional residential flooring, expert preparation and quality installation for renovations and new interiors.";
const ogImageUrl = "/installspics/finished/image6.jpeg";

export const metadata = buildPageMetadata({
    title: ogTitle,
    description: ogDescription,
    path: "/residential",
    ogTitle,
    ogSubtitle: ogDescription,
});

const homeFloors = [
  {
    name: "Timber flooring",
    copy: "Solid and engineered timber bring natural grain and warmth to living areas, hallways and bedrooms, in character homes and new builds alike.",
  },
  {
    name: "Hybrid flooring",
    copy: "A rigid core and a tough wear layer that stand up to kids, pets and everyday spills in open-plan living and kitchens, as long as the floor underneath is flat.",
  },
  {
    name: "Vinyl plank flooring",
    copy: "Direct-stick vinyl plank feels softer and quieter underfoot and is easy to look after. It follows the shape of the floor below, so a smooth, levelled base is essential.",
  },
  {
    name: "Laminate flooring",
    copy: "Hard-wearing and scratch-resistant, a good fit for bedrooms, studies and busy hallways. Laid over a quality underlay with proper expansion gaps for a sharp timber look.",
  },
];

const faqs = [
  {
    question: "Can you remove our old flooring?",
    answer: "Yes. We lift carpet, tiles, slate, vinyl and smoothedge, and take all of it away on our own truck. Nothing goes in your wheelie bins.",
  },
  {
    question: "Which floor works best for a busy family home?",
    answer: "Hybrid, laminate and good vinyl plank all handle kids and pets well. Which one suits you depends on the floor underneath, how much water the area sees and the look you want. We can talk it through at the measure.",
  },
  {
    question: "What causes uneven floors?",
    answer: "Slab settlement, trowel ridges left in the concrete, old tile adhesive, and ageing timber joists all leave dips and high spots. We grind the highs and self-level the lows before laying.",
  },
  {
    question: "Do you install flooring in new builds?",
    answer: "Yes. We work in with your builder's schedule so the floor goes down after the wet trades, plastering and painting are finished.",
  },
  {
    question: "What should we move before you start?",
    answer: "Clear small personal items, breakables and loose belongings from the rooms. Talk to us about heavy furniture when we come to measure.",
  },
];

export default function Residential() {
  return (
    <>
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Residential", url: "/residential" },
      ]} />
      {/* HERO SECTION */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/brisbane_skyline.png"
            alt="Beautiful Residential Flooring"
            fill
            className="object-cover"
            preload
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-white/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-slate-900 rounded-full px-4 py-1.5 mb-6 text-sm uppercase tracking-widest font-bold shadow-sm">
            Home Specialists
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-900 leading-tight">
            Residential Flooring <span className="text-yellow-500">Brisbane</span>
          </h1>
          <p className="text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto mb-10 font-medium">
            Whether you're renovating a single room or building your dream home, we deliver showroom-quality finishes with zero stress.
          </p>
          <div className="flex gap-4 justify-center">
            <CTAButton href="/contact">Get a Quote</CTAButton>
          </div>
        </div>
      </section>

      {/* THE RESIDENTIAL PROMISE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">We treat your home <br />like our own.</h2>
              <div className="space-y-6 text-slate-600 text-lg">
                <p>
                  Inviting tradespeople into your home requires trust. We honor that trust by ensuring our presence is as non-intrusive as possible.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    "We never use your personal bins for waste.",
                    "We use industrial vacuums to leave zero dust.",
                    "We protect your existing walls and skirting.",
                    "We work quietly and respectfully."
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-900 font-medium">
                      <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center text-slate-900 text-sm">✓</div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-lg">
                  <Image src="/installspics/promo/resource_bcHx5yFfMiH6FiD4JYkOpV.png" alt="Living Room" fill className="object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-lg">
                  <Image src="/installspics/promo/resource_aBEkaitrTCk72k87nfv_L8.png" alt="Bedroom Flooring" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TAILORED TO YOUR HOME */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-5 text-slate-700 text-lg leading-relaxed space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Residential flooring built around your home</h2>
          <p>
            Every house has its own layout, its own subfloor history and its own daily routine. We don&apos;t rush
            straight into laying boards. We start with what sits underneath: how flat the slab is, the state of
            the timber subfloor, and what the old floor has left behind.
          </p>
          <p>
            Whether it&apos;s new planks through the living areas of a lived-in family home, fresh bedrooms in Ipswich
            or a whole new build, our Oxley-based crew brings its own trucks, grinding gear and trims, and does the
            uplift, the prep and the installation as one job.
          </p>
        </div>
      </section>

      {/* FLOOR OPTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Flooring options for Brisbane homes</h2>
          <p className="mb-10 max-w-3xl text-slate-600">
            The right floor depends on foot traffic, the subfloor you have now and how much upkeep you want. We
            install four types in homes:
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {homeFloors.map((f) => (
              <div key={f.name} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{f.name}</h3>
                <p className="text-slate-600 leading-relaxed">{f.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RENOVATIONS, NEW BUILDS, PREP */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-5 grid gap-12 md:grid-cols-2">
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <h2 className="text-3xl font-bold text-white">Renovations and new builds</h2>
            <p>
              On flooring renovations in Brisbane we work around existing walls, built-in robes and the rooms you are
              still living in. We lift the old carpet, slate or tiles and sort out floor heights so the new planks meet
              wet-area tiles and outside doors cleanly, trimming doors or undercutting jambs where needed and fitting
              neatly around kitchen cabinets and island benches.
            </p>
            <p>
              On new builds we fit in with the builder&apos;s program, so laying starts once the wet trades, plastering
              and painting are done and fresh skirtings and joinery stay unmarked.
            </p>
          </div>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <h2 className="text-3xl font-bold text-white">Getting the subfloor right first</h2>
            <p>
              A floor is only as good as what holds it up. Even premium planks will creak, gap or bounce over a wavy
              slab or springy joists. So floor preparation is part of every residential job, not an extra.
            </p>
            <p>
              We strip carpet glue, tile adhesive and paint overspray, grind the high spots, patch cracks and damaged
              subfloors, and pour self-levelling compound where it&apos;s needed, so the base meets the flooring
              maker&apos;s requirements and your warranty stays intact.{" "}
              <Link href="/services/floor-preparation" className="font-semibold text-yellow-300 underline underline-offset-4">
                More on floor preparation
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">The Residential Process</h2>
            <p className="text-slate-600">Simple, transparent, and stress-free.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Consultation", desc: "We look at the subfloor, measure the rooms, talk through trims and give you a written, itemised quote." },
              { step: "02", title: "Preparation", desc: "Old floors come up and go on our truck, then the base is ground, repaired and levelled where needed." },
              { step: "03", title: "Installation", desc: "Timber, hybrid, vinyl plank or laminate laid with the right stagger, expansion gaps and clean cuts around frames and cabinets." },
              { step: "04", title: "Handover", desc: "Trims and transitions fitted, a full vacuum, and a final walkthrough together." }
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-5xl font-bold text-slate-100 absolute top-4 right-4 z-0">{item.step}</div>
                <h3 className="text-xl font-bold mb-2 relative z-10 text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-5 text-slate-700 leading-relaxed">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Residential flooring across Brisbane</h2>
          <p>
            From Oxley to Browns Plains and across Brisbane, Ipswich, Logan and Moreton Bay, we bring the same
            prep-first standard to every home.{" "}
            <Link href="/service-areas" className="font-semibold text-yellow-700 underline underline-offset-4">See our service areas</Link>{" "}
            or read about{" "}
            <Link href="/flooring-installation-brisbane" className="font-semibold text-yellow-700 underline underline-offset-4">flooring installation in Brisbane</Link>.
          </p>
        </div>
      </section>

      <FAQSection title="Residential flooring questions" items={faqs} />
      <FAQSchema faqs={faqs} />

      {/* FINAL CTA */}
      <section className="py-24 bg-yellow-400 text-black">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Ready to upgrade your home?</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <CTAButton href="/contact" variant="primary" className="!bg-black !text-white hover:!bg-gray-900 border-none">
              Get a Free Quote
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
