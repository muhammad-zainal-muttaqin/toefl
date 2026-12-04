// Paket HOTS: soal dari source.mjs, pembahasan dari explain-sw.mjs dan explain-r.mjs.
import { sw, passages, r } from './source.mjs';
import swMore from './explain-sw.mjs';
import rMore from './explain-r.mjs';

const first = (x) => `${String(x).split(/(?<=[.!?]) /)[0]}`;
export default {
  id: 'm11',
  title: 'Mock Test 11',
  sw: sw.map((it) => ({ ...it, why: swMore[it.n] && first(swMore[it.n].x), more: swMore[it.n] })),
  passages,
  r: r.map((it) => ({ ...it, more: rMore[it.n] })),
};
