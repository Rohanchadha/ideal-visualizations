import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish / Mansi (not shown on the page):
// - Confirm the three tier rates and what each includes, and whether the
//   per-sq-ft basis is the covered area of the home or only the area being
//   done up. Confirm whether Signature includes the Essential scope.
// - Confirm GST treatment (included or extra) and the payment stages.
// - Replace the illustrative examples with a real, anonymised project when
//   possible.

const TIERS = [
    {
        name: 'Essential',
        rate: 1000,
        scope: 'Doors and windows, flooring and false ceiling.',
        suits: 'A new house or a full renovation where you want the base finishes done well and will add furniture over time.',
    },
    {
        name: 'Signature',
        rate: 1500,
        scope: 'Wall panelling, TV units, beds, sofa and the modular kitchen, in POP, laminates and louvres.',
        suits: 'Most family homes that want a finished, furnished look with durable laminate finishes.',
    },
    {
        name: 'Luxury',
        rate: 2000,
        scope: 'The Signature scope finished in PU or Duco paint, with higher-grade laminates and fabrics.',
        suits: 'Homes where you want painted, seamless finishes and premium fabrics in the main rooms.',
    },
];

const lakh = (n) => `₹${(n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 })} lakh`;

const EXAMPLES = [
    { label: 'Independent floor, 1,200 sq ft (2–3 bedrooms)', area: 1200 },
    { label: 'G+1 house, 2,500 sq ft', area: 2500 },
    { label: 'Large kothi, 4,000 sq ft', area: 4000 },
];

const FAQ = [
    {
        q: 'What does interior design cost per sq ft in Amritsar?',
        a: 'At Slate Concepts, interiors are priced in three levels: Essential at about ₹1,000 per sq ft (doors and windows, flooring, ceiling), Signature at about ₹1,500 per sq ft (adds panelling, TV units, beds, sofa and modular kitchen in laminates) and Luxury at about ₹2,000 per sq ft (the same scope in PU or Duco paint with higher-grade laminates and fabrics). Final prices depend on the design, materials and the area included.',
    },
    {
        q: 'How much does interior design for a 3 BHK cost in Amritsar?',
        a: 'For a 3 BHK of about 1,500 sq ft, the Essential level works out to about ₹15 lakh, Signature about ₹22.5 lakh and Luxury about ₹30 lakh, using our per-sq-ft rates. Doing only some rooms, or only the kitchen and wardrobes, costs less.',
    },
    {
        q: 'Is it cheaper to hire a carpenter directly?',
        a: 'The upfront price can be lower, but you take on the design, material buying, coordination between trades and quality checks yourself. Most of the cost difference comes from material grades and hardware. If you go direct, fix a written specification first: plywood grade, laminate thickness, hardware brand and finish.',
    },
    {
        q: 'How long do home interiors take?',
        a: 'For a full house, plan about 2–3 months for design and 3–5 months on site, depending on scope. Modular kitchens and wardrobes made in a factory are quicker to install, but take a few weeks to manufacture.',
    },
    {
        q: 'What should I check in an interior design quote?',
        a: 'Check the material specification (plywood grade, laminate or paint finish, hardware brand), what each room includes, whether design fees and GST are included, the payment stages, the timeline and the warranty. Two quotes at the same rate can include very different things.',
    },
];

export const meta = {
    slug: 'interior-design-cost-amritsar',
    title: 'Interior Design Cost in Amritsar: Price per Sq Ft and What You Get',
    seoTitle: 'Interior Design Cost in Amritsar (Price per Sq Ft) | Slate Concepts',
    description: 'Our interior prices in Amritsar: about ₹1,000, ₹1,500 or ₹2,000 per sq ft for Essential, Signature and Luxury. What each includes and how to compare quotes.',
    keyPoints: [
        'Slate Concepts interiors are priced at about ₹1,000 (Essential), ₹1,500 (Signature) and ₹2,000 (Luxury) per sq ft.',
        'For a 2,500 sq ft house that is about ₹25 lakh, ₹37.5 lakh or ₹50 lakh.',
        'The levels differ mainly in furniture scope and finish: laminate, or PU and Duco paint.',
        'Plan interiors with the house, so wardrobes, kitchen services and lights are fixed before plastering.',
        'Compare quotes on board grade, finish, hardware brand, GST, timeline and warranty, not only the rate.',
    ],
    related: ['house-construction-cost-per-sq-ft-amritsar', 'architect-fees-amritsar', 'building-a-house-near-amritsar'],
    date: '2027-01-07',
    readingTime: 8,
    category: 'Interiors',
    keyword: 'interior designer in Amritsar with price',
    image: driveImg('1aBcaF9OTygggq61myhahb2wUccr4sT1y', 1600),
    imageAlt: 'Modular kitchen design with a marble-clad island, bar stools, wood-finish cabinets and slatted ceiling, Amritsar',
    author: 'Mansi',
    draft: true,
    faq: FAQ,
};

