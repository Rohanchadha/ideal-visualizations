# Blog SEO guidelines

Every blog post on slateconcepts.com follows these rules: new posts, updates to old posts, drafts
and scheduled posts. They combine Google's helpful-content and E-E-A-T guidance with what works on
pages that rank well for fresh searches. The page layout (`src/pages/BlogPost.jsx`) already does
the structural parts; the writer supplies the content and the fields in `meta`.

The plan for what to write, and when, is in [SEO-CONTENT-PLAN.md](./SEO-CONTENT-PLAN.md).

## 1. Before you write

- **One search, one post.** Pick the main search phrase (`keyword`) from real data: Search Console
  queries, Google autocomplete, People Also Ask. Do not write two posts for the same phrase.
- **Know the answer.** If you cannot state the answer in one or two sentences, research more
  before writing.
- **Primary sources.** Rules, fees and figures come from government gazettes, the Council of
  Architecture, BIS, RBI, IMD, CGWB or the approving authority. Other blogs are not sources.
- **Our own experience.** Each post needs something only we can say: a project, a site photo, a
  real number from our work, a mistake we have seen. If we have nothing, we are not ready to write
  it.

## 2. Fields every post sets in `meta`

| Field | Rule |
|---|---|
| `title` | The H1. Plain, specific, contains the main phrase. |
| `seoTitle` | Main phrase first, then `| Slate Concepts`. Add the **year in brackets** only when the content is time-sensitive (costs, fees, rules) and has been checked that year, e.g. `(2026)`. |
| `description` | **Answer first**, in about 150 characters: state the actual answer or number, then what the post covers. |
| `keyPoints` | **3–5 one-sentence takeaways**, shown in the "Key points" box at the top. Concrete numbers, steps or verdicts from the post itself. Nothing that is not in the body. |
| `related` | 2–3 slugs of the most useful next guides. Shown as "Related guides" near the top, topped up with published posts in the same `category`. Unpublished slugs are skipped, and the box is hidden when nothing relevant is live. |
| `quickLinks` | Optional. Jump links to tools on the page, e.g. `[{ label: 'Jump to the cost calculator', href: '#calculator' }]`. |
| `date` | Publish date. A future date schedules the post (see section 7). |
| `updated` | Set **only** when the content materially changed (new figures, new rules, new section). Never to fake freshness. |
| `author` | `Danish` (architecture, approvals, construction) or `Mansi` (interiors). The byline, credentials and date show under the title. |
| `faq` | 4–7 real questions, plain-text answers. The same array is rendered on the page and as FAQ schema. |
| `image` + `imageAlt` | A real Slate project image, with a descriptive alt text (what it shows and where). No stock images. |
| `draft` | `true` while prices, rates or claims await owner confirmation. |

## 3. Page structure

The layout renders, in order: breadcrumb → H1 → byline with credentials and published/updated date
→ hero image → **Key points** → **Related guides** → **On this page** (table of contents built
automatically from the H2s) → body → byline → read next.

The body should follow this pattern:

1. **Short answer** paragraph first: the answer, with the key numbers in bold.
2. One short paragraph on what the post covers and who it is for.
3. **H2 sections**, each with a clear, descriptive heading. Each section: 2–4 sentences, then a
   **table, list or worked example**. Tables are the content Google most often lifts into results.
4. Use the main phrase naturally in a few headings, not in every one.
5. Figures (`<PostFigure>`) of our own work, with alt text and a caption that adds information.
6. A call to action (WhatsApp prompt) near the end.
7. `<PostFaq>` and, for any post with rules or figures, `<PostSources>` with the date checked.

Rules for the body:

- Write in plain English, for a homeowner. Explain terms the first time (FAR, setback, mumty).
- Use Punjab units people search in: **gaj, marla, kanal**, with sq ft and m² alongside.
- Every number has a source, an "as of" date, or is clearly labelled as our own rate or estimate.
- Use the H2 element only for real sections (it feeds the table of contents). Use H3 below it.
- Keep post components hook-free. The table of contents reads the headings during render.
- Add `id` attributes to tools so they can be linked, e.g. `<div id="calculator">`.

## 4. E-E-A-T

- **Experience:** real projects, site photos, what we saw on site. Reviewer notes in the file say
  where a real example is still needed; do not invent one.
- **Expertise:** posts are written or reviewed by Danish Seth, B.Arch, CoA-registered. Bylines
  link to `/about`, and the Article schema includes the author's name, job title and URL.
- **Authoritativeness:** cite primary sources; link out to them in `<PostSources>`.
- **Trust:**
  - Show the date the figures were checked.
  - State our assumptions.
  - No superlatives such as "best architect" or "No. 1", in line with the CoA's professional conduct rules.
  - Say when something is general information and not legal or tax advice.

## 5. Freshness

- Show the real update date. Change `updated` only for material changes.
- Review time-sensitive posts (costs, fees, approvals) **every quarter** and **every January**.
  In January, recheck the figures, then change the year in `seoTitle`, `AS_OF` and the text.
- When a post is updated with new yearly figures, keep the old ones in a **"vs last year" table**
  (for example 2026 vs 2027 rates). It is useful to readers and is content competitors cannot copy.
- When rules change (as when the 2025 Unified Building Rules were withdrawn), update affected
  posts the same week and say what changed at the top.

## 6. Internal links

- Link to 2–4 related guides in the body using `<PostLink slug="...">`, which shows plain text
  until the target post is live, so scheduled posts never link to a 404.
- Set `related` in `meta` for the box near the top.
- Link to the matching service page (`/services/...`) and the Amritsar page where relevant.
- Add new guides to the relevant service or location page's guide list.
- Use descriptive link text ("our guide to building plan approval in Amritsar"), never "click here".

## 7. Publishing steadily

- Publish **one post a week** (Thursday). Write ahead and give each post a future `date`; it goes
  live automatically on that date (`.github/workflows/scheduled-publish.yml`).
- Do not publish a batch at once. A steady weekly rhythm tells Google the site is maintained.
- After publishing, request indexing in Search Console and share the post on Google Business
  Profile, Instagram and WhatsApp.

## 8. Do not

- Create near-identical "architect in <town>" pages (doorway pages).
- Repeat the main phrase in every heading, or stuff keywords in alt text.
- Add long lists of unrelated links (directories, menus) inside the post.
- Publish prices or fees that the owner has not confirmed.
- Copy text from other sites. Learn from their structure, write our own content.
- Change `date` or `updated` without changing the content.

## 9. Checklist before publishing

- [ ] Main phrase chosen and not already targeted by another post.
- [ ] `seoTitle`, answer-first `description`, `keyPoints`, `related`, `faq` and `imageAlt` set.
- [ ] Short answer at the top; every H2 section has a table, list or example.
- [ ] Facts checked against primary sources; `<PostSources>` with the date checked.
- [ ] At least one real Slate example, photo or note from site.
- [ ] 2–4 `<PostLink>`s to other guides, plus a service page link.
- [ ] Prices and fees confirmed by the owner (otherwise `draft: true`).
- [ ] `npm run build` passes; preview with `?preview=1` and check the key points, table of
      contents and links.
