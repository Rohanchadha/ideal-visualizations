import React from 'react';
import { Link } from 'react-router-dom';
import { driveImg } from '../_galleryImg';
import PostLink from '../../../components/PostLink';
import { PostFaq, PostSources, PostFigure } from '../../../components/PostParts';
import { whatsappLink } from '../../../config/site';

// Reviewer notes for Danish (not shown on the page):
// - Add how Slate actually reports to clients abroad (frequency of photo /
//   video updates, video calls, shared folders) in "How we work with families
//   abroad", if different from what is written.
// - This post is general information, not legal or tax advice; keep the
//   disclaimer. Ask a lawyer to glance at the PoA section if possible.
// - If true, add which countries your current NRI clients are in (only real ones).

const FAQ = [
    {
        q: 'Can an NRI build a house in Punjab?',
        a: 'Yes. NRIs and OCIs can buy residential and commercial property in India without RBI approval, and can build on land they own, buy or inherit. They cannot buy agricultural land, farmhouses or plantation property, but can inherit them. Payments must go through Indian banking channels or NRE, NRO or FCNR accounts, not in foreign currency cash.',
    },
    {
        q: 'Can I get my house map approved in Amritsar while living abroad?',
        a: 'Yes. Approvals are filed online on eNaksha by your architect. You will need to sign documents, which can usually be done through a power of attorney holder in India or by signing scanned documents as the authority allows. Plan this before you travel so that you can sign anything that needs you in person during your visit.',
    },
    {
        q: 'Should I give a power of attorney to a relative to build my house?',
        a: 'A specific power of attorney limited to approvals, contracts and payments for building on a named property is safer than a general power of attorney. Avoid giving power to sell unless you intend it. A PoA signed abroad is usually attested at an Indian embassy or consulate and must then be stamped in India within the period the law allows. Take advice from a lawyer in Punjab.',
    },
    {
        q: 'How do I pay a contractor in India as an NRI?',
        a: 'Pay in rupees from your NRE or NRO account by bank transfer, against invoices and construction stages agreed in the contract. Keep every invoice and bank record: they support the cost of the property for tax and any future repatriation of sale proceeds.',
    },
    {
        q: 'How can I check construction quality without being there?',
        a: 'Use a detailed written specification, pay only against completed stages, ask for photos and videos before each concrete pour, have an independent architect or engineer inspect key stages, and visit for the most important milestones if you can, such as the first slab and the finishing selections.',
    },
    {
        q: 'How do I protect my property in Punjab from disputes?',
        a: 'Keep the title chain complete: registered sale deed, mutation (intkal) in your name, an up-to-date fard (jamabandi), and boundary demarcation by the revenue department before you build a boundary wall. Do not leave original documents with caretakers. Pay property tax in your name. If a dispute arises, act early through a lawyer.',
    },
];

export const meta = {
    slug: 'nri-guide-building-house-punjab',
    title: 'NRI Guide: Building Your House in Punjab from Abroad',
    seoTitle: 'NRI Guide to Building a House in Punjab (Amritsar & Jalandhar) | Slate Concepts',
    description: 'NRIs and OCIs can build on land they own, buy or inherit in Punjab, paying from NRE or NRO accounts. How to protect your title, PoA, payments and quality.',
    keyPoints: [
        'NRIs and OCIs can build on land they own, buy or inherit, but cannot buy agricultural land, farmhouses or plantation property.',
        'Pay in rupees by bank transfer from an NRE or NRO account, against completed construction stages, not dates.',
        'Give a specific power of attorney limited to the named property, approvals and the contract. Avoid powers to sell.',
        'Get the title in order first. Title problems, not building rules, are where NRI builds most often go wrong.',
        'Ask for photos and video before every concrete pour, and have an independent architect or engineer inspect key stages.',
    ],
    related: ['building-a-house-near-amritsar', 'building-plan-approval-amritsar', 'house-construction-cost-per-sq-ft-amritsar'],
    date: '2027-01-14',
    readingTime: 10,
    category: 'NRI',
    keyword: 'NRI house in Punjab',
    image: driveImg('1EBAaPtKQwKzB_P-BidDiFNkimIgjOENM', 1600),
    imageAlt: 'Night view of a modern G+1 house in Amritsar with warm façade lighting, wooden gate and landscaped front, a Slate Concepts turnkey project',
    author: 'Danish',
    faq: FAQ,
};

