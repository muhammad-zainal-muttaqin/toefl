import structure from './structure.mjs';
import written from './written.mjs';
import reading1, { passage as passage1 } from './reading1.mjs';
import reading2, { passage as passage2 } from './reading2.mjs';
import reading3, { passage as passage3 } from './reading3.mjs';
import reading4, { passage as passage4 } from './reading4.mjs';
import reading5, { passage as passage5 } from './reading5.mjs';

export default {
  id: 'm12',
  title: 'Mock Test 12',
  sw: [...structure, ...written],
  passages: [passage1, passage2, passage3, passage4, passage5],
  r: [...reading1, ...reading2, ...reading3, ...reading4, ...reading5],
};
