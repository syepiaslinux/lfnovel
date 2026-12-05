// Batch translate extracted EPUB chapters (raw-chapters/<slug>/chapter-XXXX.json)
// into Indonesian JSON files (src/data/chapters/<slug>/chapter-N.json) using Gemini API.
//
// Usage (PowerShell):
//   $env:GEMINI_API_KEY = "YOUR_API_KEY"
//   node scripts/translate.mjs 4 20
//
// Arguments: [startChapter] [endChapter] [slug]

import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const START = Number(process.argv[2] || 4);
const END = Number(process.argv[3] || START + 4);
const SLUG = process.argv[4] || 'who-would-fall-in-love-after-being-reborn';

if (!API_KEY) {
  console.error('Set GEMINI_API_KEY terlebih dahulu. Contoh (PowerShell):\n  $env:GEMINI_API_KEY="AIza..."\n  node scripts/translate.mjs 4 10');
  process.exit(1);
}

const rawDir = path.resolve('raw-chapters', SLUG);
const outDir = path.resolve('src/data/chapters', SLUG);
fs.mkdirSync(outDir, { recursive: true });

const SYSTEM = `Kamu adalah penerjemah novel web Tiongkok ke Bahasa Indonesia yang natural, luwes, dan enak dibaca.
Aturan:
- Pertahankan nama tokoh dalam Pinyin (mis. Jiang Qin, Chu Siqi, Guo Zihang, Qin Zi'ang, Yuan Youqin, Jiang Zhenghong).
- Gunakan Bahasa Indonesia yang mengalir alami dan sesuai nuansa komedi/santai novel aslinya, jangan kaku seperti terjemahan mesin.
- Balas HANYA JSON valid dengan format: {"title": "Judul bab tanpa 'Bab X'", "body": ["paragraf 1", "paragraf 2", ...]}.
- Jumlah paragraf harus sama dengan teks asli.`;

async function translateChapter(raw) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: JSON.stringify({ title: raw.title, body: raw.body }) }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return JSON.parse(text);
}

const today = new Date().toISOString().slice(0, 10);
for (let n = START; n <= END; n++) {
  const rawFile = path.join(rawDir, `chapter-${String(n).padStart(4, '0')}.json`);
  const outFile = path.join(outDir, `chapter-${n}.json`);
  if (!fs.existsSync(rawFile)) {
    console.log(`Skip chapter ${n}: file mentah tidak ditemukan.`);
    continue;
  }
  if (fs.existsSync(outFile)) {
    console.log(`Skip chapter ${n}: sudah diterjemahkan.`);
    continue;
  }
  const raw = JSON.parse(fs.readFileSync(rawFile, 'utf8'));
  console.log(`Menerjemahkan Chapter ${n} (${raw.title})...`);
  try {
    const tr = await translateChapter(raw);
    const out = { number: n, title: tr.title, date: today, body: tr.body };
    fs.writeFileSync(outFile, JSON.stringify(out, null, 2) + '\n', 'utf8');
    console.log(`  ✓ Tersimpan: ${outFile}`);
  } catch (err) {
    console.error(`  ✗ Gagal Chapter ${n}:`, err.message);
  }
  await new Promise((r) => setTimeout(r, 1500));
}
