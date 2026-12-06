// Blog post registry. Each post is a dedicated module under ./posts/<slug>.jsx
// exporting `meta` and a default content component.

import { istDate, isScheduled } from '../../config/publishDate.js';
import * as p1 from './posts/what-is-architectural-visualization.jsx';
import * as p2 from './posts/3d-rendering-cost.jsx';
import * as p3 from './posts/exterior-vs-interior-rendering.jsx';
import * as p4 from './posts/outsource-3d-rendering-architecture-firms.jsx';
import * as p5 from './posts/walkthrough-vs-360-tour.jsx';
import * as p6 from './posts/3d-rendering-turnaround-time.jsx';
import * as p7 from './posts/in-house-vs-outsource-rendering.jsx';
import * as p8 from './posts/before-after-3d-rendering.jsx';
import * as p9 from './posts/files-for-3d-rendering.jsx';
import * as p10 from './posts/vray-vs-corona-vs-lumion.jsx';
import * as p11 from './posts/3d-rendering-real-estate-presales.jsx';
import * as p12 from './posts/3d-rendering-process.jsx';
import * as p13 from './posts/hiring-3d-rendering-studio.jsx';
import * as p14 from './posts/3d-rendering-for-interior-designers.jsx';
import * as p15 from './posts/best-3d-rendering-studio-india.jsx';
import * as p16 from './posts/roi-of-3d-rendering.jsx';
import * as p17 from './posts/types-of-3d-rendering.jsx';
import * as p18 from './posts/3d-rendering-studio-dubai.jsx';
import * as p19 from './posts/outsource-3d-rendering-india-usa-canada.jsx';
import * as p20 from './posts/3d-rendering-portfolio-showcase.jsx';
import * as p21 from './posts/case-study-ideal-home-designers-amritsar.jsx';
import * as p22 from './posts/case-study-concept-designs-ottawa.jsx';
import * as p23 from './posts/case-study-kitchen-decor-amritsar.jsx';
import * as p24 from './posts/case-study-design-anthem-forum-mohali.jsx';
import * as p25 from './posts/house-construction-cost-per-sq-ft-amritsar.jsx';
import * as p26 from './posts/building-plan-approval-amritsar.jsx';
import * as p27 from './posts/what-can-you-build-on-your-plot-punjab.jsx';
import * as p28 from './posts/architect-fees-amritsar.jsx';
import * as p29 from './posts/building-a-house-near-amritsar.jsx';
import * as p30 from './posts/interior-design-cost-amritsar.jsx';
import * as p31 from './posts/nri-guide-building-house-punjab.jsx';

const modules = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27, p28, p29, p30, p31];

export const PUBLISH_CUTOFF = import.meta.env?.VITE_PUBLISH_DATE || istDate();

// Future-dated posts count as drafts until their date, so they can be written in
// advance and go live on schedule (see .github/workflows/scheduled-publish.yml).
export const POSTS = modules.map((m) => ({
    ...m.meta,
    draft: !!m.meta.draft || isScheduled(m.meta.date, PUBLISH_CUTOFF),
    Content: m.default,
}));
export const POST_BY_SLUG = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

// Sorted by date desc for blog index
export const POSTS_BY_DATE = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
