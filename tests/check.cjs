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

// A mock GL sink checks the indexed buffers, camera and ray hits without requiring a GPU on CI.
const draws = [], buffers = [];
const api = new Proxy({
  getProgramParameter: () => true,
  bufferData: (_,data) => buffers.push(data),
  drawElements: (_,count,type,offset) => draws.push([count,offset])
}, { get: (t,k) => t[k] || (()=>{}) });
const gpu = atlas({width:460,height:850,getContext:()=>api,addEventListener(){}});
assert.equal(gpu.accelerated,true);
assert(buffers[0].length/15<65536);
assert(buffers[0].every(Number.isFinite));
assert(buffers[1].every(i=>i<buffers[0].length/15));
run(fs.readFileSync('public/data/lines.js','utf8'));
const lines=run('Object.values(pathways)');
assert.equal(lines.length,6);
for (const l of lines) {
  for (const [i,key] of l.stops) {
    assert(keys.includes(key));
    assert.equal(l.path[i].length,3);
  }
  model.draw(l.yaw,'',0,false,{muscles:true,route:l.code,color:[255,36,6]});
  let highlighted=0;
  for(let i=0;i<pixels.length;i+=4)if(pixels[i]>pixels[i+1]*3)highlighted++;
  assert(highlighted>1000,l.name);
}
for (const angle of [0, Math.PI, -.93, 1.4]) {
  const style={muscles:true,zoom:1.4,y:1070};
  model.draw(angle,'',0,false,style);
  gpu.draw(angle,'',0,false,style);
  for(let y=70;y<840;y+=101) {
    for(let x=110;x<360;x+=37) assert.equal(gpu.hit(x,y),model.hit(x,y));
  }
}
assert.equal(draws.length,8);
assert.equal(draws[1][1]/2+draws[1][0],buffers[1].length);
gpu.draw(0,'hip',-1,false,{muscles:true,zoom:2,x:-108,y:845});
assert.equal(gpu.hit(230,425),'hip:-1');
console.log('OK indexed mesh, six pathways, rotated and zoomed muscle picking');

// Check portrait-sized canvases, including the last motion frame before a tap.
canvas.width=358;
canvas.height=408;
for(const moving of [true,false]){
  model.draw(0,'hip',-1,false,{muscles:true,moving,zoom:2.6,x:-108,y:845});
  assert.equal(model.hit(179,204),'hip:-1');
  model.draw(Math.PI,'',0,true,{moving});
  assert(pixels.some(v=>v>0));
}
console.log('OK portrait canvas and motion detail levels');
