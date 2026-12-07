/**
 * Hand-written meta descriptions for suburb install pages.
 * Source: Just Digital Marketing SEO worksheet (Sept–Nov 2026 tabs), edited to
 * drop claims Liam has not confirmed yet (free measure, on-site quotes, moisture
 * checks, body corporate handling). Suburbs not listed use the template in
 * app/flooring-installation/[suburb]/page.tsx.
 */
export const suburbMetaDescriptions: Record<string, string> = {
    // Sept 2026
    "south-brisbane":
        "Local specialists installing timber, hybrid, vinyl and laminate flooring in South Brisbane, with uplift and floor prep by the same crew. Request a free quote.",
    "east-brisbane":
        "Quality timber, hybrid, vinyl and laminate flooring installed in East Brisbane by local installers, with floor prep included. Get a free quote today.",
    "norman-park":
        "Local team installing timber, hybrid, vinyl and laminate floors in Norman Park, with floor prep by the same crew. Request a free quote today.",
    "mount-gravatt":
        "Professional installation of timber, hybrid, vinyl and laminate flooring in Mount Gravatt, with uplift, grinding and levelling first. Request a free quote.",
    // Oct 2026
    "kenmore-hills":
        "Local flooring installers in Kenmore Hills. We handle uplift, grinding and levelling, then install timber, hybrid, vinyl or laminate. Get a fast quote.",
    "petrie-terrace":
        "Petrie Terrace flooring installation done right. One crew handles uplift, grinding and levelling, then timber, hybrid, vinyl or laminate. Request a quote.",
    "wavell-heights":
        "Wavell Heights flooring installers who prep and install: uplift, grinding and levelling, then timber, hybrid, vinyl or laminate. Book a quote.",
    "breakfast-creek":
        "Breakfast Creek flooring installation with full prep: uplift, grinding and levelling, then timber, hybrid, vinyl or laminate. Get a local quote.",
    "bridgeman-downs":
        "Bridgeman Downs flooring installers handling prep and install: uplift, grinding and levelling, then timber, hybrid, vinyl or laminate. Ask for a quote.",
    // Nov 2026
    "carina-heights":
        "Replacing flooring in Carina Heights? Turner Installs can lift old tiles, level your concrete slab and lay new hybrid, timber, vinyl plank or laminate flooring.",
    morningside:
        "Renovating a Queenslander or new-build home in Morningside? Turner Installs checks your subfloor before laying timber, hybrid, vinyl plank or laminate flooring.",
    newmarket:
        "Turner Installs assesses timber subfloors in Newmarket's classic homes and prepares the base before installing timber, hybrid, vinyl plank or laminate flooring.",
    "kangaroo-point":
        "Planning new flooring in Kangaroo Point? Turner Installs can remove old flooring, level the slab and lay timber, hybrid, vinyl plank or laminate. Get a quote.",
    "north-lakes":
        "Turner Installs grinds slab high spots and fills low areas in North Lakes homes before laying new timber, hybrid, vinyl plank or laminate flooring. Get a quote.",
    "holland-park-west":
        "Turner Installs reviews the subfloor, lifts old flooring and installs timber, hybrid, vinyl plank or laminate in Holland Park West homes. Request a quote today.",
};

/**
 * Suburbs where we use the agency's title format "Flooring Installation <Suburb>"
 * (Oct + Nov 2026 worksheet). Trial from 2026-12-07: compare GSC clicks and
 * impressions for these pages against the other suburb pages after a week.
 */
export const agencyTitleSuburbs = new Set<string>([
    "kenmore-hills", "petrie-terrace", "wavell-heights", "breakfast-creek", "bridgeman-downs",
    "carina-heights", "morningside", "newmarket", "kangaroo-point", "north-lakes", "holland-park-west",
]);
