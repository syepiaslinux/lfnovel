// Auto-load translated chapter JSON files from src/data/chapters/<slug>/chapter-*.json
const chapterModules = import.meta.glob('./chapters/*/*.json', { eager: true });

function loadChapters(slug) {
  return Object.entries(chapterModules)
    .filter(([path]) => path.startsWith(`./chapters/${slug}/`))
    .map(([, mod]) => mod.default ?? mod)
    .sort((a, b) => a.number - b.number);
}

const catalog = [
  {
    slug: 'who-would-fall-in-love-after-being-reborn',
    title: 'Who Would Fall in Love After Being Reborn?',
    original: '都重生了谁谈恋爱啊',
    author: 'Cuo Na Er Le (错哪儿了)',
    status: 'completed',
    genres: ['Comedy', 'Romance', 'Slice of Life', 'Rebirth'],
    cover: '/covers/who-would-fall-in-love-after-being-reborn.jpg',
    hue: 340,
    added: '2026-12-06',
    synopsis:
      'Banting tulang sampai usia 38 tahun tetap tak mampu beli rumah, mau menikah malah diminta mahar 300 ribu yuan. Hidup berhemat separuh umur hingga hampir tumbang karena kerja keras, tapi ke mana perginya semua uang itu? Siapa yang sebenarnya meraup keuntungan? Membawa segudang kekesalan, Jiang Qin terlahir kembali ke usia 18 tahun. Begitu membuka mata, hanya satu hal di benaknya: membangun bisnis dan mencari uang. Langkah pertama, merebut kembali surat cinta yang sudah terlanjur dikirim, membaliknya, lalu menulis tiga baris kalimat di depan tatapan terkejut sang primadona sekolah: Kerja jadi budak korporat? Mustahil! Aku hanya ingin bebas finansial, tak akan pernah jadi budak lagi! Soal pacaran? Anjing pun ogah!',
  },
];

export const novels = catalog.map((n) => ({
  ...n,
  chapters: loadChapters(n.slug),
}));

export const allGenres = [...new Set(novels.flatMap((n) => n.genres))].sort();
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const chapterCount = (n) => n.chapters.length;
export const latestChapters = () =>
  novels
    .flatMap((n) => n.chapters.map((c) => ({ novel: n, number: c.number, ...c })))
    .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
