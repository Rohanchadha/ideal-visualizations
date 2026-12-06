import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostSources, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish (not shown on the page):
// - Add one line from your own experience of a recent eNaksha submission in
//   Amritsar (how long the self-certified sanction actually took).
// - If you have a recent MC Amritsar fee receipt, replace the "about ₹2.50 per
//   sq ft" estimate with the actual heads and amounts (fees change by order).
// - Confirm whether Slate is empanelled for self-certification with MC
//   Amritsar; if yes, say so in the "How we help" section.

const FAQ = [
    {
        q: 'Do I need map approval to build a house in Amritsar?',
        a: 'Yes. Any new house, extra floor or structural addition inside municipal limits needs a sanctioned building plan before work starts. Inside Municipal Corporation Amritsar and the municipal councils and nagar panchayats of nearby towns, plans are submitted online on the Punjab eNaksha portal. Plots in Amritsar Development Authority (ADA) or PUDA-approved schemes go to that authority. Minor repairs, plastering, flooring and painting do not need a sanction.',
    },
    {
        q: 'Which building rules apply in Amritsar in 2026?',
        a: 'The Punjab Municipal Building Bye-Laws 2018 apply in municipal areas, and the Punjab Urban Planning and Development Building Rules 2021 apply in development-authority schemes. The Punjab Unified Building Rules 2025, notified in December 2025, were withdrawn on 27 April 2026, and the older rules were revived. Articles that quote the 2025 Unified Rules are out of date.',
    },
    {
        q: 'What is self-certification of building plans in Punjab?',
        a: 'For residential plots up to 500 sq yd (gaj) in municipal areas, an architect empanelled with the local body can certify that your plans follow the bye-laws and submit them on eNaksha for a deemed sanction, without waiting for a full scrutiny by the municipal town planning staff. The trade-off is strict: the drawings must be final working drawings, no changes are allowed at site, and the architect reports at excavation, plinth (DPC), roof and completion stages.',
    },
    {
        q: 'How long does building plan approval take in Amritsar?',
        a: 'With self-certification the plan is sanctioned as soon as the application and fees are accepted, although preparing correct drawings and documents usually takes two to four weeks. Under the normal route the bye-laws give the authority 30 days to decide. Delays usually come from title or colony-approval issues, not from the drawings.',
    },
    {
        q: 'How much is the map approval fee in Amritsar?',
        a: 'Fees are fixed by the Government and the municipal body and are revised from time to time. As a rough planning figure the building application fee works out to about ₹2.50 per sq ft of covered area, and the labour welfare cess is 1% of the construction cost. Extra charges apply for things like unapproved colonies, change of land use or a revised plan. eNaksha shows the exact amount before you pay.',
    },
    {
        q: 'How long is a sanctioned building plan valid in Punjab?',
        a: 'Under the 2018 municipal bye-laws a building permit for a house is valid for three years from the date of sanction (two years for additions and alterations). If construction is not complete in that time, the sanction has to be revalidated before it expires.',
    },
    {
        q: 'What happens if I build without approval or change the plan at site?',
        a: 'Unsanctioned or deviating construction can be sealed, compounded with a penalty if the deviation is compoundable, or demolished if it is not. You may also struggle to get a completion certificate, permanent water and sewer connections, a home loan or a clean sale later. Under self-certification no changes are allowed at site, so finalise the design before applying.',
    },
];

export const meta = {
    slug: 'building-plan-approval-amritsar',
    title: 'Building Plan (Naksha) Approval in Amritsar: eNaksha, Documents, Fees and Timelines',
    seoTitle: 'Building Plan Approval in Amritsar (2026): eNaksha Guide | Slate Concepts',
    description: 'In Amritsar, house plans are approved online on eNaksha under the 2018 bye-laws, and plots up to 500 gaj can be self-certified. Documents, fees and timelines.',
    keyPoints: [
        'Inside MC Amritsar and nearby municipal towns, house plans are approved online on the Punjab eNaksha portal under the Punjab Municipal Building Bye-Laws 2018.',
        'The Punjab Unified Building Rules 2025 were withdrawn on 27 April 2026. Advice based on them is out of date.',
        'Residential plots up to 500 gaj can be approved through self-certification by an empanelled architect, with no changes allowed at site.',
        'Budget about ₹2.50 per sq ft of covered area as the application fee, plus a 1% labour welfare cess on the construction cost.',
        'A sanction for a new house is valid for three years. Title and colony-approval problems cause more delays than drawings do.',
    ],
    related: ['what-can-you-build-on-your-plot-punjab', 'architect-fees-amritsar', 'house-construction-cost-per-sq-ft-amritsar'],
    date: '2026-12-10',
    readingTime: 10,
    category: 'Approvals',
    keyword: 'building plan approval Amritsar',
    image: driveImg('1HpV264pe9XppKx7UK45IbovASiYQV4KH', 1600),
    imageAlt: 'Rendered ground floor plan of a residential house in Amritsar showing rooms, courtyard, lawn and two parking spaces',
    author: 'Danish',
    faq: FAQ,
};

