// Fungsi bersama untuk build-data.mjs dan check-mock.mjs: garis bawah, sorotan, validasi, dan pembahasan.
export const L = ['A', 'B', 'C', 'D'];
export const problems = [];
export const fail = (msg) => problems.push(msg);
export const R_TYPES = ['Ide pokok', 'Kosakata', 'Rujukan', 'Detail', 'NOT/EXCEPT', 'Inferensi', 'Tujuan penulis', 'Sikap penulis', 'Organisasi', 'Lokasi informasi', 'Paragraf sebelum/sesudah', 'Mata kuliah', 'Parafrase kalimat', 'Fungsi retoris', 'Penerapan'];
export const norm = (x) => String(x).toLowerCase().replace(/\s+/g, ' ').trim();
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function findWord(text, word, from, strictEnd = true) {
  const re = new RegExp(`(?<![A-Za-z])${reEsc(word)}${strictEnd ? '(?![A-Za-z])' : ''}`, 'gi');
  re.lastIndex = from;
  const m = re.exec(text);
  return m ? m.index : -1;
}

export function underline(id, item) {
  const marks = [];
  let from = 0;
  for (const opt of item.opts) {
    let at = findWord(item.q, opt, from);
    if (at < 0) at = findWord(item.q, opt, from, false);
    if (at < 0) { fail(`${id}: "${opt}" tidak ditemukan berurutan dalam kalimat`); return undefined; }
    marks.push([at, at + opt.length]);
    from = at + opt.length;
  }
  return marks;
}

export function highlight(id, item, passage, after) {
  const term = item.q.match(/"([^"]+)"/)?.[1];
  if (!term) return undefined;
  const para = item.q.match(/paragraph (\d+)/i);
  const order = passage.paras.map((_, i) => i);
  if (para) order.unshift(+para[1] - 1);
  for (const p of order) {
    const text = passage.paras[p];
    if (!text) continue;
    if (after) {
      const at = text.indexOf(after + term);
      if (at >= 0) return [p, at + after.length, at + after.length + term.length];
      continue;
    }
    const at = findWord(text, term, 0);
    if (at >= 0) return [p, at, at + term.length];
  }
  fail(`${id}: "${term}" tidak ditemukan di ${passage.title}`);
  return undefined;
}

export function checkSection(id, items, count) {
  if (items.length !== count) fail(`${id}: ${items.length} soal, seharusnya ${count}`);
  items.forEach((it, i) => {
    if (it.n !== i + 1) fail(`${id}: nomor ${it.n} di urutan ${i + 1}`);
    if (it.opts?.length !== 4) fail(`${id} soal ${it.n}: ${it.opts?.length} pilihan`);
    if (it.opts?.some((opt) => !opt.trim())) fail(`${id} soal ${it.n}: ada pilihan kosong`);
    if (!it.u && it.opts && new Set(it.opts.map(norm)).size !== it.opts.length) {
      fail(`${id} soal ${it.n}: ada pilihan identik`);
    }
    if (!L.includes(it.key)) fail(`${id} soal ${it.n}: kunci "${it.key}"`);
  });
}

export function checkPassages(id, passages, items) {
  let next = 1;
  passages.forEach((p, i) => {
    const ns = items.filter((r) => r.passage === i).map((r) => r.n);
    if (p.from !== next || ns.length !== p.to - p.from + 1 || ns.some((n, j) => n !== p.from + j)) {
      fail(`${id} ${p.title}: soal [${ns.join(', ')}], seharusnya ${next}–${p.to}`);
    }
    next = p.to + 1;
  });
  if (next !== items.length + 1) fail(`${id}: rentang bacaan tidak mencakup semua soal`);
}

export function swMore(where, it, m, required = true) {
  if (!m) { if (required) fail(`${where}: pembahasan panjang belum ada`); return undefined; }
  if (!m.x || !m.p || !m.t) fail(`${where}: x, p, atau t kosong`);
  const s = [];
  let at = 0;
  for (const mm of String(m.s).matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)) {
    if (mm.index > at) s.push(m.s.slice(at, mm.index));
    s.push([mm[1], mm[2]]);
    at = mm.index + mm[0].length;
  }
  if (at < String(m.s).length) s.push(m.s.slice(at));
  const plain = s.map((g) => (typeof g === 'string' ? g : g[0])).join('');
  if (/\[\[|\]\]/.test(plain)) fail(`${where}: tanda [[ ]] rusak`);
  if (it.n <= 15) {
    const filled = it.q.replace(/_{3,}|-{3,}/, it.opts[L.indexOf(it.key)]);
    if (norm(filled) !== norm(plain) && !m.loose) fail(`${where}: kalimat lengkap tidak sama dengan soal + kunci\n  soal : ${filled}\n  bahas: ${plain}`);
  } else if (it.fix && !norm(plain).includes(norm(it.fix.split('→')[1]))) fail(`${where}: perbaikan "${it.fix}" tidak ada di kalimat lengkap`);
  if (m.ex?.length !== 5) fail(`${where}: ${m.ex?.length ?? 0} contoh, seharusnya 5`);
  const ex = (m.ex || []).map((line, k) => {
    const [q, ...rest] = line.split(' | ').map((x) => x.trim());
    const e = { q, opts: rest.slice(0, 4), key: rest[4] };
    const tag = `${where} contoh ${k + 1}`;
    if (e.opts.length !== 4 || !L.includes(e.key)) { fail(`${tag}: format pilihan/kunci`); return e; }
    if (it.n > 15) {
      e.fix = rest[5];
      if (!e.fix || !e.fix.includes('→')) fail(`${tag}: perbaikan kosong`);
      else if (norm(e.fix.split('→')[0]) !== norm(e.opts[L.indexOf(e.key)])) fail(`${tag}: perbaikan "${e.fix}" tidak cocok dengan pilihan ${e.key}`);
      e.u = underline(tag, e);
    } else if (!/_{3,}/.test(q) || rest.length !== 5) fail(`${tag}: bagian kosong atau jumlah kolom`);
    return e;
  });
  return { s, x: m.x, p: m.p, t: m.t, ex };
}

