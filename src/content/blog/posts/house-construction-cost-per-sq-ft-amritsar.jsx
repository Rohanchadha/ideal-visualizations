import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import ConstructionCostCalculator from '../../../components/ConstructionCostCalculator';
import { whatsappLink } from '../../../config/site';
import {
    AS_OF, TIERS, STAGES, SQFT_PER_MARLA, SQFT_PER_SQYD,
    estimate, estimateCoveredAreaSqft, formatRange,
} from '../amritsarConstructionRates';

// Reviewer notes for Danish (not shown on the page):
// - Confirm the three per-sq-ft tiers against current Slate site quotes.
// - Confirm the allowances in the calculator: boundary wall per running ft,
//   water tanks, PSPCL/MC connections and design fee %.
// - Add local plot-size notes for Green Avenue, Model Town and Majitha Road if
//   you want them; only Ranjit Avenue sizes are sourced below.
// - Swap the illustrative examples for real (anonymised) projects when ready.

const fmt = (n) => n.toLocaleString('en-IN');

const FAQ = [
    {
        q: 'What is the house construction cost per sq ft in Amritsar?',
        a: `As of ${AS_OF}, most houses in Amritsar cost about ₹1,500–3,000 per sq ft of covered area to build, excluding land. A basic finish is about ₹1,500–1,750, a standard finish ₹1,800–2,200 and a premium finish ₹2,300–3,000. Map fees, a boundary wall, water tanks, utility connections and a contingency usually add another 10–30%.`,
    },
    {
        q: 'How much does it cost to build on a 302.5 gaj (10 marla) plot in Amritsar?',
        a: 'An illustrative G+1 house on a 302.5 gaj (10 marla) plot might have around 3,630 sq ft of covered area. At a standard finish that is about ₹65–80 lakh for construction, or roughly ₹74 lakh to ₹1 crore once approvals, design, boundary wall, tanks, connections and contingency are added. Land is extra. The actual covered area depends on your layout and applicable rules.',
    },
    {
        q: 'Do I need map (naksha) approval to build a house in Amritsar?',
        a: 'Yes. Plans for plots inside Municipal Corporation Amritsar limits are approved through the Punjab eNaksha portal. Since a February 2024 amendment to the Punjab Municipal Building Bye-laws, residential plots up to 500 gaj can be approved on self-certification by an empanelled architect or engineer. Plots in Amritsar Development Authority or Improvement Trust schemes follow that authority\'s process, which typically takes around 30 working days.',
    },
    {
        q: 'How long does it take to build a house in Amritsar?',
        a: 'A ground-floor house usually takes 9–12 months on site, a G+1 house 12–18 months and a G+2 house 15–22 months, after the map is approved. Allow 16–20 months from first design meeting to moving in for a G+1 house. Starting between October and December helps you finish the slabs before the July–September monsoon.',
    },
    {
        q: 'What is the difference between a design-only and a turnkey contract?',
        a: 'With design-only, an architect prepares the drawings, structural design and approval submission, and you hire and manage the contractor and buy materials yourself. With a turnkey contract one firm designs and builds for an agreed per-sq-ft rate and specification, and you pay against construction stages. Turnkey costs a little more but moves the coordination and material risk to the contractor.',
    },
    {
        q: 'What is usually not included in a per-sq-ft construction quote?',
        a: 'Commonly excluded: land, map approval fees and labour cess, architect and structural design fees, boundary wall and gate, underground and overhead water tanks, electricity, water and sewer connections, GST on a turnkey contract, wardrobes and loose furniture, appliances, solar panels and landscaping. Ask for the exclusions list in writing before you compare quotes.',
    },
    {
        q: 'Is GST charged on house construction in Punjab?',
        a: 'A pure labour contract for building a single independent house is exempt from GST. A turnkey contract where the contractor supplies both labour and materials is a works contract and is usually charged GST at 18%. Check whether the per-sq-ft rate you are quoted already includes it.',
    },
    {
        q: 'How did Slate Concepts arrive at these construction cost estimates?',
        a: 'These are planning estimates, not quotes. We compared published Amritsar construction guides with reported Punjab material prices and local building rules. Your final cost depends on covered area, specifications, site conditions and what your contractor includes.',
        sources: [
            { label: 'Amritsar construction rates — TrustNivasa', url: 'https://trustnivasa.com/house-construction-amritsar/' },
            { label: 'Amritsar house-cost calculator — Member of Architecture', url: 'https://www.memberofarchitecture.com/home-cost-calculator/amritsar' },
            { label: 'Punjab Urban Planning and Development Building Rules, 2021', url: 'https://indiacode.ecourtsindia.com/rules/the-punjab-urban-planning-and-development-building-rules-2021-27da343d/' },
            { label: 'Punjab brick-price reporting — The Tribune', url: 'https://www.tribuneindia.com/news/punjab/rising-brick-prices-delay-rural-development-works-in-punjab/' },
        ],
    },
];

