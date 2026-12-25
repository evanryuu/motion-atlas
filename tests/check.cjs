const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const atlas = require('../public/body.js');

let pixels;
const canvas = {
  width: 460,
  height: 850,
  getContext: () => ({
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    putImageData: u => { pixels = u.data; }
  })
};

const model = atlas(canvas);
const seen = new Set();
for (const a of [0, 1.57, Math.PI, -1.2]) {
  model.draw(a, '', 0, false);
  for (let y = 0; y < 850; y += 3) {
    for (let x = 0; x < 460; x += 3) {
      const k = model.hit(x, y).split(':')[0];
      if (k) seen.add(k);
    }
  }
  if (!a) {
    assert.equal(model.hit(178, 390), 'hip:-1');
    assert.equal(model.hit(284, 590), 'knee:1');
  }
  model.draw(a, 'hip', -1, true);
  assert(pixels.some(v => v > 0));
}

const panel = {};
const context = vm.createContext({
  console,
  atlas,
  window: { addEventListener() {}, scrollTo() {} },
  innerWidth: 1200,
  document: {
    getElementById: s => (s === 'person' ? canvas : s === 'content' ? panel : {}),
    querySelectorAll: () => [],
    addEventListener: () => {}
  }
});

const run = s => vm.runInContext(s, context);
for (const file of [
  'public/data/regions.js',
  'public/data/media.js',
  'public/data/conditions-upper.js',
  'public/data/conditions-trunk.js',
  'public/data/conditions-knee.js',
  'public/data/conditions-ankle.js',
  'public/conditions.js'
]) {
  run(fs.readFileSync(file, 'utf8'));
}
run(fs.readFileSync('public/map.js', 'utf8').replace(/^home\(\);?$/m, ''));
run('render = () => {}');

const keys = run('Object.keys(regions)');
assert.deepEqual([...seen].sort(), [...keys].sort());

for (const key of keys) {
  run(`choose('${key}')`);
  const region = run('regions[part]');
  if (region.length === 3) {
    assert(!panel.innerHTML.includes('data-type'));
    assert(panel.innerHTML.includes('#condition/'));
    continue;
  }
  for (let i = 0; i < 6; i++) {
    run(`evaluateType(${i}); plan()`);
    assert.equal(panel.innerHTML.includes('data-video'), i < 2);
  }
  for (const id of region.slice(3)) assert(run(`movies['${id}']`));
}

for (const id of run('Object.keys(movies)')) {
  for (const ext of ['jpg', 'mp4']) {
    assert(fs.statSync(`public/media/${id}.${ext}`).size > 1000);
  }
}

// 验证急症分支：暂停负重并提示急诊，但仍保留知识科普与视频浏览入口
run("choose('hip', -1); evaluateType(4)");
assert(panel.innerHTML.includes('#watch/guide-hip'));
assert(panel.innerHTML.includes('#videos/hip'));
assert(panel.innerHTML.includes('#condition/'));
assert(!panel.innerHTML.includes('data-act="ok"'));
assert(!panel.innerHTML.includes('data-video='));
assert(panel.innerHTML.includes('立即急诊'));

// 验证卧推肩前侧痛场景的四维定位联动
run("choose('shoulder', -1); subArea = '肩前侧'; liftFilter = '卧推'; choose('shoulder', -1, false)");
assert(panel.innerHTML.includes('#condition/bicep'));
assert(panel.innerHTML.includes('data-compare-batch='));

console.log('OK', seen.size, 'regions', run('Object.keys(movies).length'), 'clips');
