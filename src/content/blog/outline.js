import { Children, Fragment, cloneElement, isValidElement } from 'react';
import { PostFaq, PostSources } from '../../components/PostParts';

// Builds the on-page table of contents from a post's <h2> headings during
// render, so it is present in the prerendered HTML (no client-side DOM scan).
// Post components must stay hook-free for this to be safe to call directly.

const textOf = (node) => {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textOf).join('');
    if (isValidElement(node)) return textOf(node.props.children);
    return '';
};

const slugify = (s) => s.toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'section';

export function outlinePost(Content) {
    const headings = [];
    const used = new Set();
    const add = (id, text) => {
        let unique = id;
        for (let i = 2; used.has(unique); i++) unique = `${id}-${i}`;
        used.add(unique);
        headings.push({ id: unique, text });
        return unique;
    };

    const walk = (node) => {
        if (Array.isArray(node)) return node.map(walk);
        if (!isValidElement(node)) return node;
        const { type, props } = node;
        if (type === 'h2') {
            const text = textOf(props.children).trim();
            const id = add(props.id || slugify(text), text);
            return id === props.id ? node : cloneElement(node, { id });
        }
        if (type === PostFaq) { add(props.id || 'faq', 'Frequently asked questions'); return node; }
        if (type === PostSources) { add('sources', 'Sources'); return node; }
        if ((typeof type === 'string' || type === Fragment) && props.children != null) {
            return cloneElement(node, undefined, ...Children.toArray(props.children).map(walk));
        }
        return node;
    };

    const body = walk(Content());
    return { body, headings };
}
