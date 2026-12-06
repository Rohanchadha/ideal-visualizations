import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostSources, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish (not shown on the page):
// - Add one real example: plot size, what we built (floors, bedrooms, parking)
//   and how close it came to the permitted coverage/FAR.
// - The bye-law table cross-refers rear setbacks for 100–200 m² plots to
//   "clause 4.13(ii)", which is the industrial clause. Confirm how MC Amritsar
//   applies it and update the wording below if needed.

const SQFT_PER_GAJ = 9;
const SQM_PER_GAJ = 0.836127;
const SQFT_PER_SQM = 10.7639;

// Punjab Municipal Building Bye-Laws 2018, clause 4.4.4 (residential plotted).
const SLABS = [
    { upTo: 100, label: 'Up to 100 m²', cover: 0.9, far: 2.0, front: '1.54 m (about 5 ft)', rear: 'Optional' },
    { upTo: 150, label: '100–150 m²', cover: 0.9, far: 1.9, front: '1.8 m (about 6 ft)', rear: 'As per bye-laws' },
    { upTo: 200, label: '150–200 m²', cover: 0.7, far: 1.75, front: '2.16 m (about 7 ft)', rear: 'As per bye-laws' },
    { upTo: 300, label: '200–300 m²', cover: 0.65, far: 1.65, front: '3.0 m (about 10 ft)', rear: '3.0 m' },
    { upTo: 500, label: '300–500 m²', cover: 0.6, far: 1.5, front: '4.6 m (about 15 ft)', rear: '3.0 m' },
    { upTo: 1000, label: '500–1,000 m²', cover: 0.5, far: 1.5, front: '6.17 m (about 20 ft)', rear: '3.0 m' },
    { upTo: Infinity, label: 'Above 1,000 m²', cover: 0.4, far: 1.25, front: '6.17 m (about 20 ft)', rear: '3.0 m' },
];

const slabFor = (sqm) => SLABS.find((s) => sqm <= s.upTo);
const fmt = (n) => Math.round(n).toLocaleString('en-IN');
const gaj = (sqm) => Math.round(sqm / SQM_PER_GAJ);

const PLOTS = [
    { gaj: 100, note: '' },
    { gaj: 125, note: '' },
    { gaj: 150, note: '5 marla is about 151 gaj' },
    { gaj: 200, note: '' },
    { gaj: 250, note: '' },
    { gaj: 300, note: '10 marla is about 302 gaj' },
    { gaj: 400, note: '' },
    { gaj: 500, note: '' },
    { gaj: 605, note: '1 kanal (20 marla)' },
].map((p) => {
    const sqm = p.gaj * SQM_PER_GAJ;
    const sqft = p.gaj * SQFT_PER_GAJ;
    const s = slabFor(sqm);
    return { ...p, sqm, sqft, slab: s, ground: sqft * s.cover, total: sqft * s.far };
});

const FAQ = [
    {
        q: 'How much of a 200 gaj plot can I cover in Amritsar?',
        a: 'A 200 gaj plot is about 167 m², which falls in the 150–200 m² slab of the Punjab Municipal Building Bye-Laws 2018. You can cover up to 70% of the plot, about 1,260 sq ft on the ground floor, with a total built-up area of up to about 3,150 sq ft (FAR 1.75) across all floors. The front setback is 2.16 m.',
    },
    {
        q: 'How many floors can I build on a house plot in Punjab?',
        a: 'Municipal bye-laws do not fix a number of floors for a house. They limit height to 15 m (excluding parapet, water tank and stair room) and limit the total floor area through FAR. On most plots the FAR runs out before the height does, so a typical result is a ground floor plus one full floor and a partial second floor. Plots in ADA or PUDA schemes follow the PUDA Building Rules 2021 and the scheme zoning plan, which can differ.',
    },
    {
        q: 'What is FAR and how is it different from ground coverage?',
        a: 'Ground coverage is the share of the plot the building may cover on the ground. FAR (floor area ratio) is the total covered area of all floors divided by the plot area. With a 1,800 sq ft plot and FAR 1.75, all floors together can add up to 3,150 sq ft.',
    },
    {
        q: 'Do balconies and the stair room count in covered area?',
        a: 'Under the 2018 municipal bye-laws, open balconies or projections up to 3 ft deep on the first floor or higher are not counted in covered area. Height is measured excluding the parapet, water tank and stair room (mumty). Parking on stilts is not counted towards FAR where stilts are allowed. Your architect should confirm how each element is treated in your drawings.',
    },
    {
        q: 'Do these rules apply in Tarn Taran, Ajnala or Jandiala Guru?',
        a: 'Yes, if the plot is inside the limits of a municipal council or nagar panchayat. The 2018 bye-laws apply to all Municipal Corporations, Councils and Nagar Panchayats in Punjab. Plots in villages outside municipal limits, on agricultural land or in development-authority schemes follow different rules.',
    },
    {
        q: 'How many sq ft is 1 gaj, 1 marla and 1 kanal?',
        a: '1 gaj (square yard) is 9 sq ft or about 0.836 m². In Punjab 1 marla is usually taken as 30.25 gaj (272.25 sq ft) and 1 kanal as 20 marla, which is 605 gaj or 5,445 sq ft. Some older records use different marla values, so check the area in sq ft or m² on your sale deed.',
    },
];