const WA_MSG = "Hi Slate Concepts! I read your interior design cost guide.\nHome type (flat / floor / kothi):\nArea (sq ft):\nRooms to be done:\nLevel (Essential / Signature / Luxury):\nCan you share an estimate?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> at Slate Concepts, home interiors in Amritsar are priced at about <strong>₹1,000 per sq ft</strong> for our Essential level, <strong>₹1,500 per sq ft</strong> for Signature and <strong>₹2,000 per sq ft</strong> for Luxury. For a 2,500 sq ft house that is about ₹25 lakh, ₹37.5 lakh or ₹50 lakh. What changes between levels is mainly the scope of furniture and the finish: laminate or paint.
            </p>
            <p>
                "Interior designer in Amritsar with price" is a common search, and most studios do not publish prices. Here are ours, what they include, and how to compare quotes from anyone you are considering.
            </p>

            <h2>Our three levels</h2>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Level</th><th>Price per sq ft</th><th>What is included</th><th>Suits</th></tr></thead>
                <tbody>
                    {TIERS.map((t) => (
                        <tr key={t.name}>
                            <td><strong>{t.name}</strong></td>
                            <td data-label="Price per sq ft" style={{ whiteSpace: 'nowrap' }}>about ₹{t.rate.toLocaleString('en-IN')}</td>
                            <td data-label="What is included">{t.scope}</td>
                            <td data-label="Suits">{t.suits}</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>
                Prices are indicative, as of December 2026. We confirm a written estimate after measuring the site and agreeing the design and material list.
            </p>

            <h2>Worked examples</h2>
            <p>Using the rates above across the whole area of the home:</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Home</th>{TIERS.map((t) => <th key={t.name}>{t.name}</th>)}</tr></thead>
                <tbody>
                    {EXAMPLES.map((e) => (
                        <tr key={e.label}>
                            <td><strong>{e.label}</strong></td>
                            {TIERS.map((t) => <td key={t.name} data-label={t.name}>{lakh(e.area * t.rate)}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>
                If you only need certain rooms, such as the kitchen, master bedroom and drawing room, the budget is based on those rooms. Loose furniture from our <Link to="/furniture">furniture collection</Link> can be added separately.
            </p>

            <PostFigure
                id="17S5hsARFXpl0mKo_6C10bdM2k5TRuthJ"
                alt="3D visualisation of a drawing room interior design for an Amritsar home, with sofa seating, wall panelling and ceiling lighting"
                caption="A drawing room design from one of our Amritsar projects. We show 3D views like this before anything is made, so the finish level is agreed up front."
            />

            <h2>What moves the price</h2>
            <h3>Materials</h3>
            <ul>
                <li><strong>Board:</strong> boiling-water-proof (BWP) plywood costs more than commercial plywood or MDF, and is the right choice for kitchens and toilet vanities. HDHMR boards are a stable option for shutters.</li>
                <li><strong>Finish:</strong> laminate is durable and affordable; acrylic gives gloss; PU and Duco paint give a seamless, painted look at a higher cost and need more care.</li>
                <li><strong>Hardware:</strong> hinges, channels, lift-ups and handles make a big difference to how furniture feels after five years. Ask which brand is quoted.</li>
                <li><strong>Stone and tiles:</strong> imported marble and large-format tiles cost more in material and laying.</li>
            </ul>
            <h3>Scope</h3>
            <ul>
                <li>Number of wardrobes and their height (full height to the ceiling costs more but stores much more).</li>
                <li>Kitchen size and layout: straight, L-shaped, U-shaped or with an island.</li>
                <li>Feature walls, panelling and false ceiling design.</li>
                <li>Lighting design, automation and air conditioning.</li>
            </ul>
            <h3>Timing</h3>
            <p>
                Interiors cost less and look better when planned with the house. If wardrobes, kitchen services and ceiling lights are decided before plastering, there is no breaking and patching later. If you are building, read our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">construction cost guide</PostLink> and budget the two together.
            </p>

            <PostFigure
                id="192d2TO7097AqlXdCeqvFmeuKF9m5WyTx"
                alt="3D visualisation of a bedroom interior with upholstered bed, bedside panelling and wardrobe, designed for an Amritsar home"
                caption="Bedroom design for an Amritsar home."
            />

            <h2>Design fee or design-and-execute?</h2>
            <ul>
                <li><strong>Design only:</strong> you get drawings, 3D views and a material list, and hire carpenters and other trades yourself. Lower fee, more of your time, and the quality depends on how closely the work is checked.</li>
                <li><strong>Design and execution (turnkey interiors):</strong> one team designs, makes and installs at an agreed rate per sq ft, with one point of contact. Our rates above are for this. See our <Link to="/services/interior-design">interior design service</Link>.</li>
            </ul>

            <h2>Comparing quotes</h2>
            <p>Before choosing an interior designer in Amritsar, ask each one for:</p>
            <ol>
                <li>A room-by-room scope with dimensions.</li>
                <li>The material specification: board grade, finish, hardware brand.</li>
                <li>3D views of the main rooms before production starts.</li>
                <li>Whether the price includes design, GST, transport and installation.</li>
                <li>A timeline and payment stages tied to delivery.</li>
                <li>A warranty in writing.</li>
                <li>Finished homes you can see, not only renders.</li>
            </ol>

            <PostFaq id="interiors-faq" items={FAQ} />

            <h2>Get an interiors estimate</h2>
            <p>
                Send us your home type, area and the rooms you want done. Our Amritsar team will reply with an estimate at each level. We work in <Link to="/locations/amritsar">Amritsar</Link> and nearby towns, including Tarn Taran, Majitha and Jandiala Guru.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Ask for an interiors estimate on WhatsApp</a>
            </p>
        </>
    );
}
