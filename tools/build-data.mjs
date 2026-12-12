// Mengurai Mock1.txt, Soal-Mock2-4.txt, dan tools/new/<id>/index.mjs, menggabungkan kunci dan pembahasan, lalu menulis data.js.
// Jalankan dari folder proyek: node tools/build-data.mjs  (PARTIAL=1 melewatkan pembahasan panjang yang belum ada)
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { m1Why, m1Fixes, readingEdits, readingNotes } from './notes.mjs';
import { mocks } from './keys-mock2-4.mjs';
import { reshuffle } from './reshuffle.mjs';
import { L, problems, fail, underline, highlight, checkSection, checkPassages, swMore, rMore, newTest } from './lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PARTIAL = process.env.PARTIAL === '1';
// CHECK=m2-sw atau CHECK=m1-r memeriksa satu berkas pembahasan saja, tanpa menulis data.js.
const CHECK = process.env.CHECK;
const need = (sec) => (CHECK ? CHECK === sec : !PARTIAL);
const read = (f) => readFileSync(join(root, f), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && l !== '{\\rtf1}');
const load = async (path) => (await import(pathToFileURL(path).href)).default;

const EXPLAIN = {};
for (const id of ['m1', 'm2', 'm3', 'm4']) {
  EXPLAIN[id] = {};
  for (const [kind, file] of [['sw', `${id}.mjs`], ['r', `${id}-r.mjs`]]) {
    const path = join(root, 'tools', 'explain', file);
    if (CHECK && CHECK !== `${id}-${kind}`) continue;
    if (existsSync(path)) EXPLAIN[id][kind] = await load(path);
  }
}

// ---------- Mock 1 ----------
const m1 = read('Mock1.txt');
const at = (prefix) => m1.findIndex((l) => l.startsWith(prefix));
const iStruct = at('STRUCTURE (Questions'), iError = at('STRUCTURE — ERROR IDENTIFICATION'), iReading = at('READING (Questions'), iKey = at('ANSWER KEY');

function parseMock1Items(block) {
  const items = [];
  let directions = '';
  for (const l of block) {
    const q = l.match(/^(\d+)\.\s+(.*)$/);
    const o = l.match(/^\(([A-D])\)\s+(.*)$/);
    if (l.startsWith('Directions:')) directions = l.replace(/^Directions:\s*/, '');
    else if (q) items.push({ n: +q[1], q: q[2], opts: [] });
    else if (o) items.at(-1).opts.push(o[2]);
    else fail(`Mock1: baris tak dikenal: ${l}`);
  }
  return { directions, items };
}

const structure = parseMock1Items(m1.slice(iStruct + 1, iError));
const written = parseMock1Items(m1.slice(iError + 1, iReading));

const m1Passages = [];
const m1Reading = [];
for (const l of m1.slice(iReading + 1, iKey)) {
  const p = l.match(/^Passage (\d+) \(Questions (\d+)–(\d+)\)$/);
  const q = l.match(/^(\d+)\.\s+(.*)$/);
  const o = l.match(/^\(([A-D])\)\s+(.*)$/);
  if (p) m1Passages.push({ title: `Passage ${p[1]}`, from: +p[2], to: +p[3], paras: [] });
  else if (q) m1Reading.push({ n: +q[1], passage: m1Passages.length - 1, q: q[2], opts: [] });
  else if (o) m1Reading.at(-1).opts.push(o[2]);
  else if (m1Reading.length && m1Reading.at(-1).passage === m1Passages.length - 1) fail(`Mock1: teks setelah soal: ${l}`);
  else m1Passages.at(-1).paras.push(l);
}

const m1Key = {}, m1Fix = {};
let keyPart = null;
for (const l of m1.slice(iKey + 1)) {
  if (/^Structure/.test(l)) keyPart = 's';
  else if (/^Reading/.test(l)) keyPart = 'r';
  else {
    const c = l.split('\t');
    if (/^\d+$/.test(c[0]) && /^[A-D]$/.test(c[1])) {
      m1Key[keyPart + c[0]] = c[1];
      if (c[2]) m1Fix[c[0]] = c[2];
    }
  }
}