const SOURCES = [
    { label: 'Punjab Municipal Building Bye-Laws 2018 (Department of Local Government)', url: 'https://fasttrack.punjab.gov.in/webportal/uploads/pdffiles/ae7db6f974a9b8bb466ae59290038fc3.pdf' },
    { label: 'Punjab Government Gazette, 27 April 2026: withdrawal of the Punjab Unified Building Rules 2025', url: 'https://archive.org/details/in.gazette.punjabdsa.2026-04-27.91021' },
    { label: 'Punjab eNaksha online building plan approval portal', url: 'https://enaksha.lgpunjab.gov.in/' },
    { label: 'Hindustan Times (29 Feb 2024): self-certification of residential building plans up to 500 sq yd', url: 'https://www.hindustantimes.com/cities/chandigarh-news/selfcertification-of-residential-building-plans-introduced-in-ludhiana-101709229697435.html' },
    { label: 'Punjab Urban Planning and Development Building Rules 2021', url: 'https://indiacode.ecourtsindia.com/rules/the-punjab-urban-planning-and-development-building-rules-2021-27da343d/' },
];

const WA_MSG = "Hi Slate Concepts! I read your guide on building plan approval in Amritsar.\nPlot size (gaj):\nLocality / town:\nColony type (MC / Improvement Trust / ADA / village):\nCan you help with the drawings and approval?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> if your plot is inside Municipal Corporation Amritsar or the municipal limits of a nearby town such as Tarn Taran, Ajnala, Majitha, Jandiala Guru or Rayya, your house plan is approved online on the <strong>Punjab eNaksha portal</strong> under the <strong>Punjab Municipal Building Bye-Laws 2018</strong>. Residential plots up to 500 gaj can be approved quickly through <strong>self-certification by an empanelled architect</strong>. Plots in Amritsar Development Authority or PUDA-approved schemes follow the <strong>PUDA Building Rules 2021</strong> instead.
            </p>
            <p>
                This guide covers who approves your plan, which rules apply after the 2026 changes, the self-certification route, the documents you need, approximate fees, timelines and the mistakes that most often hold up a sanction. It is written for people building their own house, not for developers.
            </p>

            <h2>First, a 2026 update: the Unified Building Rules were withdrawn</h2>
            <p>
                In December 2025 Punjab notified the <strong>Punjab Unified Building Rules 2025</strong>, meant to replace the separate municipal bye-laws and development-authority rules with one code. On <strong>27 April 2026</strong> the Housing and Urban Development Department withdrew them by Gazette notification. The same notification revived the <strong>Punjab Urban Planning and Development Building Rules 2021</strong> and the <strong>Punjab Municipal Building Bye-Laws 2018</strong> "as if the said Unified Building Rules, 2025 had never been notified".
            </p>
            <p>
                Many websites, videos and even some contractors still quote figures from the withdrawn 2025 rules, such as stilt + 4 floors or specific heights. If someone quotes those rules for a house in Amritsar, ask them to check again.
            </p>

            <h2>Who approves your building plan?</h2>
            <p>The approving authority depends on where your plot sits, not on how big the house is.</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Where your plot is</th><th>Who approves</th><th>Rules that apply</th></tr></thead>
                <tbody>
                    <tr><td><strong>Inside Municipal Corporation Amritsar</strong> (most of the city, including Model Town, Green Avenue and Majitha Road colonies)</td><td data-label="Who approves">Municipal Corporation, through eNaksha</td><td data-label="Rules">Municipal Building Bye-Laws 2018</td></tr>
                    <tr><td><strong>Amritsar Improvement Trust schemes</strong> (for example Ranjit Avenue)</td><td data-label="Who approves">Improvement Trust, through eNaksha</td><td data-label="Rules">Bye-laws 2018 and the scheme's own conditions</td></tr>
                    <tr><td><strong>Nearby towns</strong> with a municipal council or nagar panchayat (Tarn Taran, Ajnala, Majitha, Jandiala Guru, Rayya, Baba Bakala, Ramdas and others)</td><td data-label="Who approves">The council or nagar panchayat, through eNaksha</td><td data-label="Rules">Municipal Building Bye-Laws 2018</td></tr>
                    <tr><td><strong>ADA or PUDA-approved colonies</strong> and urban estates</td><td data-label="Who approves">Amritsar Development Authority / PUDA</td><td data-label="Rules">PUDA Building Rules 2021 and the scheme zoning plan</td></tr>
                    <tr><td><strong>Villages and agricultural land</strong> outside municipal limits</td><td data-label="Who approves">Depends on location; agricultural land may need change of land use (CLU) first</td><td data-label="Rules">Check with the district town planner before you design</td></tr>
                    <tr><td><strong>Amritsar Cantonment</strong></td><td data-label="Who approves">Cantonment Board</td><td data-label="Rules">Cantonment building bye-laws</td></tr>
                </tbody>
            </table></div>
            <p>
                The 2018 bye-laws state that they apply to all Municipal Corporations, Municipal Councils and Nagar Panchayats in Punjab. So the same basic rules cover a house in Amritsar city and one inside the municipal limits of Tarn Taran or Ajnala. What differs is the master plan, the colony's approval status and local fees. Building in a town around Amritsar? Our guide to <PostLink slug="building-a-house-near-amritsar">building a house in towns near Amritsar</PostLink> covers village and Lal Lakir plots separately.
            </p>

            <PostFigure
                id="1jN6-PaCqMaF19_jlJQObS7kZ_hMBGQiu"
                alt="Colour-rendered floor plan of a two-unit residential house in Amritsar with bedrooms, kitchens, staircase and front lawn"
                caption="A presentation floor plan from one of our Amritsar residential projects. The approval set is a separate, dimensioned drawing set prepared to the bye-laws."
            />

            <h2>Two routes: self-certification or normal sanction</h2>
            <h3>Route 1: self-certification (most houses up to 500 gaj)</h3>
            <p>
                Clause 3.14.1(b) of the 2018 bye-laws lets an architect <strong>empanelled with the municipal body</strong> certify that a residential plan follows the bye-laws and the master plan. From February 2024 the Department of Local Government extended this on eNaksha to residential plots up to <strong>500 square yards</strong>. Once the application and fees are accepted, the plan is treated as sanctioned. Municipal staff then check the work at site.
            </p>
            <p>What the bye-laws require in return:</p>
            <ul>
                <li><strong>Final working drawings</strong>, with a proof-checked structural design and construction specification.</li>
                <li><strong>No changes at site</strong> during construction. If you are still deciding between layouts, finish that first.</li>
                <li>The architect's name and application number <strong>displayed at site</strong>.</li>
                <li><strong>Progress certificates</strong> from the architect at excavation, plinth (DPC), roof level and completion. After the DPC report you wait 15 days before building further.</li>
                <li>If you change architect mid-way, both you and the architect must inform the authority within seven days.</li>
            </ul>
            <p>
                The empanelled architect carries personal responsibility, and can be penalised for a wrong certificate. Expect a careful architect to say no to things the bye-laws do not allow.
            </p>

            <h3>Route 2: normal sanction</h3>
            <p>
                If your plot or building does not qualify, or you prefer not to use self-certification, the plan goes to the municipal town planning wing for scrutiny and approval by the Commissioner or Executive Officer. The bye-laws allow <strong>30 days</strong> for a decision on planning permission. In practice, time depends on how complete your file is.
            </p>

            <h2>Documents you will usually need</h2>
            <p>The exact list is shown on eNaksha for your application type. For a typical house, keep these ready:</p>
            <ol>
                <li><strong>Ownership proof:</strong> registered sale deed or allotment letter with a site plan of the plot. For leasehold plots, the lessor's no objection certificate.</li>
                <li><strong>Revenue record</strong> (jamabandi / fard) if the authority asks for it, and proof that the colony is approved or regularised.</li>
                <li><strong>No dues certificate</strong> for property tax, water and sewer charges where the authority asks for it.</li>
                <li><strong>Drawings</strong> by a registered architect: location plan, site plan, floor plans, sections, elevations and a services plan.</li>
                <li><strong>Structural design</strong> and a structural stability certificate signed by a structural engineer.</li>
                <li><strong>Owner's identity proof</strong> and photographs of the site.</li>
                <li>An <strong>indemnity bond</strong> if you are building a basement, and an <strong>undertaking for road widening</strong> if the road is to be widened.</li>
                <li>A <strong>land use NOC</strong> if the master plan requires it.</li>
            </ol>
            <p>
                Title problems cause more delay than drawings do. If the plot came through a power of attorney, an unregistered agreement or an unapproved colony, sort that out with a lawyer before you pay for detailed drawings.
            </p>

            <h2>Fees: what to budget</h2>
            <p>
                The bye-laws leave fees to the Government and each municipal body, and they are revised from time to time. As a planning figure, budget about <strong>₹2.50 per sq ft of covered area</strong> as the building application fee, plus the <strong>1% labour welfare cess</strong> on the construction cost. For a 3,000 sq ft G+1 house that is roughly ₹7,500 in application fees plus a cess of about ₹30,000–60,000 (1% of a construction cost of ₹30–60 lakh), depending on how the authority assesses the cost.
            </p>
            <p>You may pay more for an unapproved or regularised colony, a corner or commercial-use plot, change of land use, a revised plan or a delayed completion. eNaksha calculates the exact amount before you pay. Ask your architect for a fee estimate before you commit to the design.</p>
            <p>
                The approval fee is small next to the cost of building. Our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">house construction cost guide for Amritsar</PostLink> lists approval fees with the other costs per-sq-ft quotes leave out.
            </p>

            <h2>Rules your drawings must meet</h2>
            <p>
                Coverage, floor area ratio (FAR), setbacks and height decide how big your house can be. For a residential plot under the 2018 bye-laws, ground coverage ranges from 90% on small plots to 40% on very large ones, and the height limit is 15 m excluding the parapet, water tank and stair room (mumty). Habitable rooms need a 9 ft (2.75 m) clear height and at least 100 sq ft of floor area.
            </p>
            <p>
                We have worked these out plot size by plot size, in gaj, in <PostLink slug="what-can-you-build-on-your-plot-punjab">what you can build on a 100 to 500 gaj plot in Punjab</PostLink>.
            </p>
            <p>A few location checks catch people out:</p>
            <ul>
                <li><strong>Near a protected monument:</strong> within 100 m of a centrally protected monument, new construction is prohibited, and within the next 200 m it needs permission from the National Monuments Authority.</li>
                <li><strong>Old city (core area):</strong> the bye-laws exempt the front setback in the notified core area, but heritage and access conditions can apply around the Golden Temple and walled city.</li>
                <li><strong>Road widening:</strong> if the master plan widens your road, the setback is measured from the future road line.</li>
            </ul>

            <h2>After approval: during and after construction</h2>
            <ol>
                <li><strong>Start within the validity period.</strong> A residential sanction is valid for three years (two years for additions and alterations). Revalidate before it expires if you are not finished.</li>
                <li><strong>Give notice of commencement</strong> and keep the sanctioned plan and permit at site.</li>
                <li><strong>Stage reports:</strong> excavation, DPC, roof and completion, by the supervising architect or engineer.</li>
                <li><strong>Completion certificate:</strong> at the end, the architect submits a completion notice with completion drawings, a structural stability certificate and photographs. Permanent water supply and electricity connections are linked to this certificate.</li>
            </ol>
            <p>
                Keep the completion certificate with your sale deed. Banks and future buyers ask for it.
            </p>

            <h2>Common mistakes that delay approval</h2>
            <ul>
                <li>Designing to a neighbour's house instead of to the bye-laws. Many older houses were built before current rules or without sanction.</li>
                <li>Quoting withdrawn rules (the 2025 Unified Rules) or rules for the wrong authority (PUDA rules for a municipal plot, or the reverse).</li>
                <li>Leaving the design open. Under self-certification, changing a staircase or adding a room at site is a violation.</li>
                <li>Ignoring the colony's status. An unapproved colony can mean extra charges or no sanction at all.</li>
                <li>Hiring someone who is not a registered architect. Only a person registered with the Council of Architecture can use the title "architect", and only empanelled architects can self-certify. You can check registration on the <a href="https://www.coa.gov.in/index.php/ver_arch.php?lang=1" target="_blank" rel="noopener noreferrer">CoA register</a>.</li>
            </ul>
            <p>
                Wondering what an architect charges for drawings and approvals? See our guide to <PostLink slug="architect-fees-amritsar">architect fees in Amritsar</PostLink>.
            </p>

            <PostFaq id="approval-faq" items={FAQ} />

            <h2>How we help</h2>
            <p>
                At Slate Concepts we prepare the design, structural coordination and the approval drawing set, and file it on eNaksha or with the relevant authority. We do this for homes in Amritsar and the surrounding towns. If you also want us to build, the same drawings carry straight into our <Link to="/services/turnkey-construction">turnkey construction</Link> service. Read more about our <Link to="/services/architecture-planning">architecture and planning service</Link> or our <Link to="/locations/amritsar">work in Amritsar</Link>.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Send us your plot details on WhatsApp</a>
            </p>

            <PostSources items={SOURCES} checked="3 December 2026" />
        </>
    );
}
