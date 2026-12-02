import React, { useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Calculator, Lock, MessageCircle, Unlock } from 'lucide-react';
import {
    AS_OF, EXTRAS, DEFAULT_EXTRAS, FLOORS, PAYMENT_STAGES, PLOT_UNITS, TIERS,
    estimate, estimateCoveredAreaSqft, formatRange,
} from '../content/blog/amritsarConstructionRates';
import { CALLBACK_ENDPOINT, whatsappLink } from '../config/site';
import { getAttribution } from '../config/attribution';
import { trackEvent } from './Analytics';

// Unlock state lives in localStorage so a returning reader is not asked twice.
// The in-memory flag covers browsers that block storage.
const UNLOCK_KEY = 'sc_cost_calc_unlocked';
const listeners = new Set();
let memoryUnlocked = false;
const unlockStore = {
    subscribe(cb) {
        listeners.add(cb);
        window.addEventListener('storage', cb);
        return () => { listeners.delete(cb); window.removeEventListener('storage', cb); };
    },
    get() {
        if (memoryUnlocked) return true;
        try { return window.localStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; }
    },
    getServer: () => false,
    unlock() {
        memoryUnlocked = true;
        try { window.localStorage.setItem(UNLOCK_KEY, '1'); } catch { /* storage blocked */ }
        listeners.forEach((l) => l());
    },
};

const inputCls = 'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-[15px] text-[#18181b] focus:outline-none focus:ring-2 focus:ring-[#F97316]/40 focus:border-[#F97316]';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5';

export default function ConstructionCostCalculator() {
    const id = useId();
    const [plotValue, setPlotValue] = useState('302.5');
    const [plotUnit, setPlotUnit] = useState('sqyd');
    const [floors, setFloors] = useState(2);
    const [tierId, setTierId] = useState('standard');
    const [coveredOverride, setCoveredOverride] = useState(null);
    const [extrasOn, setExtrasOn] = useState(DEFAULT_EXTRAS);
    const unlocked = useSyncExternalStore(unlockStore.subscribe, unlockStore.get, unlockStore.getServer);
    const interacted = useRef(false);

    const unit = PLOT_UNITS.find((u) => u.id === plotUnit) || PLOT_UNITS[0];
    const plotSqft = Math.max(0, Number(plotValue) || 0) * unit.sqft;
    const autoCovered = estimateCoveredAreaSqft(plotSqft, floors);
    const coveredSqft = coveredOverride != null ? Math.max(0, Number(coveredOverride) || 0) : autoCovered;
    const result = useMemo(
        () => estimate({ plotSqft, floors, coveredSqft, tierId, extrasOn }),
        [plotSqft, floors, coveredSqft, tierId, extrasOn],
    );
    const valid = plotSqft > 0 && coveredSqft > 0;

    const touch = () => {
        if (interacted.current) return;
        interacted.current = true;
        trackEvent('calculator_interact', { calculator: 'amritsar_construction_cost' });
    };

    const summary = [
        `Plot: ${plotValue} ${unit.label}`,
        `Floors: ${FLOORS.find((f) => f.id === floors)?.label}`,
        `Covered area: ${coveredSqft.toLocaleString('en-IN')} sq ft`,
        `Finish: ${result.tier.name}`,
        `Estimate: ${formatRange(result.total)} incl. selected extras`,
    ];

    return (
        <div className="my-10 rounded-3xl border border-gray-200 bg-[#FAFAF9] p-5 md:p-8 text-[#3f3f46]">
            <div className="flex items-center gap-2 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-2">
                <Calculator className="w-4 h-4" aria-hidden="true" /> Construction cost calculator · Amritsar · {AS_OF}
            </div>
            <div className="text-xl md:text-2xl font-bold text-[#18181b] tracking-tight mb-6">Estimate the cost of your house</div>

            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className={labelCls} htmlFor={`${id}-plot`}>Plot size</label>
                    <div className="flex gap-2">
                        <input
                            id={`${id}-plot`}
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={plotValue}
                            onChange={(e) => { touch(); setPlotValue(e.target.value); setCoveredOverride(null); }}
                            className={inputCls}
                        />
                        <select
                            aria-label="Plot size unit"
                            value={plotUnit}
                            onChange={(e) => { touch(); setPlotUnit(e.target.value); setCoveredOverride(null); }}
                            className={`${inputCls} max-w-[9.5rem]`}
                        >
                            {PLOT_UNITS.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
                        </select>
                    </div>
                    <div className="mt-1.5 text-xs text-[#6B7280]">
                        1 gaj = 1 sq yd = 9 sq ft. The calculator uses 1 marla = 30.25 gaj; check your plot documents, as marla sizes can vary.
                    </div>
                </div>
                <div>
                    <label className={labelCls} htmlFor={`${id}-floors`}>Floors</label>
                    <select
                        id={`${id}-floors`}
                        value={floors}
                        onChange={(e) => { touch(); setFloors(Number(e.target.value)); setCoveredOverride(null); }}
                        className={inputCls}
                    >
                        {FLOORS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                    </select>
                </div>
                <div>
                    <label className={labelCls} htmlFor={`${id}-covered`}>Covered area (sq ft, all floors)</label>
                    <input
                        id={`${id}-covered`}
                        type="number"
                        inputMode="numeric"
                        min="0"
                        step="10"
                        value={coveredOverride ?? autoCovered}
                        onChange={(e) => { touch(); setCoveredOverride(e.target.value); }}
                        className={inputCls}
                    />
                    <div className="mt-1.5 text-xs text-[#6B7280]">
                        {coveredOverride == null
                            ? 'Estimated from the Punjab ground-coverage limit for your plot, plus a stair room. Edit it if you know your plan.'
                            : <button type="button" className="text-[#F97316] underline" onClick={() => setCoveredOverride(null)}>Reset to the estimate for this plot ({autoCovered.toLocaleString('en-IN')} sq ft)</button>}
                    </div>
                </div>
                <div>
                    <span className={labelCls} id={`${id}-tier`}>Finish level</span>
                    <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby={`${id}-tier`}>
                        {TIERS.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                role="radio"
                                aria-checked={tierId === t.id}
                                onClick={() => { touch(); setTierId(t.id); }}
                                className={`min-w-0 rounded-xl border px-1 py-2.5 text-xs sm:px-2 sm:text-sm font-semibold transition-colors ${tierId === t.id ? 'border-[#F97316] bg-[#F97316] text-white' : 'border-gray-300 bg-white text-[#52525B] hover:border-[#F97316]'}`}
                            >
                                {t.name.replace(' finish', '')}
                            </button>
                        ))}
                    </div>
                    <div className="mt-1.5 text-xs text-[#6B7280]">₹{result.tier.low.toLocaleString('en-IN')}–{result.tier.high.toLocaleString('en-IN')} per sq ft</div>
                </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0E0E0E] text-white p-5 md:p-6" aria-live="polite">
                <div className="text-xs uppercase tracking-wider text-white/60 mb-1">Construction cost (excluding land)</div>
                <div className="text-3xl md:text-4xl font-bold tracking-tight">{valid ? formatRange(result.base) : 'Enter your plot size'}</div>
                {valid && (
                    <div className="mt-2 text-sm text-white/70">
                        {coveredSqft.toLocaleString('en-IN')} sq ft × ₹{result.tier.low.toLocaleString('en-IN')}–{result.tier.high.toLocaleString('en-IN')} per sq ft · about {result.months[0]}–{result.months[1]} months on site
                    </div>
                )}
            </div>

            {valid && (unlocked
                ? <Breakdown result={result} extrasOn={extrasOn} setExtrasOn={(next) => { touch(); setExtrasOn(next); }} summary={summary} />
                : <UnlockForm summary={summary} result={result} />)}

            <div className="mt-5 text-xs text-[#6B7280] leading-relaxed">
                Indicative ranges as of {AS_OF}, based on the market rates and sources listed on this page. They are not a quote. Soil, design, brands and the season you build in can move the final number by 20–30%.
            </div>
        </div>
    );
}

