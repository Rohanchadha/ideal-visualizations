import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostSources, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish (not shown on the page):
// - Add how Slate charges (percentage, per sq ft, or included in turnkey) in
//   the "How Slate Concepts charges" section. Leave it out rather than guess.
// - Check the stage-wise percentages against the current CoA Conditions of
//   Engagement before publishing.

const lakh = (n) => `₹${(n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 })} lakh`;

const EXAMPLES = [
    { label: '2,000 sq ft G+1, standard finish', area: 2000, rate: 2000 },
    { label: '3,000 sq ft G+1, standard finish', area: 3000, rate: 2200 },
    { label: '4,500 sq ft kothi, premium finish', area: 4500, rate: 2800 },
].map((e) => ({ ...e, cost: e.area * e.rate, fee: e.area * e.rate * 0.075 }));

const STAGES = [
    ['On appointment (retainer)', '5%'],
    ['Concept design approved', '10%'],
    ['Preliminary design and estimate', '20%'],
    ['Drawings submitted for approval', '30%'],
    ['Working drawings and tender documents', '45%'],
    ['Contractor appointed', '55%'],
    ['During construction, in instalments', '55% to 90%'],
    ['Completion and handover', '100%'],
];

const FAQ = [
    {
        q: 'What are architect fees in Amritsar?',
        a: 'For full architectural services on an individual house, the Council of Architecture scale of charges sets 7.5% of the cost of the works. On a house costing ₹60 lakh to build that is ₹4.5 lakh, plus GST. In practice many clients in Amritsar ask for drawings and approvals only, which are usually quoted as a lower lump sum or per sq ft. Compare what each quote includes, not just the price.',
    },
    {
        q: 'What is the CoA fee for an individual house?',
        a: 'The Council of Architecture scale of charges lists 7.5% of the cost of works assigned for an individual house, for comprehensive architectural services. For works costing up to ₹14 lakh, the CoA allows the fee to be negotiated between architect and client. Reimbursable expenses and GST are extra.',
    },
    {
        q: 'Is the architect fee charged on land cost too?',
        a: 'No. The percentage is charged on the cost of the building works the architect designs and supervises, not on the land. Ask your architect how the cost of works will be worked out: from an estimate at the start, revised to the actual cost at the end, is common.',
    },
    {
        q: 'Is GST charged on architect fees?',
        a: 'Yes. Architectural services are taxed under GST, at 18% at the time of writing, if the architect is registered for GST. Ask whether a quote includes GST.',
    },
    {
        q: 'Do I need an architect to get my house map approved in Punjab?',
        a: 'Building plans must be prepared and signed by a competent professional as defined in the building bye-laws. Only an architect empanelled with the local body can use the self-certification route for quick approval of residential plans up to 500 gaj. Anyone offering "architect" services must be registered with the Council of Architecture; you can check on the CoA website.',
    },
    {
        q: 'Can I pay an architect only for the map and not for supervision?',
        a: 'Yes. Partial services are common for houses. You get the drawings and approval set, and manage the contractor yourself. Be clear about who will make site visits, answer contractor questions and check the work. Under self-certification the empanelled architect still has to give stage reports at excavation, plinth, roof and completion.',
    },
];

export const meta = {
    slug: 'architect-fees-amritsar',
    title: 'Architect Fees in Amritsar: What Architects Charge and What You Should Get',
    seoTitle: 'Architect Fees in Amritsar (2026): CoA 7.5% Explained | Slate Concepts',
    description: 'The CoA fee for an individual house is 7.5% of construction cost plus GST: about ₹4.5 lakh on a ₹60 lakh house. What it covers and how to compare quotes.',
    keyPoints: [
        'The Council of Architecture scale sets an architect\'s fee for an individual house at 7.5% of the cost of works, for full services.',
        'On a house costing ₹60 lakh to build, that is about ₹4.5 lakh, plus 18% GST if the architect is GST-registered.',
        'The fee is charged on the cost of the building, never on the land.',
        'Drawings-and-approval-only quotes cost less but cover much less, so compare drawing lists, site visits and revisions.',
        'Check any architect\'s registration on the Council of Architecture website before you hire.',
    ],
    related: ['building-plan-approval-amritsar', 'house-construction-cost-per-sq-ft-amritsar', 'what-can-you-build-on-your-plot-punjab'],
    date: '2026-12-24',
    readingTime: 8,
    category: 'Hiring',
    keyword: 'architect fees in Amritsar',
    image: driveImg('1Xj9fNWlG5R6i6lNxEebeuqbHrTsSvuxN', 1600),
    imageAlt: 'Elevation design of a classical-style white residential house in Amritsar with columns and balconies',
    author: 'Danish',
    faq: FAQ,
};

