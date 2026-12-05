// Add your novels and chapters here.
// Each chapter's `body` is an array of paragraphs.
export const novels = [
  {
    slug: 'who-would-fall-in-love-after-being-reborn',
    title: 'Who Would Fall in Love After Being Reborn?',
    original: '都重生了谁还谈恋爱啊',
    status: 'ongoing',
    genres: ['Comedy', 'Romance', 'Slice of Life', 'Rebirth'],
    hue: 340,
    added: '2026-12-06',
    synopsis:
      'Sent back in time to his youth, a weary businessman decides he is done chasing unrequited love. With memories of the future in hand, he plans to focus on building his fortune and living freely—though romance seems determined to get in his way.',
    chapters: [
      {
        title: 'Chapter 1 (Coming Soon)',
        date: '2026-12-06',
        body: [
          'Your translation for Chapter 1 goes here. Edit src/data/novels.js to replace this placeholder with your translated paragraphs.',
        ],
      },
    ],
  },
];

export const allGenres = [...new Set(novels.flatMap((n) => n.genres))].sort();
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const chapterCount = (n) => n.chapters.length;
export const latestChapters = () =>
  novels
    .flatMap((n) => n.chapters.map((c, i) => ({ novel: n, number: i + 1, ...c })))
    .sort((a, b) => b.date.localeCompare(a.date));