function Breakdown({ result, extrasOn, setExtrasOn, summary }) {
    const waMessage = ["Hi Slate Concepts! I used the Amritsar construction cost calculator.", ...summary, 'Locality:', 'Can you share an estimate for my plot?'].join('\n');
    return (
        <div className="mt-6 space-y-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#16a34a]">
                <Unlock className="w-4 h-4" aria-hidden="true" /> Detailed breakdown
            </div>

            <div>
                <div className="font-bold text-[#18181b] mb-2">Where the construction money goes</div>
                <BreakdownTable rows={result.stages.map((s) => ({ name: s.name, sub: `${Math.round(s.share * 100)}%`, low: s.low, high: s.high }))} total={result.base} totalLabel="Construction cost" />
            </div>

            <div>
                <div className="font-bold text-[#18181b] mb-1">Items most per-sq-ft quotes leave out</div>
                <div className="text-sm text-[#6B7280] mb-3">Planning allowances. Untick anything your contractor already includes.</div>
                <div className="space-y-2">
                    {EXTRAS.map((e) => {
                        const row = result.extras.find((x) => x.id === e.id);
                        return (
                            <label key={e.id} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="mt-1 accent-[#F97316]"
                                    checked={!!extrasOn[e.id]}
                                    onChange={(ev) => setExtrasOn({ ...extrasOn, [e.id]: ev.target.checked })}
                                />
                                <span className="flex-1">
                                    <span className="flex flex-wrap justify-between gap-x-3 text-sm font-semibold text-[#18181b]">
                                        <span>{e.name}</span>
                                        <span className={row.on ? '' : 'text-[#9CA3AF] line-through'}>{formatRange([row.low, row.high])}</span>
                                    </span>
                                    <span className="block text-xs text-[#6B7280] mt-0.5">{e.note}</span>
                                </span>
                            </label>
                        );
                    })}
                </div>
            </div>

            <div className="rounded-2xl border-2 border-[#F97316] bg-white p-5">
                <div className="text-xs uppercase tracking-wider text-[#6B7280] mb-1">Total budget to plan for</div>
                <div className="text-3xl font-bold text-[#18181b] tracking-tight">{formatRange(result.total)}</div>
                <div className="text-sm text-[#6B7280] mt-1">Construction plus the items ticked above. Land, loose furniture, appliances and wardrobes are not included.</div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <div className="font-bold text-[#18181b] mb-2">Typical payment stages</div>
                    <BreakdownTable rows={PAYMENT_STAGES.map((s) => ({ name: s.name, sub: `${Math.round(s.share * 100)}%`, low: result.base[0] * s.share, high: result.base[1] * s.share }))} />
                </div>
                <div>
                    <div className="font-bold text-[#18181b] mb-2">Timeline</div>
                    <div className="text-sm leading-relaxed">
                        About <span className="font-semibold text-[#18181b]">{result.months[0]}–{result.months[1]} months</span> on site after the map is approved. Self-certified approval for plots up to 500 gaj can be quick; regular sanction takes about 3–6 weeks. Start excavation between October and December if you can, so slabs are cast before the July–September monsoon.
                    </div>
                </div>
            </div>

            <a
                href={whatsappLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp_click', { location: 'cost_calculator' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold hover:bg-[#1ebe5a]"
                style={{ color: '#fff', textDecoration: 'none' }}
            >
                <MessageCircle className="w-5 h-5" aria-hidden="true" /> Send this estimate on WhatsApp for a plot-specific quote
            </a>
        </div>
    );
}

function BreakdownTable({ rows, total, totalLabel }) {
    const rowCls = 'flex justify-between gap-3 px-3 py-2 text-sm';
    return (
        <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-100">
            {rows.map((r) => (
                <div key={r.name} className={rowCls}>
                    <span>{r.name} <span className="text-[#9CA3AF]">· {r.sub}</span></span>
                    <span className="text-right whitespace-nowrap font-medium text-[#18181b]">{formatRange([r.low, r.high])}</span>
                </div>
            ))}
            {total && (
                <div className={`${rowCls} bg-[#FAFAF9] font-semibold text-[#18181b] rounded-b-xl`}>
                    <span>{totalLabel}</span>
                    <span className="text-right whitespace-nowrap">{formatRange(total)}</span>
                </div>
            )}
        </div>
    );
}

function UnlockForm({ summary, result }) {
    const id = useId();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const submit = async (ev) => {
        ev.preventDefault();
        const digits = phone.replace(/[\s-]/g, '');
        if (!name.trim()) return setError('Please enter your name.');
        if (!/^\+?\d{10,13}$/.test(digits)) return setError('Please enter a valid 10-digit mobile number.');
        setError('');
        setStatus('submitting');
        trackEvent('calculator_unlock_submit', { calculator: 'amritsar_construction_cost' });
        try {
            const attribution = getAttribution();
            const res = await fetch(CALLBACK_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    leadType: 'calculator',
                    name: name.trim(),
                    phone: digits.startsWith('+') ? digits : `+91 ${digits.replace(/^0/, '')}`,
                    country: 'India',
                    city: 'Amritsar',
                    service: 'Turnkey Projects',
                    area: summary[2].replace('Covered area: ', ''),
                    budget: formatRange(result.total),
                    message: ['Construction cost calculator (blog):', ...summary].join('\n'),
                    website: honeypot,
                    source: attribution.source,
                    campaign: attribution.campaign,
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) throw new Error(data.error || 'Could not submit');
            trackEvent('calculator_unlock_success', { calculator: 'amritsar_construction_cost' });
            unlockStore.unlock();
        } catch (err) {
            trackEvent('calculator_unlock_error', { message: err.message });
            setError('We could not save your details just now. Please try again, or message us on WhatsApp.');
            setStatus('idle');
        }
    };

    return (
        <form onSubmit={submit} className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 md:p-6" noValidate>
            <div className="flex items-center gap-2 font-bold text-[#18181b]">
                <Lock className="w-4 h-4 text-[#F97316]" aria-hidden="true" /> See the full breakdown
            </div>
            <div className="text-sm text-[#6B7280] mt-1 mb-4">
                Stage-wise costs, approval fees, boundary wall, water tanks, contingency, payment stages and the all-in budget for your plot. Leave your name and number and our Amritsar team may call to discuss your plot. No spam.
            </div>
            <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-3">
                <div>
                    <label className="sr-only" htmlFor={`${id}-name`}>Your name</label>
                    <input id={`${id}-name`} className={inputCls} placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <label className="sr-only" htmlFor={`${id}-phone`}>Mobile number</label>
                    <input id={`${id}-phone`} className={inputCls} placeholder="Mobile number" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="website" />
                <button type="submit" disabled={status === 'submitting'} className="rounded-xl bg-[#F97316] px-5 py-2.5 font-semibold text-white hover:bg-[#ea580c] disabled:opacity-60">
                    {status === 'submitting' ? 'Unlocking…' : 'Show breakdown'}
                </button>
            </div>
            {error && <div role="alert" className="mt-3 text-sm text-red-600">{error}</div>}
        </form>
    );
}
