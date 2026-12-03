// Memeriksa satu mock test baru tanpa membangun data.js.
// node tools/check-mock.mjs tools/new/m5/index.mjs
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { problems, fail, checkSection, checkPassages, newTest, keyBalance } from './lib.mjs';

const file = process.argv[2];
if (!file) { console.error('Pakai: node tools/check-mock.mjs tools/new/<id>/index.mjs'); process.exit(2); }
const b = newTest((await import(pathToFileURL(resolve(file)).href)).default);
checkSection(`${b.id}-sw`, b.sw, 40);
checkSection(`${b.id}-r`, b.r, 50);
if (b.passages.length !== 5) fail(`${b.id}: ${b.passages.length} bacaan, seharusnya 5`);
checkPassages(b.id, b.passages, b.r);
const words = b.passages.map((p) => p.paras.join(' ').split(/\s+/).length);
words.forEach((w, i) => { if (w < 400) fail(`${b.id} ${b.passages[i].title}: ${w} kata, minimal 400`); });
const dist = {
  structure: keyBalance(`${b.id} Structure`, b.sw.filter((it) => it.n <= 15)),
  written: keyBalance(`${b.id} Written Expression`, b.sw.filter((it) => it.n > 15)),
  reading: keyBalance(`${b.id} Reading`, b.r),
};
console.log(`Jumlah kata bacaan: ${words.join(', ')}`);
console.log(`Sebaran kunci: ${JSON.stringify(dist)}`);
if (problems.length) {
  console.error(`${problems.length} masalah:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('OK');
