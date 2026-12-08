import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostSources, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish (not shown on the page):
// - Add one or two real projects or site visits outside Amritsar city (town,
//   plot size, what was built) in "What we have learned on sites outside the
//   city". Leave it out until it is real.
// - Distances are approximate road distances from central Amritsar; adjust if
//   you know better ones.
// - Confirm the civic-body status of each town on the Punjab Local Government
//   website before publishing (currently from public directories).

const TOWNS = [
    { name: 'Tarn Taran', km: 25, body: 'Municipal council (district headquarters)', note: 'District headquarters, south of Amritsar.' },
    { name: 'Jandiala Guru', km: 20, body: 'Municipal council', note: 'On the GT Road towards Jalandhar.' },
    { name: 'Majitha', km: 20, body: 'Nagar panchayat', note: 'North-east of Amritsar.' },
    { name: 'Ajnala', km: 27, body: 'Municipal council', note: 'North-west of Amritsar, towards the border.' },
    { name: 'Attari', km: 28, body: 'Mostly village panchayat area', note: 'Near the border. Check any area-specific restrictions with the district administration before buying.' },
    { name: 'Rayya', km: 35, body: 'Municipal council', note: 'On the GT Road towards Beas.' },
    { name: 'Beas', km: 40, body: 'Check plot status (largely outside municipal limits)', note: 'On the GT Road near the Beas river.' },
    { name: 'Baba Bakala', km: 45, body: 'Nagar panchayat', note: 'Sub-division headquarters, south-east of Amritsar.' },
    { name: 'Jalandhar', km: 80, body: 'Municipal Corporation, or Jalandhar Development Authority for its schemes', note: 'A separate city; same municipal bye-laws in MC areas.' },
];

const FAQ = [
    {
        q: 'Do you design and build houses outside Amritsar city?',
        a: 'Yes. Slate Concepts is based on Taylor Road, Amritsar, and takes on architecture, interiors and turnkey construction in Tarn Taran, Ajnala, Majitha, Jandiala Guru, Rayya, Beas, Baba Bakala, Attari and Jalandhar. We confirm site visits and execution for each project after seeing the plot and scope.',
    },
    {
        q: 'Which building rules apply in Tarn Taran, Ajnala or Jandiala Guru?',
        a: 'Inside the limits of a municipal council or nagar panchayat, the Punjab Municipal Building Bye-Laws 2018 apply and plans are approved online through eNaksha, the same as in Amritsar. Plots in villages outside municipal limits, on agricultural land or in development-authority schemes follow different rules. Confirm the status of your plot before you design.',
    },
    {
        q: 'Can I build a house on agricultural land in Punjab?',
        a: 'Agricultural land is meant for farming. Building a house on it generally needs a change of land use (CLU) and approval from the competent planning authority, and the rules depend on the location and master plan. Get this confirmed by the district town planner or the development authority before buying land or paying for a design.',
    },
    {
        q: 'Does it cost more to build in a village or small town than in Amritsar?',
        a: 'The rate per sq ft is usually similar, because materials and skilled labour come from the same markets. Costs can go up for transport, a site far from main roads, a low plot that needs filling, a deeper borewell or a longer power line. They can go down if the plot is larger and the layout simpler.',
    },
    {
        q: 'How do you manage a site that is an hour from Amritsar?',
        a: 'We plan site visits around construction stages, keep a site supervisor on site, and share progress photos and videos on WhatsApp after each milestone. Material deliveries are batched to reduce trips. The key is fixing the drawings before work starts so that fewer decisions are left to the site.',
    },
    {
        q: 'Can NRIs build a house on family land in a Punjab village?',
        a: 'NRIs can build on land they already own or inherit. Under FEMA, NRIs cannot buy agricultural land, farmhouses or plantation property, but they can inherit them. Many NRI families build on residential plots or Lal Lakir land in their village. Check the title and land use first. Our NRI guide covers this in detail.',
    },
];

export const meta = {
    slug: 'building-a-house-near-amritsar',
    title: 'Building a House in Towns Around Amritsar: Tarn Taran, Ajnala, Majitha, Jandiala Guru, Beas and More',
    seoTitle: 'Building a House Near Amritsar: Tarn Taran, Ajnala, Majitha & More | Slate Concepts',
    description: 'Building in Tarn Taran, Ajnala, Majitha, Jandiala Guru or Beas? Inside town limits the same bye-laws and eNaksha apply as in Amritsar. Village plots differ.',
    keyPoints: [
        'Inside a municipal council or nagar panchayat, the same 2018 bye-laws and eNaksha approval apply as in Amritsar.',
        'Village Lal Lakir plots and agricultural land follow different rules. Building on farmland generally needs a change of land use first.',
        'Construction rates per sq ft are close to Amritsar\'s. Budget extra for transport, filling low plots, borewells and power lines.',
        'Punjab extracts about 157% of its annual groundwater recharge, so plan for a deeper borewell, storage and rainwater recharge.',
        'Finish complete drawings before work starts, so fewer decisions are left to a site you cannot visit every day.',
    ],
    related: ['building-plan-approval-amritsar', 'nri-guide-building-house-punjab', 'house-construction-cost-per-sq-ft-amritsar'],
    date: '2026-12-31',
    readingTime: 10,
    category: 'Local Guides',
    keyword: 'kothi design in punjab village',
    image: driveImg('1sJJmeSj3CouF9161yIJApf2SuBaxw4HG', 1600),
    imageAlt: 'Elevation design of a modern farmhouse-style kothi with a large lawn, designed by Slate Concepts in Amritsar',
    author: 'Danish',
    faq: FAQ,
};

