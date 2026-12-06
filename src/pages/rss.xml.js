import { latestChapters } from '../data/novels.js';
import { SITE } from '../config.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = latestChapters().slice(0, 30);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(SITE.name)}</title>
  <link>${SITE.url}/</link>
  <description>${esc(SITE.description)}</description>
  <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${items.map((u) => {
  const link = `${SITE.url}/novels/${u.novel.slug}/chapter-${u.number}/`;
  return `  <item><title>${esc(`${u.novel.title} — Chapter ${u.number}: ${u.title}`)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(u.date).toUTCString()}</pubDate></item>`;
}).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
