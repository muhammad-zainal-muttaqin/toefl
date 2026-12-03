// Mock Test 7: Structure, Written Expression, dan Reading tingkat lanjut.
import structure from './structure.mjs';
import written from './written.mjs';
import * as r1 from './reading1.mjs';
import * as r2 from './reading2.mjs';
import * as r3 from './reading3.mjs';
import * as r4 from './reading4.mjs';
import * as r5 from './reading5.mjs';

const reading = [r1, r2, r3, r4, r5];

export default {
  id: 'm7',
  title: 'Mock Test 7',
  sw: [...structure, ...written],
  passages: reading.map((r) => r.passage),
  r: reading.flatMap((r) => r.items),
};
