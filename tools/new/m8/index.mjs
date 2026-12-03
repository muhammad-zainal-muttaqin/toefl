import structure from './structure.mjs';
import written1 from './written1.mjs';
import written2 from './written2.mjs';
import passages from './passages.mjs';
import reading1 from './reading1.mjs';
import reading2 from './reading2.mjs';

export default {
  id: 'm8',
  title: 'Mock Test 8',
  sw: [...structure, ...written1, ...written2],
  passages,
  r: [...reading1, ...reading2],
};
