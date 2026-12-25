const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('public/hip.html', 'utf8');
const code = fs.readFileSync('public/hip.js', 'utf8');
const elements = {};

function element() {
  return {
    children: [],
    style: {},
    appendChild(x) { this.children.push(x); },
    replaceChildren() { this.children = []; },
    pause() {},
    readyState: 1
  };
}

for (const [, id] of html.matchAll(/ id="(.*?)"/g)) {
  assert(!elements[id], 'Duplicate id in hip.html: ' + id);
  elements[id] = element();
}

const storage = {};
const c = vm.createContext({
  window: { scrollTo() {} },
  document: {
    addEventListener() {},
    createElement: element,
    getElementById: id => elements[id],
    querySelectorAll: () => []
  },
  confirm: () => true,
  localStorage: {
    getItem: k => storage[k],
    setItem: (k, x) => { storage[k] = x; }
  }
});

vm.runInContext(code, c);
const run = s => vm.runInContext(s, c);

for (let k = 0; k < 4; k++) {
  c.step(k, true);
  assert(elements['choices' + k].hidden);
  assert(!elements['watch' + k].hidden);
  c.reset();

  for (let h = 1; h <= 2; h++) {
    c.start();
    for (let j = 0; j < k; j++) c.respond(0);
    assert(!elements['choices' + k].hidden);
    c.respond(h);
    assert(!elements.out.hidden);
    assert.equal(run('journal[0].i'), k);
    assert.equal(run('journal[0].k'), h);
    c.reset();
    c.wipe();
  }
}

c.start();
for (let i = 0; i < 4; i++) c.respond(0);
assert(run('journal.length === 1 && journal[0].k === 0'));
assert(storage['hip-first-zh-v1'], 'Must preserve localStorage key hip-first-zh-v1');
c.reset();

c.start();
assert(elements.out.innerHTML.includes('今天已经'));

run("journal[0].date = '2020-01-01'");
c.aman(0, 2);
assert(elements.notice.innerHTML.includes('加重'));

c.aman(0, 1);
c.wipe();
assert.equal(run('journal.length'), 0);

c.rest();
assert(!elements.out.hidden);
console.log('checks ok');
