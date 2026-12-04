import structure from './structure.mjs';
import written from './written.mjs';
import * as p1 from './reading1.mjs';
import * as p2 from './reading2.mjs';
import * as p3 from './reading3.mjs';
import * as p4 from './reading4.mjs';
import * as p5 from './reading5.mjs';

const parts = [p1, p2, p3, p4, p5];

export default {
  id: 'm15',
  title: 'Mock Test 15',
  sw: [...structure, ...written],
  passages: parts.map((p, i) => ({ title: 'Passage ' + (i + 1), from: i * 10 + 1, to: i * 10 + 10, paras: p.paras })),
  r: parts.flatMap((p, i) => p.questions.map((item, j) => ({ ...item, n: i * 10 + j + 1, passage: i }))),
};
