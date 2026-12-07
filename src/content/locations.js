// Location landing pages — drives /locations/<slug>.

export const LOCATIONS = [
    {
        slug: 'chandigarh',
        city: 'Chandigarh',
        country: 'India',
        market: 'india',
        title: '3D Rendering in Chandigarh, Mohali & Panchkula | Tricity Studio',
        description: 'Photorealistic 3D rendering for Chandigarh, Mohali and Panchkula architects, designers and developers. Amritsar-based studio; site visits by arrangement.',
        h1: '3D Architectural Rendering in Chandigarh',
        hook: "Chandigarh's tricity (Chandigarh + Mohali + Panchkula) is one of India's most design-aware markets — Le Corbusier's modernist legacy still shapes how buildings are judged here. Modern bungalows in Sectors 8 and 9, mid-rise residential in Mohali Sector 70, and commercial in IT Park all need rendering quality that matches the city's architectural standards.",
        intro: "Chandigarh is our backyard — a 4-hour drive from our Amritsar headquarters. We do regular site visits to Chandigarh, Mohali and Panchkula and have delivered renders, walkthroughs and 360° tours for residential bungalows, commercial buildings and hospitality projects across the tricity.",
        portfolioNote: '[Danish to provide 2–3 tricity projects]',
        availability: 'Site visits to Chandigarh, Mohali and Panchkula on demand. Same-day WhatsApp turnaround for remote work.',
        pricingNote: 'Local pricing for tricity clients — no markup for outstation work.',
        showMap: false,
    },
    {
        slug: 'amritsar',
        city: 'Amritsar',
        country: 'India',
        market: 'india',
        title: 'Home Construction, Renovation & Interiors in Amritsar | Slate Concepts',
        description: 'Visit Slate Concepts on Taylor Road, Amritsar for turnkey home construction, renovation and interiors. Led by CoA-registered architect Danish Seth; open daily.',
        h1: 'Build or Renovate Your Home in Amritsar',
        hook: 'From your first site discussion to an agreed construction or renovation scope, work with our Amritsar team on the home you want to live in.',
        intro: 'Slate Concepts is based on Taylor Road in Amritsar. Our main focus is turnkey home construction, followed by renovation and interiors. Principal Architect Danish Seth is B.Arch-qualified and CoA-registered, with five years of full-time experience across architecture, interiors and visualization. Mansi Seth works across interiors and marketing. Bring your plot location, approximate area and priorities; existing drawings are not required. We agree design, consultant, approval and execution responsibilities for your project before work begins. We also serve homeowners in Ludhiana, with site support confirmed for the agreed scope.',
        portfolioNote: '[Danish to provide 2–3 Amritsar projects]',
        availability: 'Open every day, 10 AM to 7:30 PM IST. Walk-ins are welcome; appointments are preferred. Contact us to discuss studio consultations and site visits for your project.',
        pricingNote: 'Local pricing for Amritsar clients. Turnkey construction quoted after a free site visit.',
        showMap: true,
        nearbyAreas: ['Tarn Taran', 'Jandiala Guru', 'Majitha', 'Ajnala', 'Attari', 'Rayya', 'Beas', 'Baba Bakala', 'Jalandhar'],
        nearbyNote: 'We also design and build homes in the towns and villages around Amritsar. Inside municipal limits the same Punjab building bye-laws and eNaksha approval apply as in the city; we confirm site visits and execution for each project after seeing the plot.',
        relatedBlog: [
            'house-construction-cost-per-sq-ft-amritsar',
            'building-plan-approval-amritsar',
            'what-can-you-build-on-your-plot-punjab',
            'building-a-house-near-amritsar',
            'architect-fees-amritsar',
            'interior-design-cost-amritsar',
            'nri-guide-building-house-punjab',
        ],
    },
];

export const LOCATION_BY_SLUG = Object.fromEntries(LOCATIONS.map((l) => [l.slug, l]));
