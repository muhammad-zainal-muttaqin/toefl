// node tools/briefs/check-hots.mjs sw|r   memeriksa berkas pembahasan paket HOTS (tools/new/m11).
import { problems, fail, swMore, rMore } from '../lib.mjs';
import { sw, r, passages } from '../new/m11/source.mjs';

const part = process.argv[2];
if (part !== 'sw' && part !== 'r') { console.error('Pakai: node tools/briefs/check-hots.mjs sw|r'); process.exit(2); }
const ex = (await import(`../new/m11/explain-${part}.mjs`)).default;
const items = part === 'sw' ? sw : r;
for (const it of items) {
  if (part === 'sw') swMore(`HOTS soal ${it.n}`, it, ex[it.n]);
  else rMore(`HOTS Reading ${it.n}`, it, ex[it.n], passages[it.passage]);
}
if (Object.keys(ex).length !== items.length) fail(`jumlah entri ${Object.keys(ex).length}, seharusnya ${items.length}`);
if (problems.length) { console.error(`${problems.length} masalah:\n${problems.join('\n')}`); process.exit(1); }
console.log('OK');