const SOURCES = [
    { label: 'District Amritsar: blocks, villages and panchayats', url: 'https://amritsar.nic.in/blocks/' },
    { label: 'Punjab Municipal Building Bye-Laws 2018 (apply to all municipal corporations, councils and nagar panchayats)', url: 'https://fasttrack.punjab.gov.in/webportal/uploads/pdffiles/ae7db6f974a9b8bb466ae59290038fc3.pdf' },
    { label: 'Central Ground Water Board: Dynamic ground water resources of Punjab (2024)', url: 'https://cgwb.gov.in/cgwbpnm/public/download/1542' },
    { label: 'India Meteorological Department: Amritsar climate normals', url: 'https://city.imd.gov.in/citywx/extreme/climat.php?id=42182' },
    { label: 'FEMA (Non-debt Instruments) Rules 2019, Schedule III: property by NRIs and OCIs (summary, Deutsche Bank India)', url: 'https://www.deutsche.bank.in/en/nri-banking/non-resident-connect/immovable-property/acquisition-transfer.html' },
];

const WA_MSG = "Hi Slate Concepts! I read your guide on building near Amritsar.\nTown / village:\nPlot size (gaj / kanal):\nInside municipal limits? (yes / no / not sure)\nWhat I want to build:\nCan you visit the site?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> building in a town around Amritsar is much like building in the city if your plot is inside a <strong>municipal council or nagar panchayat</strong>. The same <strong>2018 municipal bye-laws</strong> and <strong>eNaksha</strong> approval apply. The differences are in the plot (often larger, sometimes in a village or on farmland), the services you have to arrange yourself (water, drainage, power), and how the site is supervised from a distance.
            </p>
            <p>
                We are based on Taylor Road in Amritsar and work across Majha and into Doaba. This guide is for families in Tarn Taran, Ajnala, Majitha, Jandiala Guru, Rayya, Beas, Baba Bakala, Attari and Jalandhar, including many building for relatives abroad.
            </p>

            <h2>Towns we cover</h2>
            <p>Distances are approximate road distances from central Amritsar. The civic body decides who approves your plan.</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Town</th><th>About</th><th>Civic body</th><th>Notes</th></tr></thead>
                <tbody>
                    {TOWNS.map((t) => (
                        <tr key={t.name}>
                            <td><strong>{t.name}</strong></td>
                            <td data-label="About" style={{ whiteSpace: 'nowrap' }}>{t.km} km</td>
                            <td data-label="Civic body">{t.body}</td>
                            <td data-label="Notes">{t.note}</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>
                Amritsar district also has rural development blocks such as Ajnala, Attari, Chogawan, Harsha Chhina, Jandiala Guru, Majitha, Rayya, Ramdas, Tarsikka and Verka, with around 750 villages. If your plot is in one of these villages and outside the town's municipal limits, the municipal bye-laws do not apply in the same way.
            </p>

            <h2>Step 1: find out what kind of land you have</h2>
            <p>This decides everything else, so do it before you pay for a design.</p>
            <ul>
                <li><strong>Town plot inside municipal limits.</strong> Same process as Amritsar: drawings by a registered architect, approval on eNaksha under the 2018 bye-laws, self-certification available for residential plots up to 500 gaj. See our <PostLink slug="building-plan-approval-amritsar">approval guide</PostLink>.</li>
                <li><strong>Plot in an approved colony or development-authority scheme.</strong> Follow the scheme's rules and the PUDA Building Rules 2021. Check that the colony is approved before buying.</li>
                <li><strong>Village land inside the Lal Lakir</strong> (the old abadi area of the village). Ownership records here have historically been informal. Punjab's "Mera Ghar Mere Naam" scheme has been issuing property cards for Lal Lakir houses; get one if your property qualifies, as it makes loans and sale easier.</li>
                <li><strong>Agricultural land.</strong> Building a house on farmland generally needs a change of land use and approval from the planning authority. Rules depend on location. Ask the district town planner first.</li>
            </ul>

            <PostFigure
                id="1FOIIiy_XKB0QMLDbf_nl33N5A-ZiV88G"
                alt="Completed three-storey house in Amritsar with wooden gates, balconies and a paved forecourt, built by Slate Concepts on a turnkey contract"
                caption="A house we built on a turnkey contract in Amritsar. The same design and site process applies to projects in nearby towns."
            />

            <h2>Step 2: design for a village or small-town plot</h2>
            <p>Plots outside the city are often larger and families have different needs. Things we plan for:</p>
            <ul>
                <li><strong>Courtyard and verandah.</strong> A traditional Punjabi house was built around a vehda (courtyard). It still works: light, cross-ventilation, a shaded place to sit in summer and a sunny one in winter.</li>
                <li><strong>Separate service entry.</strong> If there is a tractor, cattle or farm storage, give it its own gate and keep it downwind of the house.</li>
                <li><strong>Room for the joint family.</strong> A ground-floor bedroom with an attached toilet for elders, and a first floor that can work as an independent unit.</li>
                <li><strong>Guest and function space.</strong> A large drawing room or covered verandah that can take a gathering, so you do not build a hall you rarely use.</li>
                <li><strong>Orientation.</strong> Keep the main living spaces and lawn on the south or east where possible, shade west-facing walls, and avoid large unshaded west windows.</li>
                <li><strong>A simple, durable elevation.</strong> Dust and monsoon staining are harder on fancy façades away from the city. Use materials that age well and are easy to clean. See our <Link to="/services/elevation-design">elevation design</Link> work.</li>
            </ul>
            <p>
                If your plot is inside town limits, coverage and FAR still apply. Our guide to <PostLink slug="what-can-you-build-on-your-plot-punjab">what you can build on a 100 to 500 gaj plot</PostLink> works them out in gaj.
            </p>

            <h2>Step 3: water, drainage and power</h2>
            <p>Outside city services, you are responsible for more of the basics.</p>
            <ul>
                <li><strong>Groundwater.</strong> The Central Ground Water Board's 2024 assessment puts Punjab's groundwater extraction at about 157% of annual recharge, with 115 of 153 blocks classed as over-exploited. Expect a deeper borewell, and add an overhead tank sized for a few days of use.</li>
                <li><strong>Rainwater.</strong> Amritsar gets about 760 mm of rain a year, most of it in July and August. Rainwater harvesting and a recharge pit help the groundwater and stop water standing around the house.</li>
                <li><strong>Plinth level.</strong> Raise the plinth above the highest flood or road level you have seen, especially on low-lying village plots or near drains and canals.</li>
                <li><strong>Sewage.</strong> Without a sewer line, plan a properly sized septic tank and soak pit, away from the borewell.</li>
                <li><strong>Power.</strong> Apply early to PSPCL for the connection and check the distance to the nearest transformer. Solar panels on a large roof make sense here.</li>
            </ul>

            <h2>Step 4: budget and timeline</h2>
            <p>
                The construction rate per sq ft outside the city is close to Amritsar rates, because cement, steel, bricks and skilled trades come from the same markets. Add for transport, site access and services. Our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">house construction cost guide</PostLink> has current ranges and a calculator.
            </p>
            <p>
                Timelines are similar: about 12–18 months on site for a G+1 house after approval. Starting between October and December lets you finish the slabs before the monsoon.
            </p>

            <h2>Step 5: managing the site from a distance</h2>
            <p>Most of our clients outside the city cannot be on site every day, and many are abroad. What works:</p>
            <ol>
                <li><strong>Complete drawings before work starts,</strong> including electrical, plumbing and door and window details, so fewer decisions are made on site.</li>
                <li><strong>A written specification</strong> with brands and grades for cement, steel, tiles, fittings and wiring.</li>
                <li><strong>Payment linked to stages</strong>, such as plinth, each slab, brickwork, plaster and finishes, not to dates.</li>
                <li><strong>Photo and video updates</strong> at every stage, with checks before concrete is poured.</li>
                <li><strong>One point of contact</strong> responsible for the site.</li>
            </ol>
            <p>
                Building for family from abroad? Read our <PostLink slug="nri-guide-building-house-punjab">NRI guide to building a house in Punjab</PostLink>.
            </p>

            <h2>Jalandhar</h2>
            <p>
                Jalandhar is a separate city with its own Municipal Corporation, so the 2018 bye-laws and eNaksha approval apply there too. Jalandhar Development Authority schemes follow the PUDA rules. We take on Jalandhar projects case by case after a site visit.
            </p>

            <PostFaq id="towns-faq" items={FAQ} />

            <h2>Talk to us about your plot</h2>
            <p>
                Send us the town or village, plot size and whether the plot is inside municipal limits. We will tell you what applies and whether we can visit the site. Read about our <Link to="/services/turnkey-construction">turnkey construction</Link> and <Link to="/services/architecture-planning">architecture and planning</Link> services, or see our <Link to="/locations/amritsar">Amritsar page</Link>.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Send your plot details on WhatsApp</a>
            </p>

            <PostSources items={SOURCES} checked="3 December 2026" />
        </>
    );
}