const m1Sw = [...structure.items, ...written.items].map((it) => {
  const o = m1Fixes[it.n] || {};
  return {
    ...it, key: o.key ?? m1Key[`s${it.n}`], alt: o.alt, note: o.note, part: it.n <= 15 ? 0 : 1,
    fix: m1Fix[it.n], why: m1Why[it.n], u: it.n > 15 ? underline(`m1 soal ${it.n}`, it) : undefined,
  };
});
const m1R = m1Reading.map((it) => {
  const item = { ...it, key: m1Key[`r${it.n}`], ...readingEdits.m1[it.n] };
  return { ...item, hl: highlight(`m1 Reading ${it.n}`, item, m1Passages[it.passage]) };
});

// ---------- Mock 2–4 ----------
const pakets = {};
let cur = null, mode = null;
for (const l of read('Soal-Mock2-4.txt')) {
  const head = l.match(/^=+ PAKET (\d+)/);
  const sec = l.match(/^--- (Structure|Written Expression|Reading) (\d+)-(\d+)/);
  const q = l.match(/^(\d+)\.\s+(.*)$/);
  if (head) { cur = pakets[head[1]] = { sw: [], passages: [], r: [] }; mode = null; }
  else if (!cur) continue;
  else if (sec) {
    mode = sec[1] === 'Reading' ? 'r' : 'sw';
    if (mode === 'r') cur.passages.push({ title: `Passage ${cur.passages.length + 1}`, from: +sec[2], to: +sec[3], paras: [] });
  } else if (q && l.includes(' | ')) {
    const [text, ...opts] = q[2].split(' | ');
    const item = { n: +q[1], q: text, opts };
    if (mode === 'r') { item.passage = cur.passages.length - 1; cur.r.push(item); } else cur.sw.push(item);
  } else if (mode === 'r') cur.passages.at(-1).paras.push(l);
  else fail(`Soal-Mock2-4: baris tak dikenal: ${l}`);
}

function buildPaket(id) {
  const k = mocks[id];
  const src = pakets[k.paket];
  const notes = Object.fromEntries((readingNotes[id] || []).map((r) => [r.n, r]));
  const sw = src.sw.map((it) => {
    const free = (k.free || []).includes(it.n);
    return {
      ...it, key: k.s[it.n - 1], alt: k.alt?.[it.n], free: free || undefined, note: k.note?.[it.n], part: it.n <= 15 ? 0 : 1,
      fix: k.fix[it.n], why: k.why[it.n], u: it.n > 15 ? underline(`${id} soal ${it.n}`, it) : undefined,
    };
  });
  const r = src.r.map((it) => {
    const optFix = k.opts?.[`r${it.n}`];
    const opts = optFix ? it.opts.map((o, i) => optFix[i] ?? o) : it.opts;
    const fromNotes = notes[it.n];
    const key = k.r[it.n - 1] ?? fromNotes?.key;
    if (fromNotes && k.r[it.n - 1]) fail(`${id} Reading ${it.n}: kunci ganda`);
    const item = {
      ...it, opts, key, why: fromNotes?.why, note: k.note?.[`r${it.n}`],
      ...readingEdits[id]?.[it.n],
    };
    return { ...item, hl: highlight(`${id} Reading ${it.n}`, item, src.passages[it.passage], k.hl?.[`r${it.n}`]) };
  });
  sw.filter((it) => !it.why && !it.free).forEach((it) => fail(`${id} soal ${it.n} tanpa penjelasan`));
  sw.filter((it) => it.n > 15 && !it.fix && !it.free).forEach((it) => fail(`${id} soal ${it.n} tanpa perbaikan`));
  return { sw, r, passages: src.passages };
}