const SOURCES = [
    { label: 'Council of Architecture: scale of charges for professional fees', url: 'https://coa.gov.in/index1.php?lang=1&level=2&sublinkid=299&lid=86&key=fee' },
    { label: 'Council of Architecture: verify an architect\'s registration', url: 'https://www.coa.gov.in/index.php/ver_arch.php?lang=1' },
    { label: 'Punjab Municipal Building Bye-Laws 2018 (competent professionals, self-certification)', url: 'https://fasttrack.punjab.gov.in/webportal/uploads/pdffiles/ae7db6f974a9b8bb466ae59290038fc3.pdf' },
];

const WA_MSG = "Hi Slate Concepts! I read your guide on architect fees.\nPlot size (gaj):\nLocality / town:\nI need: drawings + approval / full design + supervision / design and build\nCan you share your fee proposal?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> the Council of Architecture (CoA) scale of charges sets an architect's fee for an individual house at <strong>7.5% of the cost of the works</strong>, for full services from concept to completion. For a house that costs ₹60 lakh to build, that is about <strong>₹4.5 lakh plus GST</strong>. Many homeowners in Amritsar hire an architect for <strong>drawings and approval only</strong>, which costs less. Those quotes cover a smaller scope, so check what is included.
            </p>
            <p>
                "Architect fees in Amritsar" is one of the most searched questions about building a house here, and the answers online are rarely clear. This guide explains how fees are worked out, what you should get for them, and how to compare quotes.
            </p>

            <h2>The CoA scale of charges</h2>
            <p>
                The Council of Architecture is the statutory body that registers architects under the Architects Act 1972. It publishes a scale of professional charges. For an <strong>individual house</strong> the fee is <strong>7.5% of the cost of works assigned</strong>. For works costing up to ₹14 lakh, the fee may be negotiated between the architect and the client.
            </p>
            <p>On top of the fee you normally pay:</p>
            <ul>
                <li><strong>GST</strong> on the fee (18% at the time of writing) if the architect is GST-registered.</li>
                <li><strong>Reimbursable expenses</strong> agreed in advance, such as printing, approval fees paid on your behalf and outstation travel.</li>
                <li><strong>Specialist consultants</strong> if they are not part of the architect's scope, for example a soil test.</li>
            </ul>

            <h2>Worked examples</h2>
            <p>These are illustrative, using construction rates from our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">Amritsar construction cost guide</PostLink>.</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>House</th><th>Cost of works</th><th>Fee at 7.5%</th><th>With 18% GST</th></tr></thead>
                <tbody>
                    {EXAMPLES.map((e) => (
                        <tr key={e.label}>
                            <td><strong>{e.label}</strong><br /><span style={{ fontSize: '0.875rem', color: '#6B7280' }}>at ₹{e.rate.toLocaleString('en-IN')} per sq ft</span></td>
                            <td data-label="Cost of works">{lakh(e.cost)}</td>
                            <td data-label="Fee at 7.5%">{lakh(e.fee)}</td>
                            <td data-label="With 18% GST">{lakh(e.fee * 1.18)}</td>
                        </tr>
                    ))}
                </tbody>
            </table></div>
            <p>The fee is worked out on the cost of the building, never on the land.</p>

            <h2>What full architectural services include</h2>
            <p>The 7.5% covers a complete scope. For a house that usually means:</p>
            <ol>
                <li><strong>Brief and site study:</strong> your requirements, plot survey, orientation, the rules that apply.</li>
                <li><strong>Concept design:</strong> layout options and massing, with a rough cost estimate.</li>
                <li><strong>Design development:</strong> final plans, elevations and 3D views; materials.</li>
                <li><strong>Approval drawings:</strong> the drawing set and documents for eNaksha or the development authority.</li>
                <li><strong>Working drawings:</strong> dimensioned plans, sections, door and window schedules, electrical and plumbing layouts, details for stairs, toilets and the kitchen.</li>
                <li><strong>Structural design</strong> through a structural engineer, coordinated with the architecture.</li>
                <li><strong>Tender and contractor selection:</strong> a bill of quantities and help comparing contractors.</li>
                <li><strong>Site supervision:</strong> periodic visits, checking work against drawings, approving bills, stage reports to the authority.</li>
                <li><strong>Completion:</strong> completion drawings and help with the completion certificate.</li>
            </ol>

            <h2>Stage-wise payment</h2>
            <p>Fees are normally paid in stages as work is delivered. The CoA conditions of engagement suggest the following cumulative shares of the total fee:</p>
            <div className="overflow-x-auto"><table className="table-stack">
                <thead><tr><th>Stage</th><th>Fee paid by this stage</th></tr></thead>
                <tbody>
                    {STAGES.map(([s, p]) => (
                        <tr key={s}><td>{s}</td><td data-label="Fee paid by this stage">{p}</td></tr>
                    ))}
                </tbody>
            </table></div>
            <p>Stage-wise payment protects both sides: you pay for work you have seen, and the architect is paid as the work progresses.</p>

            <h2>Design-only, drawings-only and design-and-build</h2>
            <p>Most quotes you get will fall into one of these:</p>
            <ul>
                <li><strong>Drawings and approval only.</strong> You get the approval set and some working drawings, then manage the contractor. It costs less, but detail decisions get made at site by the contractor and mistakes are found late. Under self-certification the architect must still certify stages, so ask who will visit the site.</li>
                <li><strong>Full architectural services.</strong> The CoA scope above. You hire the contractor separately; the architect protects your interests on site.</li>
                <li><strong>Design and build (turnkey).</strong> One firm designs and builds at an agreed rate per sq ft. Design is often priced into the construction rate. Ask for the drawing list and the specification in writing so you can see what you are getting. See our <Link to="/services/turnkey-construction">turnkey construction service</Link>.</li>
            </ul>
            <p>
                Many offices in Punjab quote drawings-only work per sq ft of covered area. That is fine if you compare like with like: number of drawings, structural design, 3D views, revisions, approval filing and site visits.
            </p>

            <PostFigure
                id="1HpV264pe9XppKx7UK45IbovASiYQV4KH"
                alt="Rendered ground floor plan of an Amritsar house with living areas around a central courtyard and lawn"
                caption="A presentation plan from one of our Amritsar residential projects. Concept plans like this come before approval and working drawings."
            />

            <h2>Before you hire: seven checks</h2>
            <ol>
                <li><strong>Check registration.</strong> Only a person registered with the CoA may call themselves an architect. Search the name on the <a href="https://www.coa.gov.in/index.php/ver_arch.php?lang=1" target="_blank" rel="noopener noreferrer">CoA register</a>.</li>
                <li><strong>Ask about empanelment</strong> with MC Amritsar or your town's council if you want quick self-certified approval.</li>
                <li><strong>See built work,</strong> not only 3D renders, ideally a house you can visit in Amritsar or nearby.</li>
                <li><strong>Get the scope in writing:</strong> list of drawings, number of revisions, site visits per month, who does the structural design.</li>
                <li><strong>Agree the fee basis:</strong> percentage, lump sum or per sq ft, and what happens if the scope or cost changes.</li>
                <li><strong>Check who you will deal with</strong> day to day, and how quickly they respond on site questions.</li>
                <li><strong>Read the payment stages</strong> and make sure each payment matches a deliverable.</li>
            </ol>
            <p>
                Understanding the approval process first helps you judge a quote. Read our guide to <PostLink slug="building-plan-approval-amritsar">building plan approval in Amritsar</PostLink>.
            </p>

            <h2>How Slate Concepts charges</h2>
            <p>
                We work three ways: design and approvals only, full architectural services with supervision, and turnkey design-and-build. We give a written proposal after understanding your plot and brief, with the drawing list, site visit frequency and payment stages set out. Danish Seth, our principal architect, is registered with the Council of Architecture. Read more on our <Link to="/services/architecture-planning">architecture and planning</Link> page.
            </p>

            <PostFaq id="architect-fees-faq" items={FAQ} />

            <h2>Ask for a fee proposal</h2>
            <p>
                Tell us your plot size, locality and the services you need, and we will send a written fee proposal. We work in <Link to="/locations/amritsar">Amritsar</Link> and the towns around it.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Request a fee proposal on WhatsApp</a>
            </p>

            <PostSources items={SOURCES} checked="3 December 2026" />
        </>
    );
}
