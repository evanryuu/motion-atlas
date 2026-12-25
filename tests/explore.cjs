const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const run=vm.createContext({$:()=>({}),document:{getElementById:()=>({})}})
for (let [name,stop] of [['conditions.js',null],['map.js','const $='],['explore.js','bucket.addEventListener']]){
 const code=fs.readFileSync('public/'+name,'utf8').split(stop||'//none')[0]
 vm.runInContext(code,run)
}
const go=s=>vm.runInContext(s,run)
const list=go('conditions'),areas=go('regions'),guides=go('guides')
assert.equal(new Set(list.map(c=>c.id)).size,list.length)
for(const c of list){
 assert(c.url.startsWith('https://')&&c.care&&c.clues&&c.name&&c.lifts)
 for(const a of c.areas)assert(a==='all'||areas[a])
 const html=run.card(c)
 if(c.alert)assert(!html.includes('#videos/'))
}
for(const a in areas)assert(list.some(c=>run.matches(c,a,'')))
for(const [q,id] of [['肩峰撞击','imp'],['长二头肌腱肌腱炎','bicep'],['弯举','dist'],['卧推','pec'],['深蹲 髋前','fai'],['TFCC','tfcc']])assert(list.some(c=>c.id===id&&run.matches(c,'',q)))
for(const k in guides){
 for(const id of guides[k][2].split(' '))assert(list.some(c=>c.id===id))
 for(const ext of ['jpg','mp4'])assert(fs.statSync('public/media/guide-'+k+'.'+ext).size>1000)
}
assert.equal(go('hospital.length'),12)
console.log('OK',list.length,'topics',Object.keys(guides).length,'guides')