export const meta = {
    slug: 'house-construction-cost-per-sq-ft-amritsar',
    title: 'House Construction Cost per Sq Ft in Amritsar',
    seoTitle: 'House Construction Cost per Sq Ft in Amritsar (2026) | Slate Concepts',
    description: 'Building a house in Amritsar costs about ₹1,500–3,000 per sq ft (Dec 2026), excluding land. Finish levels, worked examples in gaj, extras and a calculator.',
    keyPoints: [
        `As of ${AS_OF}, building a house in Amritsar costs about ₹1,500–3,000 per sq ft of covered area, excluding land.`,
        'Most family homes with a standard finish cost ₹1,800–2,200 per sq ft.',
        'Approvals, design, boundary wall, water tanks, connections and a contingency usually add another 10–30%.',
        'A G+1 house usually takes 12–18 months on site after the map is approved.',
        'Amritsar is in seismic Zone IV, so the structure needs proper earthquake detailing. It is not the place to cut costs.',
    ],
    quickLinks: [{ label: 'Jump to the cost calculator', href: '#calculator' }],
    related: ['building-plan-approval-amritsar', 'architect-fees-amritsar', 'what-can-you-build-on-your-plot-punjab'],
    date: '2026-12-03',
    updated: '2026-12-08',
    readingTime: 11,
    category: 'Construction Cost',
    keyword: 'house construction cost in Amritsar',
    image: driveImg('10bOYEuxz49caqm2NrErVk09KAyeki204', 1600),
    author: 'Danish',
    faq: FAQ,
};

const EXAMPLES = [
    { title: '151.25 gaj (5 marla), G+1, basic finish', plotSqft: 5 * SQFT_PER_MARLA, floors: 2, tierId: 'basic', who: 'A first home or a house with a ground floor to rent out.' },
    { title: '200 gaj, G+1, standard finish', plotSqft: 200 * SQFT_PER_SQYD, floors: 2, tierId: 'standard', who: 'A typical family kothi in an Improvement Trust or private colony.' },
    { title: '302.5 gaj (10 marla), G+1, standard finish', plotSqft: 10 * SQFT_PER_MARLA, floors: 2, tierId: 'standard', who: 'A joint family home with four or five bedrooms.' },
    { title: '605 gaj (1 kanal), G+1, premium finish', plotSqft: 20 * SQFT_PER_MARLA, floors: 2, tierId: 'premium', who: 'A large kothi with a lawn and a premium specification.' },
].map((ex) => {
    const coveredSqft = estimateCoveredAreaSqft(ex.plotSqft, ex.floors);
    return { ...ex, coveredSqft, result: estimate({ plotSqft: ex.plotSqft, floors: ex.floors, coveredSqft, tierId: ex.tierId }) };
});

