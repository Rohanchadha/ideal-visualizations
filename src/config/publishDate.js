// Scheduled publishing: a blog post whose `date` is after the publish cut-off
// is treated as a draft (hidden, not prerendered, not in the sitemap). The
// cut-off is today's date in India, fixed at build time so the prerendered HTML
// and the client bundle agree. A daily GitHub Action redeploys when a post is due.

export function istDate(now = new Date()) {
    return new Date(now.getTime() + 330 * 60 * 1000).toISOString().slice(0, 10);
}

export const isScheduled = (date, cutoff) => !!date && date > cutoff;