const SOURCES = [
    { label: 'FEMA (Non-debt Instruments) Rules 2019, Schedule III: immovable property by NRIs and OCIs (summary, Deutsche Bank India)', url: 'https://www.deutsche.bank.in/en/nri-banking/non-resident-connect/immovable-property/acquisition-transfer.html' },
    { label: 'Punjab eNaksha online building plan approval portal', url: 'https://enaksha.lgpunjab.gov.in/' },
    { label: 'Punjab Municipal Building Bye-Laws 2018', url: 'https://fasttrack.punjab.gov.in/webportal/uploads/pdffiles/ae7db6f974a9b8bb466ae59290038fc3.pdf' },
];

const WA_MSG = "Hi Slate Concepts! I read your NRI guide.\nCountry I live in:\nTown / village of the plot:\nPlot size (gaj / kanal):\nWhen I will next be in Punjab:\nCan we set up a video call?";

export default function Post() {
    return (
        <>
            <p>
                <strong>Short answer:</strong> NRIs and OCIs can build a house in Punjab on land they own, buy or inherit, and pay for it from NRE or NRO accounts. The parts that go wrong are rarely the building rules. They are <strong>title</strong>, <strong>a power of attorney that gives too much power</strong>, <strong>payments not linked to work done</strong> and <strong>no independent check on quality</strong>. This guide covers each, based on how we run projects for families abroad from our studio in Amritsar.
            </p>
            <p className="text-sm">
                <em>This is general information, not legal or tax advice. For your situation, speak to a lawyer and a chartered accountant in India.</em>
            </p>

            <h2>1. What NRIs can own and build</h2>
            <p>Under FEMA and the Non-debt Instruments Rules 2019:</p>
            <ul>
                <li>NRIs and OCIs can <strong>buy residential and commercial property</strong> in India without RBI permission, with no limit on the number of properties.</li>
                <li>They <strong>cannot buy agricultural land, farmhouses or plantation property</strong>. They can <strong>inherit</strong> them from a resident.</li>
                <li>Payment must come through <strong>normal banking channels</strong>: inward remittance or an NRE, NRO or FCNR account. Not in foreign currency notes or traveller's cheques.</li>
            </ul>
            <p>
                In practice: if the family plot in your village is agricultural land in your parents' names, it is not something you can buy from them, but you may inherit it. Building a house on agricultural land also needs land-use permission. Our guide to <PostLink slug="building-a-house-near-amritsar">building in towns and villages near Amritsar</PostLink> explains the land types.
            </p>

            <h2>2. Get the title in order first</h2>
            <p>Before any design work, check these with a lawyer:</p>
            <ol>
                <li><strong>Registered sale deed or inheritance documents</strong> in your name.</li>
                <li><strong>Mutation (intkal)</strong> entered in the revenue record, and a current <strong>fard (jamabandi)</strong>.</li>
                <li><strong>Boundary demarcation</strong> by the revenue department, before you build the boundary wall.</li>
                <li><strong>No encumbrances</strong>: loans, court cases or family claims.</li>
                <li>For a town plot: an <strong>approved colony</strong> and property tax paid in your name.</li>
            </ol>
            <p>Property disputes involving NRI-owned land are common in Punjab, and most start with incomplete records or someone else holding original documents. Keep originals in a locker you control and give copies to others.</p>

            <h2>3. Power of attorney: give only what is needed</h2>
            <p>Someone in Punjab will need to sign for you while you are away. Make that power narrow:</p>
            <ul>
                <li><strong>Use a specific PoA,</strong> limited to the named property and to applying for approvals and connections, signing the construction contract and dealing with authorities.</li>
                <li><strong>Do not include the power to sell, mortgage or gift</strong> unless that is your intention.</li>
                <li><strong>Add an end date</strong> and revoke it formally when the house is complete.</li>
                <li><strong>Execute it properly.</strong> A PoA signed abroad is usually attested at the Indian embassy or consulate, then stamped in India within the time limit. Stamp duty depends on the powers given and to whom.</li>
            </ul>
            <p>Payments are safer kept in your own hands. Pay the contractor directly from your account against stage invoices, rather than sending money to the PoA holder.</p>

            <h2>4. Approvals from abroad</h2>
            <p>
                Building plans in Amritsar, Jalandhar and the municipal towns are filed online on <strong>eNaksha</strong> by your architect, under the Punjab Municipal Building Bye-Laws 2018. Residential plots up to 500 gaj can be approved quickly through self-certification by an empanelled architect. Our <PostLink slug="building-plan-approval-amritsar">building plan approval guide</PostLink> covers the documents and fees.
            </p>
            <p>
                Use your visits well. Plan the design calls so that you can sign the approval documents, the construction contract and the bank mandates during one trip.
            </p>

            <PostFigure
                id="1dnu3gtNzoAzneankNspI83lTctHabV_m"
                alt="Brick and grey cladding façade of a newly built house in Amritsar with white wrought-iron balconies and a white picket fence"
                caption="A house we built in Amritsar on a turnkey contract. Detailed drawings and a written specification are what make a project manageable from a distance."
            />

            <h2>5. Choose how to build</h2>
            <ul>
                <li><strong>Turnkey (design and build):</strong> one firm is responsible for design, approvals, materials, labour and handover at an agreed rate per sq ft. This suits most families abroad because there is one point of accountability. See our <Link to="/services/turnkey-construction">turnkey construction service</Link>.</li>
                <li><strong>Architect plus contractor:</strong> you hire an architect for design and supervision and a separate contractor to build. You get an independent check on the contractor, but you manage two contracts.</li>
                <li><strong>Labour contract with a relative buying materials:</strong> lowest headline cost and the highest risk when you are not there. Material quality and accounting are hard to check remotely.</li>
            </ul>
            <p>Whichever you choose, understand the fees: our guide to <PostLink slug="architect-fees-amritsar">architect fees in Amritsar</PostLink> explains what is standard.</p>

            <h2>6. Payments and records</h2>
            <ol>
                <li>Agree a <strong>stage-wise payment schedule</strong>: for example, plinth, each slab, brickwork, plaster, flooring and handover. Pay against completed stages, not dates.</li>
                <li>Pay in rupees by <strong>bank transfer from your NRE or NRO account</strong>, against invoices.</li>
                <li>Keep a <strong>written specification</strong> attached to the contract, with brands and grades for cement, steel, wiring, pipes, tiles and fittings.</li>
                <li>Keep a <strong>change log</strong>: every change, its cost, and your written approval.</li>
                <li>Keep all invoices and bank records. They prove the cost of the property for tax and for repatriating sale proceeds in the future.</li>
            </ol>
            <p>
                To set a realistic budget, use the calculator in our <PostLink slug="house-construction-cost-per-sq-ft-amritsar">Amritsar construction cost guide</PostLink>, and allow for exchange-rate movements over a 12–18 month build.
            </p>

            <h2>7. Checking quality from abroad</h2>
            <ul>
                <li><strong>Photos and video before every concrete pour,</strong> showing reinforcement, cover blocks and shuttering. Once concrete is poured, the steel cannot be checked.</li>
                <li><strong>Material deliveries</strong> photographed with the brand and grade visible.</li>
                <li><strong>Regular video walk-throughs</strong> at set times.</li>
                <li><strong>An independent inspection</strong> by an architect or engineer at the plinth, each slab and before plastering, if your builder is not also your architect.</li>
                <li><strong>Visit for key decisions</strong> if you can: the first slab, and choosing tiles, fittings and colours.</li>
            </ul>

            <h2>How we work with families abroad</h2>
            <p>
                For clients who live abroad, we agree the design over video calls and 3D views, share stage-wise updates with photos and videos on WhatsApp, and link payments to completed stages. Our principal architect, Danish Seth, is registered with the Council of Architecture. See our <Link to="/locations/amritsar">Amritsar page</Link> and <Link to="/services/architecture-planning">architecture and planning</Link> service.
            </p>

            <PostFaq id="nri-faq" items={FAQ} />

            <h2>Set up a call</h2>
            <p>
                Tell us where you live, where the plot is and when you will next be in Punjab. We will set up a video call at a time that works in your time zone.
            </p>
            <p>
                <a href={whatsappLink(WA_MSG)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </p>

            <PostSources items={SOURCES} checked="3 December 2026" />
        </>
    );
}
