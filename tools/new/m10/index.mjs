import structure from './structure.mjs';
import written from './written.mjs';
import passages from './passages.mjs';
import reading1 from './reading1.mjs';
import reading2 from './reading2.mjs';
import reading3 from './reading3.mjs';
import reading4 from './reading4.mjs';
import reading5 from './reading5.mjs';

export default {
  id: 'm10',
  title: 'Mock Test 10',
  sw: [...structure, ...written].map((item, index) => ({ ...item, n: index + 1 })),
  passages,
  r: [...reading1, ...reading2, ...reading3, ...reading4, ...reading5],
};
