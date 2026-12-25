const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),atlas=require('../public/body.js')
let pixels,canvas={width:460,height:850,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:u=>pixels=u.data})}
let model=atlas(canvas),seen=new Set()
for(let a of [0,1.57,Math.PI,-1.2]){
 model.draw(a,'',0,false)
 for(let y=0;y<850;y+=3)for(let x=0;x<460;x+=3){let k=model.hit(x,y).split(':')[0];if(k)seen.add(k)}
 if(!a){assert.equal(model.hit(178,390),'hip:-1');assert.equal(model.hit(284,590),'knee:1')}
 model.draw(a,'hip',-1,true)
 assert(pixels.some(v=>v>0))
}
let panel={},handler
const context=vm.createContext({console,atlas,window:{addEventListener(){}},innerWidth:1200,document:{
 getElementById:s=>s==='person'?canvas:s==='content'?panel:{},querySelectorAll:()=>[],addEventListener:(k,h)=>handler=h}})
const run=s=>vm.runInContext(s,context)
run(fs.readFileSync('public/map.js','utf8').replace(/^home\(\)$/m,''))
run('render=()=>{}')
let keys=run('Object.keys(regions)')
assert.deepEqual([...seen].sort(),[...keys].sort())
for(let key of keys){
 run("choose('"+key+"')")
 let region=run('regions[part]')
 if(region.length===3){assert(!panel.innerHTML.includes('data-type'));continue}
 for(let i=0;i<6;i++){
  run('evaluateType('+i+');plan()')
  assert.equal(panel.innerHTML.includes('data-video'),i<2)
 }
 for(let id of region.slice(3))assert(run("movies['"+id+"']"))
}
for(let id of run('Object.keys(movies)'))for(let ext of ['jpg','mp4'])assert(fs.statSync('public/media/'+id+'.'+ext).size>1000)
console.log('OK',seen.size,'regions',run('Object.keys(movies).length'),'clips')
run("choose('hip',-1);evaluateType(4)")
assert(panel.innerHTML.includes('#watch/guide-hip'))
assert(panel.innerHTML.includes('#videos/hip'))
assert(!panel.innerHTML.includes('data-act="ok"'))
assert(!panel.innerHTML.includes('data-video='))
assert(panel.innerHTML.includes('立即急诊'))
