import React from 'react';
import { driveImg } from '../content/blog/_galleryImg';

// Shared building blocks for long-form blog posts. Keep FAQ answers as plain
// text: the same array feeds the FAQPage schema in BlogPost.jsx.

export function PostFaq({ id = 'faq', items }) {
    return (
        <section aria-labelledby={id}>
            <h2 id={id}>Frequently asked questions</h2>
            <div className="space-y-3">
                {items.map((f) => (
                    <details key={f.q} className="group bg-white border border-gray-200 rounded-2xl p-5">
                        <summary className="font-bold text-[#52525B] cursor-pointer list-none flex justify-between items-center gap-4">
                            <span>{f.q}</span>
                            <span aria-hidden="true" className="text-[#F97316] group-open:rotate-45 transition-transform text-2xl leading-none shrink-0">+</span>
                        </summary>
                        <div className="text-[#6B7280] text-sm md:text-base leading-relaxed mt-3">
                            {f.a}
                            {f.sources && (
                                <ul className="mt-2">
                                    {f.sources.map((s) => (
                                        <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}

export function PostSources({ items, checked }) {
    return (
        <section aria-labelledby="sources">
            <h2 id="sources">Sources</h2>
            {checked && <p>Rules and figures were checked against these sources on {checked}. Rules change; confirm the current position with the approving authority before you apply.</p>}
            <ol>
                {items.map((s) => (
                    <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                ))}
            </ol>
        </section>
    );
}

export function PostFigure({ id, alt, caption }) {
    return (
        <figure className="my-8">
            <img
                src={driveImg(id, 1200)}
                alt={alt}
                className="w-full rounded-2xl bg-[#F4F4F5]"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
            />
            {caption && <figcaption className="text-sm text-[#6B7280] mt-2">{caption}</figcaption>}
        </figure>
    );
}
