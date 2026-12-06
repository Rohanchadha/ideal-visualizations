import React from 'react';
import { Link } from 'react-router-dom';

export function PostToc({ headings }) {
    if (headings.length < 3) return null;
    return (
        <nav aria-labelledby="on-this-page" className="my-8 bg-[#FAFAFA] border border-gray-200 rounded-2xl p-5 md:p-6">
            <p id="on-this-page" className="font-bold text-[#52525B] mb-3">On this page</p>
            <ol className="list-decimal pl-5 space-y-1.5 text-[15px]">
                {headings.map((h) => (
                    <li key={h.id}><a href={`#${h.id}`} className="text-[#52525B] hover:text-[#F97316] hover:underline">{h.text}</a></li>
                ))}
            </ol>
        </nav>
    );
}

export function KeyPoints({ points, quickLinks }) {
    if (!points?.length) return null;
    return (
        <aside aria-labelledby="key-points" className="my-8 border-l-4 border-[#F97316] bg-[#FFF7ED] rounded-r-2xl p-5 md:p-6">
            <p id="key-points" className="font-bold text-[#52525B] mb-3">Key points</p>
            <ul className="list-disc pl-5 space-y-2 text-[#3f3f46] text-[16px] leading-relaxed">
                {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {quickLinks?.length > 0 && (
                <p className="mt-4 flex flex-wrap gap-2">
                    {quickLinks.map((q) => (
                        <a key={q.href} href={q.href} className="inline-block bg-white border border-[#F97316] text-[#F97316] font-semibold text-sm rounded-full px-4 py-1.5 hover:bg-[#F97316] hover:text-white transition-colors">{q.label}</a>
                    ))}
                </p>
            )}
        </aside>
    );
}

export function RelatedGuides({ posts }) {
    if (!posts.length) return null;
    return (
        <aside aria-labelledby="related-guides" className="my-8">
            <p id="related-guides" className="font-bold text-[#52525B] mb-2">Related guides</p>
            <ul className="space-y-1.5 text-[15px]">
                {posts.map((p) => (
                    <li key={p.slug}><Link to={`/blog/${p.slug}`} className="text-[#F97316] hover:underline font-medium">{p.title} →</Link></li>
                ))}
            </ul>
        </aside>
    );
}