export const meta = {
    slug: 'what-can-you-build-on-your-plot-punjab',
    title: 'What Can You Build on a 100, 150, 200, 250, 300 or 500 Gaj Plot in Punjab?',
    seoTitle: 'What Can You Build on a 100–500 Gaj Plot in Punjab? (2026 Rules) | Slate Concepts',
    description: 'Under Punjab\'s 2018 bye-laws you can cover 60–90% of a 100–500 gaj plot, with FAR of 1.5–2.0 and a 15 m height limit. Worked out in gaj and sq ft.',
    keyPoints: [
        'Ground coverage under the 2018 bye-laws is 90% up to about 179 gaj, 70% up to about 239 gaj, 65% up to about 359 gaj and 60% up to about 598 gaj.',
        'Total covered area on all floors is capped by the floor area ratio (FAR), between 2.0 and 1.5 for these plot sizes.',
        'Height is capped at 15 m, excluding the parapet, water tank and stair room (mumty).',
        'A 200 gaj plot allows about 1,260 sq ft on the ground floor and about 3,150 sq ft across all floors.',
        'Plots in ADA or PUDA schemes follow the PUDA Building Rules 2021 instead, so confirm the authority first.',
    ],
    related: ['building-plan-approval-amritsar', 'house-construction-cost-per-sq-ft-amritsar', 'building-a-house-near-amritsar'],
    date: '2026-12-17',
    readingTime: 9,
    category: 'Planning',
    keyword: '200 gaj house design',
    image: driveImg('1Wow86cMLyz54OXEZG3iVZC-2svF_WJDZ', 1600),
    imageAlt: 'Elevation design for a modern two-storey residential house in Amritsar',
    author: 'Danish',
    faq: FAQ,
};

const SOURCES = [
    { label: 'Punjab Municipal Building Bye-Laws 2018, clause 4.4.4 (residential plotted development)', url: 'https://fasttrack.punjab.gov.in/webportal/uploads/pdffiles/ae7db6f974a9b8bb466ae59290038fc3.pdf' },
    { label: 'Punjab Government Gazette, 27 April 2026: Unified Building Rules 2025 withdrawn, 2018 bye-laws revived', url: 'https://archive.org/details/in.gazette.punjabdsa.2026-04-27.91021' },
    { label: 'Punjab Urban Planning and Development Building Rules 2021 (ADA/PUDA schemes)', url: 'https://indiacode.ecourtsindia.com/rules/the-punjab-urban-planning-and-development-building-rules-2021-27da343d/' },
];

const WA_MSG = "Hi Slate Concepts! I read your guide on what I can build on my plot.\nPlot size (gaj) and dimensions:\nLocality / town:\nRoad facing (N/S/E/W):\nHow many bedrooms do I need:\nCan you suggest a layout?";