// ---------- Rakit ----------
const swParts = [
  { title: 'Structure', from: 1, to: 15, directions: structure.directions },
  { title: 'Written Expression', from: 16, to: 40, directions: written.directions },
];
const test = (id, title, sw, r, passages) => ({
  id, title,
  sections: [
    { id: `${id}-sw`, title: 'Structure & Written Expression', minutes: 25, parts: swParts, items: sw },
    { id: `${id}-r`, title: 'Reading', minutes: 55, parts: passages.map(({ title, from, to }) => ({ title, from, to })), passages, items: r },
  ],
});

const tests = [test('m1', 'Mock Test 1', m1Sw, m1R, m1Passages)];
for (const id of ['m2', 'm3', 'm4']) {
  const b = buildPaket(id);
  tests.push(test(id, mocks[id].title, b.sw, b.r, b.passages));
}
for (const t of tests) {
  const ex = EXPLAIN[t.id];
  for (const it of t.sections[0].items) it.more = swMore(`${t.id} soal ${it.n}`, it, ex.sw?.[it.n], need(`${t.id}-sw`));
  for (const it of t.sections[1].items) it.more = rMore(`${t.id} Reading ${it.n}`, it, ex.r?.[it.n], t.sections[1].passages[it.passage], need(`${t.id}-r`));
}

const newDir = join(root, 'tools', 'new');
const newIds = !CHECK && existsSync(newDir) ? readdirSync(newDir).filter((d) => /^m\d+$/.test(d) && existsSync(join(newDir, d, 'index.mjs'))).sort((a, b) => +a.slice(1) - +b.slice(1)) : [];
// Urutan kunci paket-paket ini hampir sama, sehingga pilihannya diacak saat build.
const PATTERNED = ['m16', 'm17', 'm18'];
for (const d of newIds) {
  const mod = await load(join(newDir, d, 'index.mjs'));
  const b = newTest(PATTERNED.includes(d) ? reshuffle(mod) : mod);
  tests.push(test(b.id, b.title, b.sw, b.r, b.passages));
}

for (const t of tests) {
  checkSection(`${t.id}-sw`, t.sections[0].items, 40);
  checkSection(`${t.id}-r`, t.sections[1].items, 50);
  if (t.sections[1].passages.length !== 5) fail(`${t.id}: ${t.sections[1].passages.length} bacaan`);
  checkPassages(t.id, t.sections[1].passages, t.sections[1].items);
}

// Urutan tampil: paket HOTS (m11) di posisi pertama, paket lain diacak. Id tetap agar progres tersimpan tidak berubah.
// Paket pengganti memakai id baru. Id yang dipensiunkan tetap diurai, tetapi tidak diterbitkan.
const RETIRED = ['m1', 'm2', 'm3', 'm13', 'm14'];
const ORDER = ['m11', 'm7', 'm19', 'm18', 'm9', 'm16', 'm20', 'm5', 'm10', 'm17', 'm12', 'm6', 'm4', 'm15', 'm8', 'm21', 'm22'];
if (!CHECK) {
  for (const id of RETIRED) tests.splice(tests.findIndex((t) => t.id === id), 1);
  const missing = ORDER.filter((id) => !tests.some((t) => t.id === id));
  if (missing.length || tests.length !== ORDER.length) fail(`urutan paket tidak cocok: ${missing.join(', ') || `${tests.length} paket`}`);
  tests.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  tests.forEach((t, i) => { t.title = `Mock Test ${i + 1}`; });
}

if (problems.length) {
  console.error(`${problems.length} masalah:\n${problems.join('\n')}`);
  process.exit(1);
}
if (CHECK) {
  console.log(`${CHECK}: OK`);
  process.exit(0);
}

writeFileSync(join(root, 'data.js'), `window.TOEFL = ${JSON.stringify({ tests })};\n`);
console.log(tests.map((t) => `${t.id}: ${t.sections.map((s) => `${s.items.length} soal ${s.title}`).join(', ')}`).join('\n'));
