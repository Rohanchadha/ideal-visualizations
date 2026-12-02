import React from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBlock from '../components/CtaBlock';
import { SITE_URL, ORG_ID } from '../config/seo';

const FAQS = [
    { q: 'What file formats do you accept?', a: '.dwg, .dxf, .skp, .rvt, .3dm, .max, .fbx, .obj and PDF plans. We also work from hand sketches if that is all you have.' },
    { q: 'How long does a 3D render take?', a: '5–10 business days per view for stills, 10–15 business days per minute for walkthroughs, 7–12 business days for a typical 360° tour. Rush available at 30–50% premium.' },
    { q: 'How much does a 3D render cost?', a: 'Indicative starting points: ₹15,000–₹40,000 per view in India, $250–$600 internationally. Final quote depends on complexity, turnaround and volume — get in touch for a custom quote.' },
    { q: 'How many revisions are included?', a: 'Two free revision rounds per view. Additional revisions are billed at our hourly rate, quoted upfront. Most projects close in one round.' },
    { q: 'Do you sign NDAs?', a: 'Yes. We sign your NDA, or use ours, before any files move. Your unbuilt projects stay confidential.' },
    { q: 'What software do you use?', a: 'SketchUp and AutoCAD for modelling, Lumion for photoreal rendering, and Adobe Photoshop for post-production.' },
    { q: 'Do you work with international clients?', a: 'Yes. We serve clients across India, the UAE, the US, Canada and the UK. Communication via WhatsApp, email and Zoom. Time-zone overlap is good with all four regions.' },
    { q: 'Can I see drafts before final delivery?', a: 'Yes. Every project includes a clay test render for layout sign-off before we go to final lighting and materials.' },
    { q: 'What payment methods do you accept?', a: 'India: bank transfer, UPI. International: wire transfer, Wise, PayPal. We invoice in INR, USD, AED or CAD as you prefer.' },
    { q: 'Do you offer retainer pricing for architecture firms?', a: 'Yes. Firms running 10+ views/month get a dedicated artist, discounted rates and SLA-backed turnaround.' },
    { q: 'Can you white-label for marketing agencies?', a: 'Yes. Full white-label and NDA available for agencies and design firms.' },
    { q: 'Do you do 3D walkthroughs and 360° tours, not just stills?', a: 'Yes — we deliver cinematic 4K 60fps walkthroughs and interactive 360° virtual tours alongside stills. Walkthroughs come with a 9:16 vertical cut for Instagram and YouTube Shorts at no extra charge.' },
    { q: 'Can you match my supplier\'s exact materials?', a: 'Yes. Send the supplier link, sample photo or material code and we will match it to within visual tolerance.' },
    { q: 'Do you also do architecture planning and interior design, not just rendering?', a: 'Yes. We are a full-stack studio — planning, elevation design, interior design, turnkey construction and 3D rendering all under one roof.' },
    { q: 'Where are you based?', a: 'Our studio is based on Taylor Road in Amritsar. Contact us to arrange a consultation. Meetings, site visits and execution availability outside Amritsar are confirmed per project; visualization is delivered remotely worldwide.' },
    { q: 'Do I need drawings before discussing my home?', a: 'No. Start with your location, approximate plot or built-up area, requirements, investment range and preferred start date. We discuss what planning or design work is needed before agreeing the scope.' },
    { q: 'What is the difference between design-only and turnkey?', a: 'For design-only work, drawings, specifications, visualization, revisions and any site support are defined in the proposal; you appoint the execution team. Turnkey includes design and execution within an agreed scope, with responsibilities, specifications, milestones and exclusions recorded before appointment.' },
    { q: 'How much does it cost to build a house in Amritsar?', a: 'As a planning range, construction usually costs about ₹1,500–3,000 per sq ft of covered area, excluding land: roughly ₹1,500–1,750 for a basic finish, ₹1,800–2,200 for a standard finish and ₹2,300–3,000 for a premium finish. Approvals, design, boundary wall, water tanks, connections and a contingency typically add another 10–30%. We confirm a plot-specific estimate after reviewing your site and requirements.' },
];

export default function FaqPage() {
    const breadcrumb = [
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
    ];
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        url: `${SITE_URL}/faq`,
        about: { '@id': ORG_ID },
        mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
    return (
        <>
            <Seo
                title="Home Planning & 3D Rendering FAQ | Slate Concepts, Amritsar"
                description="Questions about planning a home with our Amritsar studio, design-only versus turnkey scope, consultations, and our separate 3D rendering services."
                path="/faq"
                jsonLd={jsonLd}
                breadcrumb={breadcrumb}
            />
            <PageHero
                eyebrow="Answers"
                title="Frequently asked"
                italic="questions"
                subtitle="Planning your home or commissioning a visualization: answers before we agree your scope."
                breadcrumb={breadcrumb}
            />

            <div className="px-6 md:px-12 pb-12">
                <div className="max-w-3xl mx-auto space-y-3">
                    {FAQS.map((f, i) => (
                        <details key={i} className="group bg-white border border-gray-200 rounded-2xl p-5">
                            <summary className="font-bold text-[#52525B] cursor-pointer list-none flex justify-between items-center gap-4">
                                <span>{f.q}</span>
                                <span className="text-[#F97316] group-open:rotate-45 transition-transform text-2xl leading-none shrink-0">+</span>
                            </summary>
                            <p className="text-[#6B7280] text-sm md:text-base leading-relaxed mt-3">{f.a}</p>
                        </details>
                    ))}
                </div>
            </div>

            <CtaBlock title="Still have questions?" subtitle="Message us and we'll talk it through — your city, scope and what you need." />
        </>
    );
}