const WA_MSG = "Hi Slate Concepts! I read your Amritsar construction cost guide.\nPlot size (gaj):\nLocality:\nFloors:\nFinish level (basic/standard/premium):\nCan you share an estimate?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> as of {AS_OF}, building a house in Amritsar costs about <strong>₹1,500–3,000 per sq ft of covered area</strong>, excluding land. Most family homes with a standard finish land at <strong>₹1,800–2,200 per sq ft</strong>. On top of that, plan for another 10–30% for approvals, design, the boundary wall, water tanks, connections and a contingency, which most per-sq-ft quotes leave out.
            </p>
            <p>
                This guide shows how we got these numbers. It covers what each finish level includes, what pushes the cost up, worked examples for common plot sizes in gaj, and the approval rules in Punjab. The calculator below uses the same numbers.
            </p>

            <h2>Construction cost per sq ft in Amritsar ({AS_OF})</h2>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead>
                    <tr><th>Finish level</th><th>Cost per sq ft</th><th>What you typically get</th></tr>
                </thead>
                <tbody>
                    {TIERS.map((t) => (
                        <tr key={t.id}>
                            <td><strong>{t.name}</strong></td>
                            <td data-label="Cost per sq ft" style={{ whiteSpace: 'nowrap' }}>₹{fmt(t.low)}–{fmt(t.high)}</td>
                            <td data-label="What you typically get">{t.desc}</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>
                These rates are for <strong>covered (built-up) area</strong>: every floor you build, measured to the outside of the walls, plus the stair room on the roof. They cover the structure, masonry, plumbing, electrical work and finishes. They do not include land or the extras listed further down.
            </p>

            <div id="calculator">
                <ConstructionCostCalculator />
            </div>

            <h2>What moves the cost</h2>
            <p>Two houses of the same size in the same colony can differ by 20–30%. These are the main reasons.</p>

            <h3>1. Structure: foundation, frame and slabs (about 40–45%)</h3>
            <p>
                The foundation, columns, beams and slabs are the biggest single block of cost and the part you cannot upgrade later. Amritsar is in <strong>seismic Zone IV</strong> under the BIS earthquake code IS 1893 (Part 1):2016. A 2025 revision that moved it to Zone V was withdrawn in March 2026, so the 2016 zoning applies again. Zone IV still calls for proper ductile detailing as per IS 13920, which adds modestly to the steel and is not something to save money on.
            </p>
            <p>Current material prices that drive this part of the budget:</p>
            <ul>
                <li><strong>Cement:</strong> about ₹330–420 per 50 kg bag, depending on brand and grade.</li>
                <li><strong>TMT steel (Fe 500/500D):</strong> about ₹58–66 per kg at retail.</li>
                <li><strong>Bricks:</strong> about ₹10,500–12,000 per 1,000 in Amritsar (₹10.50–12 a brick). The Tribune reported a market price of ₹10,500 per 1,000 in Amritsar in July 2026, against an official rate of ₹8,200, and prices have kept rising since.</li>
                <li><strong>Sand and gravel:</strong> the government pit-head price is ₹7 per cu ft for sand and ₹9 for gravel. The delivered price in the city is higher once transport is added.</li>
            </ul>

            <h3>2. Finishes (about 25–30%)</h3>
            <p>
                Flooring, doors and windows, kitchen, bathrooms and paint are where the basic, standard and premium tiers really separate. Vitrified tiles versus Italian marble, or aluminium versus UPVC windows, can move the total by several lakh on the same plan. Lock the specification sheet before you sign. It is the most common source of cost overruns.
            </p>

            <h3>3. Plumbing, electrical and waterproofing (about 8–10%)</h3>
            <p>
                Concealed wiring, the number of points, bathroom count, water heaters and roof waterproofing all sit here. Amritsar's groundwater is classed as <strong>over-exploited</strong> by the Central Ground Water Board (160% of safe yield in 2025). Plan for a municipal water connection and proper underground and overhead storage rather than relying on a borewell.
            </p>

            <h3>4. Labour (about 25–30%, spread across every stage)</h3>
            <p>
                Labour is part of every stage above. Punjab's minimum wages from 1 May 2026 are about ₹519 a day for unskilled workers and ₹593 for skilled workers, but site rates are well above that: on our Amritsar sites, masons and skilled trades typically take ₹800–1,000 a day. Work slows around Diwali and the harvest seasons.
            </p>

            <h3>How a typical budget splits by stage</h3>
            <div className="overflow-x-auto"><table>
                <thead><tr><th>Stage</th><th>Share of construction cost</th></tr></thead>
                <tbody>
                    {STAGES.map((s) => <tr key={s.name}><td>{s.name}</td><td>{Math.round(s.share * 100)}%</td></tr>)}
                </tbody>
            </table></div>

            <h2>How big a house can you build on your plot?</h2>
            <p>
                Plot sizes are commonly discussed in <strong>gaj</strong> (square yards), as well as marla or kanal, while builders quote per sq ft of covered area. One gaj is one square yard, or {SQFT_PER_SQYD} sq ft. For this guide, 1 marla = 30.25 gaj = {SQFT_PER_MARLA} sq ft, and 1 kanal = 20 marla = 605 gaj. Marla sizes can vary, so check the measurements on your plot documents. Building rules cap how much of the plot the house can cover, from 70% on small plots down to about 60% on a kanal.
            </p>
            <div className="overflow-x-auto"><table>
                <thead><tr><th>Plot size</th><th>Plot area in sq ft</th><th>Typical G+1 covered area*</th></tr></thead>
                <tbody>
                    {[
                        ['151.25 gaj (5 marla)', 5 * SQFT_PER_MARLA],
                        ['200 gaj', 200 * SQFT_PER_SQYD],
                        ['302.5 gaj (10 marla)', 10 * SQFT_PER_MARLA],
                        ['605 gaj (1 kanal)', 20 * SQFT_PER_MARLA],
                    ].map(([label, sqft]) => (
                        <tr key={label}>
                            <td>{label}</td>
                            <td>{fmt(sqft)} sq ft</td>
                            <td>about {fmt(estimateCoveredAreaSqft(sqft, 2))} sq ft</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p><em>*Two floors built close to the maximum ground coverage in the Punjab Urban Planning and Development Building Rules 2021, plus a stair room. Setbacks, your layout and the bye-laws of your colony can change this.</em></p>

            <h2>Illustrative examples</h2>
            <p>
                These are <strong>worked examples, not past projects</strong>. They use the same assumptions as the calculator, with approvals, design, boundary wall, tanks, connections and a contingency included, and GST not included.
            </p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Example</th><th>Covered area</th><th>Construction cost</th><th>All-in budget</th><th>Time on site</th></tr></thead>
                <tbody>
                    {EXAMPLES.map((ex) => (
                        <tr key={ex.title}>
                            <td><strong>{ex.title}</strong><br /><span style={{ fontSize: '0.875rem', color: '#6B7280' }}>{ex.who}</span></td>
                            <td data-label="Covered area" style={{ whiteSpace: 'nowrap' }}>{fmt(ex.coveredSqft)} sq ft</td>
                            <td data-label="Construction cost" style={{ whiteSpace: 'nowrap' }}>{formatRange(ex.result.base)}</td>
                            <td data-label="All-in budget" style={{ whiteSpace: 'nowrap' }}>{formatRange(ex.result.total)}</td>
                            <td data-label="Time on site" style={{ whiteSpace: 'nowrap' }}>{ex.result.months[0]}–{ex.result.months[1]} months</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>

            <h2>Costs most per-sq-ft quotes leave out</h2>
            <ul>
                <li><strong>Map approval fee and labour cess:</strong> the building application fee is about ₹2.50 per sq ft of covered area, and the 1% labour welfare cess on the assessed construction cost works out to roughly ₹11 per sq ft. Other municipal charges vary by authority and are revised each year.</li>
                <li><strong>Architectural and structural design:</strong> drawings, structural design for seismic Zone IV and the approval submission, if not part of your turnkey rate.</li>
                <li><strong>Boundary wall and main gate</strong></li>
                <li><strong>Underground and overhead water tanks</strong></li>
                <li><strong>Electricity, water and sewer connections</strong> from PSPCL and the Municipal Corporation</li>
                <li><strong>GST:</strong> pure labour contracts for a standalone house are exempt, while turnkey contracts that include materials are usually charged at 18%.</li>
                <li><strong>A 5–10% contingency</strong> for soil surprises, design changes and price movements during a build that lasts more than a year.</li>
            </ul>
            <p>The calculator includes planning allowances for each of these so you can see a realistic all-in number.</p>

            <h2>Cost notes by area</h2>
            <p>The construction rate per sq ft does not change much from colony to colony. What changes is plot size, site access, the approving authority and the finish level buyers expect.</p>
            <ul>
                <li><strong>Ranjit Avenue:</strong> an Amritsar Improvement Trust scheme with plots commonly between 150 and 285 gaj on 30 ft roads. Most new homes here are G+1 kothis at a standard or premium finish. Check whether your block falls under the Improvement Trust or the Municipal Corporation for approvals.</li>
                <li><strong>Green Avenue:</strong> an established residential area where premium specifications are common. Budget towards the upper end of the standard tier or into premium if you want to match neighbouring homes.</li>
                <li><strong>Model Town:</strong> many projects here are rebuilds or extra floors on older houses. Before adding a floor, get the existing structure checked by a structural engineer, because Amritsar is in seismic Zone IV and older houses were often built without earthquake detailing. Demolition and debris removal are extra costs to budget for.</li>
                <li><strong>Majitha Road and newer colonies:</strong> before buying or building, check that the road, water supply and sewer lines have actually reached the plot and that the colony is approved. Extending services or raising a low plot can add lakhs to the budget.</li>
            </ul>

            <h2>When to start and how long it takes</h2>
            <p>
                Once the map is approved, plan for about <strong>9–12 months</strong> on site for a ground-floor house, <strong>12–18 months</strong> for G+1 and <strong>15–22 months</strong> for G+2. For a G+1 house, allow <strong>16–20 months</strong> from the first design meeting to moving in. If you can, start excavation between October and December so that slabs are cast before the July–September monsoon, and avoid plastering in heavy rain.
            </p>

            <section aria-labelledby="construction-cost-faq">
                <h2 id="construction-cost-faq">Frequently asked questions</h2>
                <div className="space-y-3">
                    {FAQ.map((f) => (
                        <details key={f.q} className="group bg-white border border-gray-200 rounded-2xl p-5">
                            <summary className="font-bold text-[#52525B] cursor-pointer list-none flex justify-between items-center gap-4">
                                <span>{f.q}</span>
                                <span aria-hidden="true" className="text-[#F97316] group-open:rotate-45 transition-transform text-2xl leading-none shrink-0">+</span>
                            </summary>
                            <div className="text-[#6B7280] text-sm md:text-base leading-relaxed mt-3">
                                {f.a}
                                {f.sources && (
                                    <ul className="mt-2">
                                        {f.sources.map((source) => (
                                            <li key={source.url}>
                                                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </details>
                    ))}
                </div>
            </section>

            <p>
                These are indicative ranges, not a quote. Soil conditions, your design, brand choices and the season you build in can move the final number.
            </p>

            <h2>Get an estimate for your plot</h2>
            <p>
                Share your plot size in gaj, locality and the finish level you have in mind, and our Amritsar team will reply with a plot-specific estimate. You can also read about our <Link to="/services/architecture-planning">architecture and planning</Link> and <Link to="/services/turnkey-construction">turnkey construction</Link> services, or see our <Link to="/locations/amritsar">work in Amritsar</Link>.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </p>
        </>
    );
}
