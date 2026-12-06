// Single source of truth for the Amritsar construction-cost post and calculator.
// Update the numbers here (and AS_OF) when rates move; the post and the
// calculator both read from this file.

export const AS_OF = 'December 2026';

// Construction cost per sq ft of covered (built-up) area, excluding land.
export const TIERS = [
    {
        id: 'basic',
        name: 'Basic finish',
        low: 1500,
        high: 1750,
        desc: 'A functional home: RCC frame with brick walls, ceramic tile flooring, basic sanitary fittings, simple paint and standard doors and windows. Suits a tight budget or a floor you plan to rent out.',
    },
    {
        id: 'standard',
        name: 'Standard finish',
        low: 1800,
        high: 2200,
        desc: 'The most common choice for family kothis: vitrified flooring, branded bathroom fittings, a basic modular kitchen, concealed wiring with branded switches and better-quality doors and windows.',
    },
    {
        id: 'premium',
        name: 'Premium finish',
        low: 2300,
        high: 3000,
        desc: 'Marble or engineered stone flooring, premium sanitaryware, designer lighting, UPVC or aluminium window systems, false ceilings and custom woodwork throughout. Fully imported or bespoke specifications go above ₹3,000.',
    },
];

export const TIER_BY_ID = Object.fromEntries(TIERS.map((t) => [t.id, t]));

// Typical share of the construction cost by stage. Labour runs through every
// stage and is roughly 25–30% of the total.
export const STAGES = [
    { name: 'Excavation, foundation and plinth', share: 0.17 },
    { name: 'RCC frame: columns, beams and slabs', share: 0.27 },
    { name: 'Brickwork, lintels and plaster', share: 0.14 },
    { name: 'Plumbing, electrical and waterproofing', share: 0.10 },
    { name: 'Flooring, doors, windows, kitchen and paint', share: 0.28 },
    { name: 'Site setup, curing, scaffolding and cleanup', share: 0.04 },
];

// Punjab revenue units used in Amritsar.
export const SQFT_PER_SQYD = 9;
export const SQFT_PER_MARLA = 272.25;
export const SQFT_PER_KANAL = SQFT_PER_MARLA * 20;
const SQM_PER_SQFT = 0.09290304;

export const PLOT_UNITS = [
    { id: 'sqyd', label: 'gaj', sqft: SQFT_PER_SQYD },
    { id: 'marla', label: 'marla', sqft: SQFT_PER_MARLA },
    { id: 'kanal', label: 'kanal', sqft: SQFT_PER_KANAL },
    { id: 'sqft', label: 'sq ft', sqft: 1 },
];

export const FLOORS = [
    { id: 1, label: 'Ground floor only' },
    { id: 2, label: 'G+1 (two floors)' },
    { id: 3, label: 'G+2 (three floors)' },
];

// Maximum ground coverage for residential plots, Punjab Urban Planning and
// Development Building Rules 2021 (PUDA/ADA schemes). Area in m². This is the
// conservative case: the Punjab Municipal Building Bye-Laws 2018 (cl. 4.4.4)
// allow up to 90% on municipal plots below 150 m², so the estimate can be low
// for small plots inside MC Amritsar limits.
export function maxGroundCoverageSqm(plotSqm) {
    if (plotSqm <= 150) return 0.7 * plotSqm;
    if (plotSqm <= 250) return 105 + 0.65 * (plotSqm - 150);
    if (plotSqm <= 350) return 170 + 0.6 * (plotSqm - 250);
    if (plotSqm <= 450) return 230 + 0.5 * (plotSqm - 350);
    return 280 + 0.4 * (plotSqm - 450);
}

const STAIR_ROOM_SQFT = 120;
const COVERAGE_USED = 0.95;

// Rough covered area for a home built close to the permitted ground coverage,
// plus a stair room (mumty) on the roof.
export function estimateCoveredAreaSqft(plotSqft, floors) {
    if (!(plotSqft > 0) || !(floors > 0)) return 0;
    const footprintSqft = maxGroundCoverageSqm(plotSqft * SQM_PER_SQFT) / SQM_PER_SQFT;
    return Math.round((footprintSqft * COVERAGE_USED * floors + STAIR_ROOM_SQFT) / 10) * 10;
}

// Indicative allowances for items most per-sq-ft quotes leave out. These are
// planning allowances, not quotes.
export const EXTRAS = [
    {
        id: 'approvals',
        name: 'Map approval fee and labour cess',
        note: 'Building application fee of about ₹2.50 per sq ft plus 1% labour welfare cess on the assessed cost. Other municipal charges vary.',
        defaultOn: true,
        calc: ({ coveredSqft }) => [coveredSqft * 13, coveredSqft * 18],
    },
    {
        id: 'design',
        name: 'Architectural and structural design',
        note: 'Drawings, structural design for seismic Zone IV and the approval submission, if not already in your turnkey rate.',
        defaultOn: true,
        calc: ({ base }) => [base[0] * 0.03, base[1] * 0.05],
    },
    {
        id: 'boundary',
        name: 'Boundary wall and main gate',
        note: 'Front and rear walls at roughly ₹2,000–3,500 per running ft, including a share for the gate.',
        defaultOn: true,
        calc: ({ plotSqft }) => {
            const runningFt = 2 * Math.sqrt(plotSqft / 2);
            return [runningFt * 2000, runningFt * 3500];
        },
    },
    {
        id: 'water',
        name: 'Underground and overhead water tanks',
        note: 'Storage sized for a family home.',
        defaultOn: true,
        calc: () => [100000, 200000],
    },
    {
        id: 'connections',
        name: 'Electricity, water and sewer connections',
        note: 'PSPCL load sanction and MC water and sewer connection charges, which depend on load and plot.',
        defaultOn: true,
        calc: () => [40000, 100000],
    },
    {
        id: 'contingency',
        name: 'Contingency',
        note: 'For soil surprises, design changes and price movement during the build.',
        defaultOn: true,
        calc: ({ base }) => [base[0] * 0.05, base[1] * 0.1],
    },
    {
        id: 'gst',
        name: 'GST on a turnkey contract',
        note: 'Only if your contractor quotes ex-GST. Labour-only contracts for a standalone house are exempt.',
        defaultOn: false,
        calc: ({ base }) => [base[0] * 0.18, base[1] * 0.18],
    },
];

