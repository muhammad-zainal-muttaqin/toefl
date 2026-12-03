import structure from './structure.mjs';
import written from './written.mjs';
import { passage1, passage2, r1, r2 } from './reading1.mjs';
import { passage3, passage4, r3, r4 } from './reading2.mjs';
import { passage5, r5 } from './reading3.mjs';

export default {
  id: 'm9',
  title: 'Mock Test 9',
  sw: [...structure, ...written],
  passages: [passage1, passage2, passage3, passage4, passage5],
  r: [...r1, ...r2, ...r3, ...r4, ...r5],
};