export function rMore(where, it, m, passage, required = true) {
  if (!m) { if (required) fail(`${where}: pembahasan panjang belum ada`); return undefined; }
  if (!R_TYPES.includes(m.type)) fail(`${where}: jenis soal "${m.type}" tidak dikenal`);
  if (!m.x || !m.t) fail(`${where}: x atau t kosong`);
  const ev = [].concat(m.ev || []).map((q) => {
    const hits = passage.paras.flatMap((t, p) => { const a = t.indexOf(q); return a >= 0 ? [[p, a, a + q.length]] : []; });
    if (!hits.length) fail(`${where}: kutipan tidak ditemukan di bacaan: "${q}"`);
    return hits[0];
  }).filter(Boolean);
  if (!ev.length) fail(`${where}: letak jawaban kosong`);
  return { type: m.type, ev, x: m.x, t: m.t };
}

// Mengubah modul mock test baru (tools/new/<id>/index.mjs) menjadi soal siap pakai, sekaligus memvalidasinya.
export function newTest(mod) {
  const id = mod.id;
  if (!/^m\d+$/.test(id || '') || !mod.title) fail(`modul tanpa id atau title yang benar: ${id}`);
  const sw = (mod.sw || []).map((it) => {
    const where = `${id} soal ${it.n}`;
    if (!it.why) fail(`${where}: why kosong`);
    const out = { n: it.n, q: it.q, opts: it.opts, key: it.key, why: it.why, part: it.n <= 15 ? 0 : 1 };
    if (it.n <= 15) {
      if ((it.q.match(/_{3,}/g) || []).length !== 1) fail(`${where}: Structure harus memiliki tepat satu bagian kosong ___`);
    } else {
      out.fix = it.fix;
      if (!it.fix || !it.fix.includes('→')) fail(`${where}: fix kosong`);
      else if (norm(it.fix.split('→')[0]) !== norm(it.opts[L.indexOf(it.key)])) fail(`${where}: fix "${it.fix}" tidak cocok dengan pilihan ${it.key}`);
      out.u = underline(where, it);
    }
    out.more = swMore(where, it, it.more);
    return out;
  });
  const passages = (mod.passages || []).map((p, i) => ({ title: p.title || `Passage ${i + 1}`, from: p.from, to: p.to, paras: p.paras }));
  const r = (mod.r || []).map((it) => {
    const where = `${id} Reading ${it.n}`;
    const passage = passages[it.passage];
    if (!passage) { fail(`${where}: indeks bacaan ${it.passage} tidak ada`); return { ...it }; }
    const para = it.q.match(/paragraph (\d+)/i);
    if (para && +para[1] > passage.paras.length) fail(`${where}: paragraph ${para[1]} tidak ada`);
    return {
      n: it.n, q: it.q, opts: it.opts, passage: it.passage, key: it.key, why: it.why,
      hl: highlight(where, it, passage, it.hlAfter), more: rMore(where, it, it.more, passage),
    };
  });
  return { id, title: mod.title, sw, r, passages };
}

export function keyBalance(id, items) {
  const c = Object.fromEntries(L.map((l) => [l, 0]));
  items.forEach((it) => { c[it.key]++; });
  const n = items.length;
  if (L.some((l) => c[l] / n > 0.4 || c[l] / n < 0.12)) fail(`${id}: sebaran kunci tidak seimbang ${JSON.stringify(c)}`);
  let run = 1;
  for (let i = 1; i < n; i++) { run = items[i].key === items[i - 1].key ? run + 1 : 1; if (run > 3) { fail(`${id}: kunci ${items[i].key} muncul lebih dari 3 kali berturut-turut di soal ${items[i].n}`); break; } }
  return c;
}