export const DEFAULT_EXTRAS = Object.fromEntries(EXTRAS.map((e) => [e.id, e.defaultOn]));

// On-site months once the plan is approved.
export function timelineMonths(floors, coveredSqft) {
    const base = { 1: [8, 10], 2: [10, 14], 3: [13, 17] }[floors] || [10, 14];
    const extra = coveredSqft > 4000 ? 2 : 0;
    return [base[0] + extra, base[1] + extra];
}

export const PAYMENT_STAGES = [
    { name: 'Agreement and mobilisation', share: 0.1 },
    { name: 'Foundation and plinth complete', share: 0.15 },
    { name: 'Slabs cast (split across floors)', share: 0.3 },
    { name: 'Brickwork and plaster complete', share: 0.15 },
    { name: 'Flooring, fittings and services complete', share: 0.2 },
    { name: 'Painting, handover and snag list', share: 0.1 },
];

export function estimate({ plotSqft, floors, coveredSqft, tierId, extrasOn = DEFAULT_EXTRAS }) {
    const tier = TIER_BY_ID[tierId] || TIER_BY_ID.standard;
    const base = [coveredSqft * tier.low, coveredSqft * tier.high];
    const ctx = { plotSqft, floors, coveredSqft, base };
    const extras = EXTRAS.map((e) => {
        const [low, high] = e.calc(ctx);
        return { id: e.id, name: e.name, note: e.note, low, high, on: !!extrasOn[e.id] };
    });
    const extrasTotal = extras.filter((e) => e.on).reduce((acc, e) => [acc[0] + e.low, acc[1] + e.high], [0, 0]);
    return {
        tier,
        base,
        stages: STAGES.map((s) => ({ ...s, low: base[0] * s.share, high: base[1] * s.share })),
        extras,
        total: [base[0] + extrasTotal[0], base[1] + extrasTotal[1]],
        months: timelineMonths(floors, coveredSqft),
    };
}

// ₹ in lakh / crore, the way Amritsar homeowners talk about budgets.
export function formatINR(value) {
    if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
    if (value >= 1e5) return `₹${(value / 1e5).toFixed(1)} L`;
    return `₹${(Math.round(value / 1000) * 1000).toLocaleString('en-IN')}`;
}

export const formatRange = ([low, high]) => `${formatINR(low)} – ${formatINR(high)}`;

export const SOURCES = [
    { label: 'Punjab Urban Planning and Development Building Rules, 2021 (ground coverage)', url: 'https://indiacode.ecourtsindia.com/rules/the-punjab-urban-planning-and-development-building-rules-2021-27da343d/' },
    { label: 'Punjabi Jagran: self-certified building plans for residential plots up to 500 gaj (sq yd) (Punjab Municipal Building Bye-laws amendment, 1 Feb 2024)', url: 'https://www.punjabijagran.com/punjab/chandigarh-relief-building-plans-for-properties-up-to-a-certain-size-will-be-easily-approved-approval-will-be-granted-based-on-an-architect-s-self-certification-9699085.html' },
    { label: 'GLADA: building plan approval for residential plots up to 500 gaj (sq yd)', url: 'https://www.glada.gov.in/en/download-rts-form/get-building-plans-approved' },
    { label: 'The Tribune: Punjab brick prices rise to ₹8,000 per 1,000 (Dec 2025)', url: 'https://www.tribuneindia.com/news/punjab/rain-fury-high-input-costs-push-punjab-brick-prices-to-new-high/' },
    { label: 'Hindustan Times: Punjab sand pit-head price ₹7 per cu ft, gravel ₹9 (Apr 2025)', url: 'https://www.hindustantimes.com/cities/chandigarh-news/punjab-cabinet-tweaks-mining-policy-to-reduce-sand-gravel-prices-101743709027174.html' },
    { label: 'Punjab minimum wages from 1 September 2025 (summary of the Labour Department notification)', url: 'https://www.legalitysimplified.com/punjab-government-revises-minimum-wages-effective-1-september-2025/' },
    { label: 'PL Capital cement dealer survey, November 2025', url: 'https://plindia.com/ResReport/Cement-28-11-25-PL.pdf' },
    { label: 'SAIL TMT price list (Fe 500D)', url: 'https://sailtmt.in/price-list/' },
    { label: 'Economic Times (Mar 2026): BIS withdraws IS 1893:2025 seismic zonation; IS 1893:2016 (Amritsar Zone IV) applies again', url: 'https://economictimes.indiatimes.com/news/india/bis-scraps-new-seismic-zonation-plan-after-govt-flags-construction-cost-surge/articleshow/129173259.cms' },
    { label: 'CGWB 2025 groundwater assessment for Amritsar district (via TerraSetu)', url: 'https://www.terrasetu.com/groundwater/district/amritsar-punjab' },
];
