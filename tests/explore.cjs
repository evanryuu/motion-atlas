const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');

const els = {};
function makeEl() {
  return {
    innerHTML: '',
    hidden: false,
    value: '',
    textContent: '',
    replaceChildren() { this.innerHTML = ''; },
    querySelectorAll() { return []; },
    querySelector() { return null; },
    addEventListener() {},
    scrollIntoView() {}
  };
}

const run = vm.createContext({
  $: id => (els[id] ||= makeEl()),
  document: {
    getElementById: id => (els[id] ||= makeEl()),
    querySelectorAll: () => [],
    addEventListener() {}
  },
  window: { addEventListener() {}, scrollTo() {} },
  location: { hash: '' }
});

for (const file of [
  'public/data/regions.js',
  'public/data/media.js',
  'public/data/conditions-upper.js',
  'public/data/conditions-trunk.js',
  'public/data/conditions-knee.js',
  'public/data/conditions-ankle.js',
  'public/conditions.js',
  'public/explore.js'
]) {
  let code = fs.readFileSync(file, 'utf8');
  if (file === 'public/explore.js') {
    code = code.split('if (bucket && bucket.addEventListener)')[0];
  }
  vm.runInContext(code, run);
}

const go = s => vm.runInContext(s, run);
const list = go('conditions');
const areas = go('regions');
const guides = go('guides');
const ids = new Set(list.map(c => c.id));

assert.equal(ids.size, list.length);
assert(list.length >= 80, 'Expected at least 80 conditions');

for (const c of list) {
  assert(c.url.startsWith('https://'), 'Missing https url: ' + c.id);
  assert(c.name && c.en && c.spot && c.clues && c.care && c.lifts, 'Missing summary fields: ' + c.id);
  assert(c.detail && c.detail.what && c.detail.redFlags, 'Missing detail fields: ' + c.id);
  assert(Array.isArray(c.refs) && c.refs.length >= 1, 'Missing refs: ' + c.id);
  for (const r of c.refs) assert(r.url.startsWith('https://') && r.label);
  for (const a of c.areas) assert(a === 'all' || areas[a], 'Invalid area: ' + a);
  for (const d of (c.detail.differentials || [])) assert(ids.has(d.id), 'Invalid differential id: ' + d.id);
  const html = run.card(c);
  assert(html.includes('#condition/' + c.id));
  if (c.alert) assert(!html.includes('#videos/'));
}

// 每个解剖区域均有覆盖条目
for (const a in areas) {
  assert(list.some(c => run.matches(c, a, '')), 'No condition for region: ' + a);
}

// 关键中文/英文/动作检索测试
for (const [q, id] of [
  ['肩峰撞击', 'imp'],
  ['长二头肌腱肌腱炎', 'bicep'],
  ['肩胛运动障碍', 'scap'],
  ['腰突', 'disc'],
  ['弯举', 'dist'],
  ['卧推', 'pec'],
  ['深蹲 髋前', 'fai'],
  ['TFCC', 'tfcc'],
  ['跳跃膝', 'pat'],
  ['踝背屈受限', 'ank_imp']
]) {
  assert(list.some(c => c.id === id && run.matches(c, '', q)), `Search failed for "${q}" -> ${id}`);
}

// 验证独立损伤详情页渲染
run.conditionDetail('bicep');
assert(els.explore.innerHTML.includes('肱二头肌长头肌腱病'));
assert(els.explore.innerHTML.includes('Long Head of Biceps Tendinopathy'));
assert(els.explore.innerHTML.includes('容易与哪些问题混淆'));
assert(els.explore.innerHTML.includes('康复进阶路径'));

// 验证高风险详情页同时保留警示区与科普内容
run.conditionDetail('pec');
assert(els.explore.innerHTML.includes('优先临床评估'));
assert(els.explore.innerHTML.includes('这是什么'));

// 验证所有位置讲解视频与封面
for (const k in guides) {
  for (const id of guides[k][2].split(' ')) assert(ids.has(id));
  for (const ext of ['jpg', 'mp4']) {
    assert(fs.statSync(`public/media/guide-${k}.${ext}`).size > 1000);
  }
}
assert.equal(go('hospital.length'), 12);

console.log('OK', list.length, 'topics', Object.keys(guides).length, 'guides');
