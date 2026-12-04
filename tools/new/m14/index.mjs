import structure from './structure.mjs';
import written from './written.mjs';
import * as p1 from './reading1.mjs';
import * as p2 from './reading2.mjs';
import * as p3 from './reading3.mjs';
import * as p4 from './reading4.mjs';
import * as p5 from './reading5.mjs';

const readings = [p1, p2, p3, p4, p5];

export default {
  id: 'm14',
  title: 'Mock Test 14',
  sw: [...structure, ...written],
  passages: readings.map((p) => p.passage),
  r: readings.flatMap((p) => p.items),
};
