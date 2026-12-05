import { novels } from '../data/novels.js';
import { SITE } from '../config.js';

const paths = ['/', '/novels/', '/latest-updates/', '/genres/', '/completed/', '/about/', '/contact/', '/privacy/', '/terms/',
  ...novels.flatMap((n) => [`/novels/${n.slug}/`, ...n.chapters.map((_, i) => `/novels/${n.slug}/chapter-${i + 1}/`)])];

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${SITE.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
