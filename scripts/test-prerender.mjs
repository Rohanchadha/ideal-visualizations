import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { before, after, test } from 'node:test';
import { createServer } from 'vite';
import { load } from 'cheerio';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

let server;
let renderer;
const hiddenThreeDPosts = [
    'in-house-vs-outsource-rendering',
    'walkthrough-vs-360-tour',
    '3d-rendering-process',
    '3d-rendering-for-interior-designers',
    'outsource-3d-rendering-india-usa-canada',
    'roi-of-3d-rendering',
    'hiring-3d-rendering-studio',
    'outsource-3d-rendering-architecture-firms',
    '3d-rendering-turnaround-time',
    'vray-vs-corona-vs-lumion',
    '3d-rendering-studio-dubai',
    'exterior-vs-interior-rendering',
    'files-for-3d-rendering',
    'what-is-architectural-visualization',
    '3d-rendering-real-estate-presales',
    'types-of-3d-rendering',
];
before(async () => {
    server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
    renderer = await server.ssrLoadModule('/scripts/render-page.jsx');
});
after(async () => { await server?.close(); });

async function renderConstructionPost() {
    const post = await server.ssrLoadModule('/src/content/blog/posts/house-construction-cost-per-sq-ft-amritsar.jsx');
    const html = renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(post.default)));
    return { document: load(html), meta: post.meta };
}

test('construction calculator defaults to gaj without changing the plot estimate', async () => {
    const { document } = await renderConstructionPost();
    const { PLOT_UNITS, estimateCoveredAreaSqft } = await server.ssrLoadModule('/src/content/blog/amritsarConstructionRates.js');
    const selected = document('select[aria-label="Plot size unit"] option[selected]');
    const plotSize = Number(document('input[type="number"]').first().val());
    const units = Object.fromEntries(PLOT_UNITS.map((unit) => [unit.id, unit.sqft]));

    assert.equal(selected.val(), 'sqyd');
    assert.match(selected.text(), /^gaj\b/);
    assert.equal(plotSize * units.sqyd, 10 * units.marla);
    assert.equal(Number(document('input[type="number"]').last().val()), 3630);
    for (const [unit, value] of [['sqyd', 302.5], ['marla', 10], ['kanal', 0.5], ['sqft', 2722.5]]) {
        assert.equal(estimateCoveredAreaSqft(value * units[unit], 2), 3630, unit);
    }
});

test('construction post FAQs start collapsed and match their structured data', async () => {
    const { document, meta } = await renderConstructionPost();
    const items = document('section[aria-labelledby="construction-cost-faq"] details');

    assert.equal(items.length, meta.faq.length);
    items.each((index, element) => {
        const item = document(element);
        assert.equal(item.attr('open'), undefined);
        assert.equal(item.children('summary').children('span').first().text(), meta.faq[index].q);
        assert.ok(item.children('div').first().text().startsWith(meta.faq[index].a));
        if (meta.faq[index].sources) {
            assert.deepEqual(
                item.children('div').find('a').map((_, link) => document(link).attr('href')).get(),
                meta.faq[index].sources.map((source) => source.url),
            );
        }
    });
    assert.equal(document('h2').filter((_, heading) => document(heading).text().includes('How we got these numbers')).length, 0);
});

test('3D-only posts without Amritsar are hidden as drafts', async () => {
    const { POSTS } = await server.ssrLoadModule('/src/content/blog/index.js');
    const postsBySlug = Object.fromEntries(POSTS.map((post) => [post.slug, post]));

    for (const slug of hiddenThreeDPosts) {
        assert.equal(postsBySlug[slug]?.draft, true, slug);
        assert.ok(!renderer.publishedPaths.includes(`/blog/${slug}`), slug);
        const result = await renderer.render(`/blog/${slug}`);
        assert.equal(result.metadata.noIndex, true, slug);
        assert.equal(load(result.html)('h1').text().trim(), 'Page not found', slug);
    }
});

test('every internal page link resolves to a published route or permanent alias', async () => {
    const config = JSON.parse(await readFile('vercel.json', 'utf8'));
    const published = new Set(renderer.publishedPaths);
    const aliases = new Map(config.redirects.map(({ source, destination }) => [source, destination]));
    const broken = new Set();
    const origin = 'https://slateconcepts.com';

    for (const pathname of renderer.publishedPaths) {
        const { html } = await renderer.render(pathname);
        const document = load(html);
        document('a[href]').each((_, element) => {
            const href = document(element).attr('href');
            const url = new URL(href, `${origin}${pathname}`);
            if (!['https:', 'http:'].includes(url.protocol)) return;
            if (!['slateconcepts.com', 'www.slateconcepts.com'].includes(url.hostname)) return;
            const target = url.pathname.replace(/\/$/, '') || '/';
            const destination = aliases.get(target) || target;
            if (!published.has(destination)) broken.add(`${pathname} -> ${href}`);
        });
    }

    assert.deepEqual([...broken], [], 'Internal links must not point to drafts, scheduled posts or missing pages');
});

