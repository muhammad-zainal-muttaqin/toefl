// Menulis sumber soal per bagian (Mock 1-4) dari data.js untuk subagen pembahasan.
import { readFileSync, writeFileSync } from 'node:fs';
const [dataPath, outDir] = process.argv.slice(2);
const { tests } = JSON.parse(readFileSync(dataPath, 'utf8').replace(/^window\.TOEFL = /, '').replace(/;\s*$/, ''));
const L = ['A', 'B', 'C', 'D'];
const opts = (it) => it.opts.map((o, i) => `  (${L[i]}) ${o}`).join('\n');
for (const t of tests.filter((t) => ['m1', 'm2', 'm3', 'm4'].includes(t.id))) {
  const [sw, r] = t.sections;
  const swOut = sw.items.map((it) => [
    `### Soal ${it.n} (${it.n <= 15 ? 'Structure' : 'Written Expression'})`,
    it.q, opts(it),
    `Kunci: ${it.key}${it.alt ? ` (jawaban lain yang juga diterima: ${it.alt.join(', ')})` : ''}${it.free ? ' (SOAL CACAT: semua pilihan dinilai benar)' : ''}`,
    it.fix ? `Perbaikan: ${it.fix}` : '',
    it.why ? `Catatan singkat: ${it.why}` : '',
    it.note ? `Catatan sumber: ${it.note}` : '',
  ].filter(Boolean).join('\n')).join('\n\n');
  writeFileSync(`${outDir}/${t.id}-sw.txt`, `${t.title}, Structure & Written Expression\n\n${swOut}\n`);
  const rOut = r.passages.map((p, pi) => [
    `===== ${p.title} (soal ${p.from}-${p.to}) =====`,
    ...p.paras.map((x, i) => `[Paragraf ${i + 1}] ${x}`),
    '',
    ...r.items.filter((it) => it.passage === pi).map((it) => [
      `### Soal ${it.n}`, it.q, opts(it),
      `Kunci: ${it.key}`,
      it.why ? `Catatan singkat: ${it.why}` : '',
      it.note ? `Catatan sumber: ${it.note}` : '',
      it.hl ? `Istilah yang disorot: paragraf ${it.hl[0] + 1}` : '',
    ].filter(Boolean).join('\n') + '\n'),
  ].join('\n')).join('\n');
  writeFileSync(`${outDir}/${t.id}-r.txt`, `${t.title}, Reading\n\n${rOut}`);
}
