const vm =require('vm'),fs=require('fs'),assert=require('assert')
let html=fs.readFileSync('public/hip.html','utf8'),code=html.split('<script>')[1].split('</script>')[0]
let elements={}
function element(){return {children:[],appendChild(x){this.children.push(x)},replaceChildren(){this.children=[]},pause(){},readyState:1}}
for (let [,id] of html.matchAll(/ id="(.*?)"/g)){assert(!elements[id]);elements[id]=element()}
let storage={},c=vm.createContext({window:{scrollTo(){}},document:{addEventListener(){},createElement:element,getElementById:id=>elements[id],querySelectorAll:()=>[]},confirm:()=>true,localStorage:{getItem:k=>storage[k],setItem:(k,x)=>storage[k]=x}})
vm.runInContext(code,c)
let run=s=>vm.runInContext(s,c)
for(let k=0;k<4;k++){
 c.step(k,true);assert(elements['choices'+k].hidden);assert(!elements['watch'+k].hidden);c.reset()
 for(let h=1;h<=2;h++){
 c.start();for(let j=0;j<k;j++)c.respond(0);assert(!elements['choices'+k].hidden); c.respond(h);assert(!elements.out.hidden);assert(run('journal[0].i')===k);assert(run('journal[0].k')===h);c.reset();c.wipe()
 }}
c.start();for(let i=0;i<4;i++)c.respond(0);assert(run('journal.length===1&&journal[0].k===0'));c.reset();c.start();assert(elements.out.innerHTML.includes('今天已经'));run("journal[0].date='2020-01-01'");c.aman(0,2);assert(elements.notice.innerHTML.includes('加重'));c.aman(0,1);c.wipe();assert(run('journal.length===0'))
c.rest();assert(!elements.out.hidden);console.log('checks ok')
