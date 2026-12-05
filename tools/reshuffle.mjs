// Mengacak urutan pilihan Structure dan Reading beserta huruf rujukannya di pembahasan.
// Benih tetap, sehingga setiap build menghasilkan urutan yang sama. Written Expression tidak diacak
// karena urutan pilihannya mengikuti posisi kata dalam kalimat.
import { L, keyBalance, problems } from './lib.mjs';

function rng(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Huruf di dalam kutipan merupakan teks bahasa Inggris, bukan rujukan pilihan.
const relabel = (text, map) => text?.replace(/"[^"]*"|(?<![A-Za-z0-9'’])[A-D](?![A-Za-z0-9'’])/g, (m) => (m.length > 1 ? m : map[m]));

function permute(items, random) {
  return items.map((it) => {
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const map = Object.fromEntries(order.map((old, now) => [L[old], L[now]]));
    const more = { ...it.more, x: relabel(it.more.x, map), t: relabel(it.more.t, map) };
    return { ...it, opts: order.map((old) => it.opts[old]), key: map[it.key], why: relabel(it.why, map), more };
  });
}

// Mengulang pengacakan sampai sebaran kunci memenuhi aturan pemeriksa.
function balanced(items, random) {
  for (let tries = 0; tries < 1000; tries++) {
    const out = permute(items, random);
    const before = problems.length;
    keyBalance('acak', out);
    if (problems.splice(before).length === 0) return out;
  }
  throw new Error('tidak menemukan urutan kunci yang seimbang');
}

export function reshuffle(mod) {
  const random = rng(Number(mod.id.slice(1)) * 7919);
  const structure = balanced(mod.sw.filter((it) => it.n <= 15), random);
  return { ...mod, sw: [...structure, ...mod.sw.filter((it) => it.n > 15)], r: balanced(mod.r, random) };
}
