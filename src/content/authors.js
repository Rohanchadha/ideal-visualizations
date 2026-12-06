// Author profiles for blog bylines and Article schema. The `id` matches the
// Person entity on /about so Google can connect posts to one named architect.
import { SITE_URL, ORG_ID } from '../config/seo';

export const AUTHORS = {
    Danish: {
        id: `${SITE_URL}/about#danish-seth`,
        name: 'Danish Seth',
        credentials: 'B.Arch, CoA-registered architect',
        role: 'Principal Architect, Slate Concepts',
        path: '/about',
    },
    Mansi: {
        id: `${SITE_URL}/about#mansi-seth`,
        name: 'Mansi Seth',
        credentials: 'Interiors & marketing',
        role: 'Interiors Lead, Slate Concepts',
        path: '/about',
    },
};

export const authorOf = (key) => AUTHORS[key] || AUTHORS.Danish;

export const authorSchema = (key) => {
    const a = authorOf(key);
    return { '@type': 'Person', '@id': a.id, name: a.name, jobTitle: a.role, url: `${SITE_URL}${a.path}`, worksFor: { '@id': ORG_ID } };
};
