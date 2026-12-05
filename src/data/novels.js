// Sample data. Replace with your own novels and chapters.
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
  {
    slug: 'the-lantern-keeper',
    title: 'The Lantern Keeper',
    original: '守灯人',
    status: 'ongoing',
    genres: ['Fantasy', 'Adventure'],
    hue: 28,
    added: '2026-12-04',
    synopsis:
      'In a mountain village where the night never fully falls, a young keeper tends the last lantern that holds back the dark. When the flame begins to fade, she must travel to the Sea of Mist to find its source.',
    chapters: [
      {
        title: 'The Last Flame',
        date: '2026-12-02',
        body: [
          'The village of Qingshi sat so high in the mountains that clouds drifted through its streets like sleepy cattle.',
          'Every evening Lin Yue climbed the hundred and eight steps to the lantern tower. Her grandfather had climbed them before her, and his father before him.',
          '"Keep it small, keep it steady," her grandfather used to say. "A lantern does not fight the dark. It simply refuses to leave."',
          'Tonight the flame trembled. Lin Yue cupped her hands around it and felt, for the first time in her life, that it was afraid.',
        ],
      },
      {
        title: 'A Guest from the Mist',
        date: '2026-12-03',
        body: [
          'The stranger arrived at dawn, his straw cloak beaded with grey water.',
          '"I have walked three days from the Sea of Mist," he said. "The old lights are going out, one by one. Yours is the last."',
          'Lin Yue poured him tea and said nothing. Her hands, however, would not stop shaking.',
        ],
      },
      {
        title: 'The Road Down',
        date: '2026-12-04',
        body: [
          'She left before the village woke, a small oil lamp wrapped in her sleeve and her grandfather\'s map folded against her heart.',
          'At the bottom of the hundred and eighth step she turned once, to look at the tower. Its light was a single gold grain against the sky.',
          'Then she walked into the mist, and the mist, politely, made way.',
        ],
      },
    ],
  },
  {
    slug: 'letters-from-the-river-city',
    title: 'Letters from the River City',
    original: '江城来信',
    status: 'completed',
    genres: ['Romance', 'Historical', 'Drama'],
    hue: 200,
    added: '2026-11-28',
    synopsis:
      'Two scholars in separate cities begin an exchange of letters over a lost poem. Across a single autumn their words grow warmer than either dares to admit.',
    chapters: [
      {
        title: 'The First Letter',
        date: '2026-11-26',
        body: [
          'Sir, forgive a stranger for writing. I found your poem pressed inside a second-hand book, and its last line was missing.',
          'I have tried a dozen endings and none of them are right. Perhaps you remember what the river said.',
          'Yours, in curiosity, Shen Wan.',
        ],
      },
      {
        title: 'The River Said Nothing',
        date: '2026-11-27',
        body: [
          'Madam, the river said nothing. That is the ending. I was young and thought silence a kind of answer.',
          'But your dozen endings interest me greatly. Send me the worst one.',
          'Yours, Cheng Yu.',
        ],
      },
      {
        title: 'Autumn Rain',
        date: '2026-11-28',
        body: [
          'It has rained for nine days and I have read your letters nine times each.',
          'I am told the river city floods in autumn. Please tell me you are on high ground.',
          'If you are not, I am already on the road.',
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