export default function Post() {
    const p200 = PLOTS.find((p) => p.gaj === 200);
    return (
        <>
            <p>
                <strong>Short answer:</strong> under the <strong>Punjab Municipal Building Bye-Laws 2018</strong>, which apply in Amritsar and the municipal councils of nearby towns, you can cover <strong>90%</strong> of a plot up to about 179 gaj, <strong>70%</strong> up to about 239 gaj, <strong>65%</strong> up to about 359 gaj and <strong>60%</strong> up to about 598 gaj. Total covered area on all floors is capped by the floor area ratio (FAR), between <strong>2.0 and 1.5</strong> for these sizes, and height is capped at <strong>15 m</strong>.
            </p>
            <p>
                The rules are written in square metres, but plots in Punjab are bought in gaj, marla and kanal. Below we convert everything to gaj and sq ft, show what that means for common plot sizes, and explain the checks that decide the final design.
            </p>

            <h2>The rules in the bye-laws</h2>
            <p>Clause 4.4.4 of the 2018 bye-laws sets these limits for residential plots, by plot area:</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Plot area</th><th>About (gaj)</th><th>Ground coverage</th><th>FAR</th><th>Front setback</th><th>Rear setback</th></tr></thead>
                <tbody>
                    {SLABS.map((s, i) => {
                        const lo = i === 0 ? 0 : SLABS[i - 1].upTo;
                        const range = s.upTo === Infinity ? `above ${fmt(gaj(lo))}` : `${i === 0 ? 'up to' : `${fmt(gaj(lo))}–`}${i === 0 ? ' ' : ''}${fmt(gaj(s.upTo))}`;
                        return (
                            <tr key={s.label}>
                                <td><strong>{s.label}</strong></td>
                                <td data-label="About (gaj)">{range}</td>
                                <td data-label="Ground coverage">{Math.round(s.cover * 100)}%</td>
                                <td data-label="FAR">{s.far.toFixed(2)}</td>
                                <td data-label="Front setback">{s.front}</td>
                                <td data-label="Rear setback">{s.rear}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table></div>
            <p>Other limits that apply to every residential plot:</p>
            <ul>
                <li><strong>Height:</strong> 15 m, not counting the parapet, water tank and stair room (mumty).</li>
                <li><strong>Side setback:</strong> the table lists 1/5 of the building height or 2 m, whichever is more. How it applies to narrow, row-house plots is a question for your architect and the authority.</li>
                <li><strong>Rooms:</strong> habitable rooms need a clear height of 9 ft (2.75 m), at least 100 sq ft of area and one side of at least 8 ft. Ventilation openings must be at least 20% of the floor area.</li>
                <li><strong>Staircase:</strong> at least 2 ft 6 in wide.</li>
                <li><strong>Party walls:</strong> no windows or openings on a wall shared with a neighbour.</li>
                <li><strong>Greenery:</strong> at least 5% of the open space must be planted.</li>
                <li><strong>Parking:</strong> a car porch with a fibreglass roof is allowed in the front courtyard, and two gates are allowed on the front boundary wall.</li>
            </ul>
            <p>
                In April 2026 Punjab withdrew the Unified Building Rules 2025 and revived these bye-laws. If an article quotes "stilt + 4" or other numbers from the 2025 rules for a house plot, it is out of date. Our <PostLink slug="building-plan-approval-amritsar">building plan approval guide</PostLink> explains the change.
            </p>

            <h2>What that means for common plot sizes</h2>
            <p>
                The table below applies those limits to typical plot sizes. "Ground floor" is the maximum footprint; "all floors" is the FAR limit for the total covered area. These are <strong>upper limits</strong>. Setbacks, the shape of the plot and the staircase often bring the real numbers down a little.
            </p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Plot</th><th>Plot area</th><th>Max ground floor</th><th>Max all floors</th><th>Front setback</th></tr></thead>
                <tbody>
                    {PLOTS.map((p) => (
                        <tr key={p.gaj}>
                            <td><strong>{p.gaj} gaj</strong>{p.note && <><br /><span style={{ fontSize: '0.875rem', color: '#6B7280' }}>{p.note}</span></>}</td>
                            <td data-label="Plot area" style={{ whiteSpace: 'nowrap' }}>{fmt(p.sqft)} sq ft ({fmt(p.sqm)} m²)</td>
                            <td data-label="Max ground floor" style={{ whiteSpace: 'nowrap' }}>{fmt(p.ground)} sq ft</td>
                            <td data-label="Max all floors" style={{ whiteSpace: 'nowrap' }}>{fmt(p.total)} sq ft</td>
                            <td data-label="Front setback">{p.slab.front}</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>
                <em>Worked from clause 4.4.4 of the Punjab Municipal Building Bye-Laws 2018 using 1 gaj = 9 sq ft = 0.836 m². Not for plots in ADA/PUDA schemes, villages or agricultural land.</em>
            </p>

            <h3>Example: a 200 gaj plot</h3>
            <p>
                A 200 gaj plot is {fmt(p200.sqft)} sq ft, or about {fmt(p200.sqm)} m². That puts it in the 150–200 m² slab: 70% coverage and FAR 1.75. So:
            </p>
            <ul>
                <li>The ground floor can be up to about <strong>{fmt(p200.ground)} sq ft</strong>.</li>
                <li>All floors together can be up to about <strong>{fmt(p200.total)} sq ft</strong>.</li>
                <li>That is a full ground floor, a full first floor and roughly 630 sq ft more, often used for a second-floor room, a store or a terrace room.</li>
            </ul>
            <p>
                Note the jump between slabs. A 179 gaj plot can cover 90% of its area, while a 180 gaj plot can cover only 70%. If you are choosing between two plots near this line, ask an architect to compare what each allows before you buy.
            </p>

            <PostFigure
                id="1jN6-PaCqMaF19_jlJQObS7kZ_hMBGQiu"
                alt="Colour-rendered floor plan of a residential house in Amritsar with setbacks, front lawn and planting along the boundary"
                caption="Setbacks are not wasted space. Front and rear open areas give light, cross-ventilation, parking and the 5% planting the bye-laws ask for."
            />

            <h2>What fits on each plot size</h2>
            <p>These are typical outcomes we see for family houses. Actual layouts depend on the plot's width, road side and how you want to live.</p>
            <ul>
                <li><strong>100–125 gaj:</strong> narrow plots, often 20–25 ft wide. Expect two bedrooms per floor at most, a single car space in front, and a stair that has to be placed carefully so it does not eat into rooms. A G+1 with a terrace room is common.</li>
                <li><strong>150 gaj (5 marla):</strong> room for a drawing room, kitchen, two bedrooms and one car on the ground floor, with two or three bedrooms above. Coverage is still 90%, so light and ventilation come from a central shaft or courtyard.</li>
                <li><strong>200–250 gaj:</strong> coverage drops to 70% and then 65%. You gain a proper front lawn or parking for two cars, and a three-bedroom-per-floor plan becomes possible.</li>
                <li><strong>300 gaj (10 marla):</strong> the classic Punjab kothi size: a family floor on the ground, independent floor above for a son's family or rent, parking for two or three cars, a lawn.</li>
                <li><strong>400–500 gaj:</strong> 60% coverage with deeper front and rear setbacks. Space for a double-height drawing room, guest suite on the ground floor, servant room and large lawn.</li>
                <li><strong>1 kanal (605 gaj):</strong> 50% coverage and a 20 ft front setback. Most families build two generous floors well below the FAR limit.</li>
            </ul>
            <p>
                Looking at elevations for these sizes? See our <Link to="/services/elevation-design">elevation design service</Link> for front elevation work on these plot sizes.
            </p>

            <h2>Checks before you finalise a design</h2>
            <ol>
                <li><strong>Confirm the authority.</strong> Municipal Corporation, Improvement Trust, council, ADA or PUDA? A plot in an ADA or PUDA scheme follows the PUDA Building Rules 2021 and the scheme zoning plan, which often allow less coverage on small plots.</li>
                <li><strong>Measure the actual plot.</strong> Use the area on your sale deed and a site survey, not the colony brochure. A few feet less width can change the plan.</li>
                <li><strong>Check road widening</strong> in the master plan. Setbacks are measured from the future road line.</li>
                <li><strong>Check the core area.</strong> In the notified old city core, the front setback is exempt.</li>
                <li><strong>Check for protected monuments</strong> within 300 m (100 m prohibited, 200 m regulated).</li>
                <li><strong>Plan the structure early.</strong> Amritsar is in seismic Zone IV under IS 1893:2016. Column positions should be fixed with the structural engineer before the layout is final.</li>
            </ol>

            <h2>From plot rules to budget</h2>
            <p>
                Once you know the covered area, you can estimate the cost. Multiply the area you plan to build by a per-sq-ft rate for the finish you want, then add approvals, design and the other items quotes leave out. Our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">house construction cost guide for Amritsar</PostLink> has a calculator that starts from plot size in gaj.
            </p>

            <PostFaq id="plot-rules-faq" items={FAQ} />

            <h2>Get a plot check</h2>
            <p>
                Send us your plot size, dimensions, locality and the rooms you need. We will tell you what the bye-laws allow on that plot and suggest a starting layout. This is part of our <Link to="/services/architecture-planning">architecture and planning service</Link> for homes in <Link to="/locations/amritsar">Amritsar</Link> and the towns around it.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Send your plot details on WhatsApp</a>
            </p>

            <PostSources items={SOURCES} checked="3 December 2026" />
        </>
    );
}