test('every published page has complete initial HTML and matching metadata', async () => {
    for (const pathname of renderer.publishedPaths) {
        const file = pathname === '/' ? 'dist/index.html' : `dist${pathname}.html`;
        const document = load(await readFile(file, 'utf8'));
        assert.equal(document('h1').length, 1, pathname);
        assert.ok(document('h1').text().trim(), pathname);
        assert.equal(document('link[rel="canonical"]').length, 1, pathname);
        assert.equal(document('link[rel="canonical"]').attr('href'), `https://slateconcepts.com${pathname}`);
        assert.equal(document('meta[property="og:url"]').attr('content'), `https://slateconcepts.com${pathname}`);
        assert.match(document('meta[property="og:image"]').attr('content'), /^https:\/\//);
        assert.doesNotMatch(document('meta[name="robots"]').attr('content'), /noindex/);
        assert.equal(document('#root').attr('data-prerendered'), 'true');
        assert.equal(document('.seo-prerender').length, 0);
        assert.equal(document('#root template, #root [hidden]').length, 0, pathname);
        document('script[type="application/ld+json"]').each((index, element) => {
            const data = JSON.parse(document(element).text());
            for (const node of data['@graph'] || [data]) {
                if (node['@type'] === 'Article' && node.image) assert.match(node.image, /^https:\/\/[^ ]+$/);
            }
        });
    }
});

test('sitemap contains exactly the published canonical inventory, without invented modification dates', async () => {
    const sitemap = load(await readFile('dist/sitemap.xml', 'utf8'), { xml: true });
    const paths = sitemap('loc').map((index, element) => new URL(sitemap(element).text()).pathname).get();
    assert.deepEqual(paths.sort(), [...renderer.publishedPaths].sort());
    assert.equal(sitemap('lastmod').length, 0);
    assert.ok(!paths.includes('/blog/3d-rendering-cost'));
    for (const slug of hiddenThreeDPosts) assert.ok(!paths.includes(`/blog/${slug}`), slug);
});

test('furniture portfolio uses image markup rather than product rich-result markup', async () => {
    const result = await renderer.render('/furniture');
    const { GALLERY_IMAGES } = await server.ssrLoadModule('/src/config/galleryManifest.js');
    const items = GALLERY_IMAGES.filter(item => item.theme === 'Furniture');
    const built = load(await readFile('dist/furniture.html', 'utf8'));
    const builtSchema = JSON.parse(built('#seo-jsonld-page').text());

    assert.deepEqual(builtSchema, JSON.parse(JSON.stringify(result.metadata.jsonLd)));
    assert.equal(builtSchema['@type'], 'CollectionPage');
    assert.equal(builtSchema.url, 'https://slateconcepts.com/furniture');
    const images = builtSchema.hasPart.filter(item => item['@type'] === 'ImageObject');
    assert.equal(images.length, items.length);
    for (const [index, image] of images.entries()) {
        assert.ok(image.name);
        assert.equal(image.contentUrl, new URL(items[index].src, 'https://slateconcepts.com').href);
        assert.deepEqual(image.creator, { '@id': 'https://slateconcepts.com/#org' });
    }

    function assertNoProducts(value) {
        if (!value || typeof value !== 'object') return;
        const types = [value['@type']].flat();
        assert.ok(!types.includes('Product') && !types.includes('ProductGroup'), 'Portfolio must not declare products');
        for (const child of Object.values(value)) assertNoProducts(child);
    }
    built('script[type="application/ld+json"]').each((index, element) => {
        assertNoProducts(JSON.parse(built(element).text()));
    });
});

test('deployment uses native static routing and keeps permanent aliases', async () => {
    const config = JSON.parse(await readFile('vercel.json', 'utf8'));
    assert.equal(config.cleanUrls, true);
    assert.equal(config.rewrites, undefined);
    assert.ok(config.redirects.some(item => item.source === '/gallery' && item.destination === '/portfolio' && item.permanent));
    assert.ok(config.redirects.some(item => item.source === '/privacy' && item.destination === '/privacy-policy' && item.permanent));
    const document = load(await readFile('dist/404.html', 'utf8'));
    assert.match(document('meta[name="robots"]').attr('content'), /noindex/);
    assert.equal(document('h1').text().trim(), 'Page not found');
    assert.equal(document('link[rel="canonical"]').length, 0);
});

for (const pathname of ['/not-a-page', '/services/not-a-service', '/locations/not-a-city', '/industries/not-an-industry', '/blog/not-a-post', '/blog/3d-rendering-cost', '/portfolio/not-a-project']) {
    test(`invalid or unpublished route stays not found: ${pathname}`, async () => {
        const result = await renderer.render(pathname);
        assert.equal(result.metadata.noIndex, true);
        assert.equal(load(result.html)('h1').text().trim(), 'Page not found');
    });
}