// Prints the blog posts whose publish date is today (India time) and, in GitHub
// Actions, sets the `due` output so the scheduled-publish workflow only
// redeploys on days when a post actually goes live.
//   node scripts/due-posts.mjs            -> checks today
//   node scripts/due-posts.mjs 2026-12-10 -> checks a given date

import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { istDate } from '../src/config/publishDate.js';

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const postsDir = path.join(root, 'src/content/blog/posts');
const day = process.argv[2] || istDate();

const due = fs.readdirSync(postsDir)
    .filter((f) => f.endsWith('.jsx'))
    .map((f) => {
        const txt = fs.readFileSync(path.join(postsDir, f), 'utf8');
        return {
            slug: f.replace(/\.jsx$/, ''),
            date: txt.match(/date:\s*'([^']+)'/)?.[1],
            draft: /draft:\s*true/.test(txt),
        };
    })
    .filter((p) => p.date === day && !p.draft);

console.log(due.length ? `Due on ${day}: ${due.map((p) => p.slug).join(', ')}` : `Nothing due on ${day}`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `due=${due.length > 0}\n`);
