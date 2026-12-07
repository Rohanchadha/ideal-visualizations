// Centralized site contact + service info
export const CONTACT = {
    businessName: 'Slate Concepts',
    workingHours: 'Every day, 10 AM to 7:30 PM IST',
    visitPolicy: 'Walk-ins are welcome. Appointments are preferred.',
    phone: '+91 9646724313',
    phoneRaw: '919646724313', // for wa.me / tel: links
    email: 'danish@slateconcepts.com',
    address: 'A.G.A, Shopping Complex, 23, Taylor Road, INA Colony, Amritsar, Punjab 143001',
    mapsLocation: 'https://share.google/Ut2bc2eRpk6ajvmFV',
    plusCode: 'JVQF+Q2 Amritsar, Punjab',
    instagram: 'https://www.instagram.com/slate.concepts/',
    behance: 'https://www.behance.net/idealvisuali',
    linkedin: 'https://www.linkedin.com/in/danish-seth-59a3601b6/',
    whatsappMessage: "Hi Slate Concepts! I'd like to discuss a project.",
};

// Editable brief prefilled into WhatsApp. Every line is optional for the
// visitor — it is a prompt, not a required form.
export const WHATSAPP_PROJECT_BRIEF = [
    "Hi Slate Concepts! I'd like to discuss a project.",
    'City:',
    'Approximate plot size (e.g. gaj) or built-up area (e.g. sq ft):',
    'Service needed (architecture, interiors, turnkey or visualization):',
    'Expected investment range:',
    'Preferred start date:',
].join('\n');

export const whatsappLink = (msg = CONTACT.whatsappMessage) =>
    `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(msg)}`;

// Priority residential service cities. Amritsar is the studio base.
export const PRIORITY_CITIES = ['Amritsar', 'Jalandhar', 'Ludhiana', 'Chandigarh', 'Batala', 'Gurdaspur', 'Beas'];
export const STUDIO_BASE_CITY = 'Amritsar';

// Lead form endpoint — handled by api/callback.js (Vercel Serverless Function
// using nodemailer + SMTP). Configure SMTP_* env vars in Vercel dashboard.
export const CALLBACK_ENDPOINT = '/api/callback';

export const SERVICES_OFFERED = [
    'Architecture Planning',
    'Elevation Designing',
    'Interior Designing',
    'Turnkey Projects',
    'Exterior Renders',
    'Interior Renders',
    'Walkthroughs',
    '360 Views',
    'Photoshop Rendered Plans',
    'Other',
];

// Compact country list with phone codes & a curated list of cities
export const COUNTRIES = [
    {
        code: 'IN', name: 'India', dial: '+91',
        cities: ['Amritsar', 'Tarn Taran', 'Batala', 'Gurdaspur', 'Beas', 'Pathankot', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Chandigarh', 'Mohali', 'Bathinda', 'Other']
    },
    { code: 'AE', name: 'UAE', dial: '+971', cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Other'] },
    { code: 'US', name: 'United States', dial: '+1', cities: ['New York', 'Los Angeles', 'San Francisco', 'Chicago', 'Houston', 'Other'] },
    { code: 'GB', name: 'United Kingdom', dial: '+44', cities: ['London', 'Manchester', 'Birmingham', 'Other'] },
    { code: 'CA', name: 'Canada', dial: '+1', cities: ['Toronto', 'Vancouver', 'Calgary', 'Montreal', 'Other'] },
    { code: 'AU', name: 'Australia', dial: '+61', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Other'] },
    { code: 'SG', name: 'Singapore', dial: '+65', cities: ['Singapore', 'Other'] },
    { code: 'SA', name: 'Saudi Arabia', dial: '+966', cities: ['Riyadh', 'Jeddah', 'Dammam', 'Other'] },
    { code: 'QA', name: 'Qatar', dial: '+974', cities: ['Doha', 'Other'] },
    { code: 'OTHER', name: 'Other', dial: '+', cities: ['Other'] },
];

// Gallery assets are auto-generated from /public/gallery/{images,videos}
// via scripts/build-gallery-manifest.js (runs on predev / prebuild).
export { GALLERY_IMAGES, GALLERY_VIDEOS } from './galleryManifest';
