import structure from './structure.mjs';
import written1 from './written1.mjs';
import written2 from './written2.mjs';
import r1, { passage as p1 } from './reading1.mjs';
import r2, { passage as p2 } from './reading2.mjs';
import r3, { passage as p3 } from './reading3.mjs';
import r4, { passage as p4 } from './reading4.mjs';
import r5, { passage as p5 } from './reading5.mjs';

export default {
  id: 'm22',
  title: 'Mock Test 22',
  sw: [...structure, ...written1, ...written2],
  passages: [p1, p2, p3, p4, p5],
  r: [...r1, ...r2, ...r3, ...r4, ...r5],
};
