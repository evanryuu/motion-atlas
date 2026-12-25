// Shareable routes contain only public catalog keys. Searches stay in memory.
const guides={
 shoulder:['肩痛，先分清三个位置','肩外侧 / 肱二头肌长头腱 / 肩锁关节','imp bicep ac3'],
 hip:['深蹲髋痛，痛在哪一侧？','关节深处 / 髂腰肌 / 臀肌腱','fai psoas gtp'],
 knee:['膝盖痛，在髌骨哪里？','髌股关节 / 髌腱 / 半月板','pf pat men'],
 elbow:['肘内、肘外和肘窝','网球肘 / 高尔夫球肘 / 二头肌远端','ten gol dist'],
 wrist:['握杠手腕痛，先看哪一侧？','拇指侧 / 小指侧 / 腕管','deq tfcc carp'],
 ankle:['跟腱、足跟和脚踝','跟腱 / 足底筋膜 / 胫后肌腱','ach plant tib']
}
const hospital=[
 ['肩胛与肩袖 · 站姿一','BYByzusYlk4','shoulder back arm'],
 ['肩胛与肩袖 · 站姿二','xs-SbGqtBP8','shoulder back arm'],
 ['坐姿胸椎转动','hFXmb7wy_No','back'],
 ['臀中肌训练 · 初阶','00F9lhGJYko','hip glute'],
 ['臀桥 · 初阶','NhisKl88VOA','glute hip ham low'],
 ['小腿腓肠肌伸展','-IMZ90bI0Io','calf ankle'],
 ['站姿髋外展','apu4gRKY0fY','hip glute'],
 ['伸膝','0TyUPU-SgTI','knee quad'],
 ['站姿屈膝','9QaAZGzRNAQ','ham knee'],
 ['坐下与起立','m_ZNP4p-sDQ','hip knee quad'],
 ['提踵','CcdYOdt0MiU','calf ankle'],
 ['足弓伸展','r2peuF3UmJM','foot']
]
const areaMovies={hip:['m1','m2','m4','m5'],glute:['m1','m4','m5']}
const byId=id=>conditions.find(c=>c.id===id)
const bucket=$('explore')
let compare=[],lastY=0,mediaURL='',pendingMedia=null
const areaOptions=()=>'<option value="">全身部位</option>'+groups.map(([name,keys])=>'<optgroup label="'+name+'">'+keys.split(' ').map(k=>'<option value="'+k+'">'+regions[k][0]+'</option>').join('')+'</optgroup>').join('')
const training=['卧推','深蹲','硬拉','引体向上','推举','弯举','跑步','骑行','划船','跳跃','俯卧撑','臂屈伸','腿举']
const clean=s=>s.toLowerCase().replace(/[，、·（）\s-]/g,'')
function matches(c,k,q){
 if(k&&!c.areas.includes(k))return false
 let hay=clean([c.name,c.also,c.spot,c.clues,c.lifts,...c.areas.map(x=>regions[x]?.[0]||'全身')].join(' '))
 return q.trim().split(/\s+/).every(word=>hay.includes(clean(word)))
}
function card(c){
 const k=c.areas[0],source=c.url.includes('clevelandclinic')?'Cleveland Clinic':c.url.includes('nih.gov')?'NCBI':c.url.includes('hss.edu')?'HSS':'NHS'
 const guide=Object.keys(guides).find(key=>guides[key][2].split(' ').includes(c.id))
 return `<article class="condition"><div class="between"><small>${c.alert?'先就医评估':'位置线索'}　/　${c.spot}</small><button data-pin="${c.id}" aria-pressed="${compare.includes(c.id)}">${compare.includes(c.id)?'✓ 已选':'＋ 对比'}</button></div>
 <h3>${c.name}</h3><p>${c.clues}</p><div class="lifts">${c.lifts.split(' ').map(l=>'<span>'+l+'</span>').join('')}</div>
 <p class="advice${c.alert?' caution':''}">${c.care}</p>
 <div class="links">${guide?'<a href="#watch/guide-'+guide+'">▶ 位置讲解</a>':!c.alert&&regions[k]?.[3]?'<a href="#videos/'+k+'">看部位示范</a>':''}<a href="${c.url}" target="_blank" rel="noopener noreferrer">${source} 原文 ↗</a></div></article>`
}
function results(){
 const k=$('area').value,q=$('search').value
 const list=conditions.filter(c=>matches(c,k,q))
 $('resultCount').textContent=list.length+' 条'
 $('cards').innerHTML=list.map(card).join('')||'<div class="empty">没有匹配的条目。可以换成更短的关键词，或清空部位筛选。<br><button data-reset>清空筛选</button></div>'
 bucket.querySelectorAll('[data-lift]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lift===q))
 $('inRegion').innerHTML=k&&regions[k][3]?'<a href="#videos/'+k+'">'+regions[k][0]+'视频 →</a>':''
}
function comparison(){
 $('selection').innerHTML=compare.length?'<div class="between"><b>并排看　'+compare.length+' / 3</b><button data-clear>清空</button></div>'+(compare.length===1?'<p>'+byId(compare[0]).name+' 已选，再选一项对比。</p>':'<div class="tableWrap"><table>'+[['name','问题'],['spot','位置'],['clues','表现'],['care','下一步']].map(([prop,label])=>'<tr><th>'+label+'</th>'+compare.map(id=>'<td>'+byId(id)[prop]+(prop==='name'?' <button data-pin="'+id+'" aria-label="移除'+byId(id).name+'">×</button>':'')+'</td>').join('')+'</tr>').join('')+'</table></div>'):''
 $('selection').hidden=!compare.length
}
function library(k){
 bucket.innerHTML=`<div class="eyebrow">MOTION ATLAS　/　${conditions.length} 条</div><h1>运动损伤库</h1>
 <p>记得是哪个动作疼，就搜动作。挑两三项并排看，方便和医生说清楚。结果按部位整理，不代表患病概率。</p>
 <div class="notice">突然剧痛、关节锁死、不能负重、新发明显无力，请立即就医。<button data-act="help">更多就医提示 ↗</button></div>
 <div class="filters"><input type="search" id="search" aria-label="搜索动作、症状、名称" placeholder="搜训练动作、痛点或名称" maxlength="80"><select id="area" aria-label="部位">${areaOptions()}</select></div>
 <div class="chips">${training.map(l=>'<button data-lift="'+l+'">'+l+'</button>').join('')}</div>
 <div id="selection" hidden></div><div class="between summary"><span id="resultCount" aria-live="polite"></span><span id="inRegion"></span><button data-reset>清空筛选</button></div><div id="cards"></div>`
 $('area').value=k
 $('area').onchange=results
 $('search').oninput=results
 results();comparison()
}
function tile(id){
 const g=id.startsWith('guide-'),[name,cue,duration]=g?guides[id.slice(6)]:movies[id]
 return `<a class="tile ${g?'film':''}" href="#watch/${id}"><div><img src="/media/${id}.jpg" loading="lazy" alt=""><i>▶</i><small>${g?'21 秒':duration}</small></div><b>${name}</b><small>${cue}</small></a>`
}
function movieList(k){return k?(areaMovies[k]||regions[k].slice(3)):Object.keys(movies)}
function videos(k){
 const shown=movieList(k),external=hospital.map(([name,code,keys],i)=>!k||keys.split(' ').includes(k)?`<a href="https://www.youtube.com/watch?v=${code}" target="_blank" rel="noopener noreferrer"><small>${i<6?'牛津大学医院':'巴斯皇家联合医院'}</small><b>${name} ↗</b></a>`:'').join('')
 const guide=k?(guides[k]?[k]:[]):Object.keys(guides)
 bucket.innerHTML=`<div class="eyebrow">6 段位置讲解　/　17 段动作　/　12 个医院视频链接</div>
 <div class="between"><h1>${k?regions[k][0]:''}视频库</h1><select id="area" aria-label="按部位看视频">${areaOptions()}</select></div>
 <p>先看演示。急性肿痛、卡住、发麻或受伤后无力，请停练并就医。<button data-act="help">就医提示 ↗</button></p>
 ${guide.length?'<h2>痛在哪里</h2><div class="tiles">'+guide.map(x=>tile('guide-'+x)).join('')+'</div>':''}
 ${shown.length?'<h2>动作示范</h2><p>这里按部位收录动作，不代表你现在能练。</p><div class="tiles">'+shown.map(tile).join('')+'</div>':'<div class="box alert">'+regions[k][2]+'</div>'}
 ${external?'<h2>医院真人示范</h2><p>在 YouTube 打开，部分网络可能无法播放。请按康复师建议选择。</p><div class="hosp">'+external+'</div>':''}
 <div class="links"><a href="#videos">全部视频</a><a href="#library/'+k+'">查常见损伤 →</a></div>`
 $('area').value=k
 $('area').onchange=()=>location.hash='videos/'+$('area').value
}
function watch(id){
 const g=id.startsWith('guide-'),k=g?id.slice(6):Object.keys(regions).find(k=>movieList(k).includes(id))
 const [name,cue,chapters]=g?guides[k]:movies[id],parts=g?chapters.split(' ').map(byId):[]
 bucket.innerHTML=`<a href="#videos/${k}">‹ ${regions[k][0]}视频</a>　<a href="#videos">全部视频</a>
 <div class="cinema ${g?'diagram':''}"><video preload="metadata" aria-label="${name}" controls playsinline poster="/media/${id}.jpg"></video>
 <div><span class="eyebrow">${g?'疼痛位置示意　/　21 秒':'动作示范　/　'+chapters}</span><h1>${name}</h1><p>${cue}</p>
 ${g?parts.map((c,i)=>'<button data-time="'+(i*7)+'"><span>0:'+['00','07','14'][i]+'</span>'+c.name+'</button>').join(''):'<p>'+(/^m/.test(id)?'高音开始，低音回位。':'无声动画，按画面看方向。')+'</p>'}
 <div class="notice">${g?'只看位置即可，不用做动作试痛。':'只看示范也可以。急性肿痛、深处卡痛、麻木或无力时先停练就医。'} <button data-act="help">就医提示 ↗</button></div>
 <div class="links"><a href="/media/${id}.mp4">直接打开 MP4 ↗</a><a href="#library/${k}">查看相关损伤</a></div></div></div>
 ${g?'<div id="cards">'+parts.map(card).join('')+'</div>':'<h2>同部位示范</h2><div class="tiles">'+movieList(k).filter(x=>x!==id).map(tile).join('')+'</div>'}`
 const v=bucket.querySelector('video')
 // Small local files can be buffered once, even when the CDN ignores byte ranges.
 const url='/media/'+id+'.mp4'
 const controller=new AbortController()
 pendingMedia=controller
 fetch(url,{signal:controller.signal}).then(response=>{
  if(!response.ok)throw Error('Video unavailable')
  return response.blob()
 }).then(blob=>{
  if(controller.signal.aborted)return
  mediaURL=URL.createObjectURL(blob)
  v.src=mediaURL
 }).catch(()=>{if(!controller.signal.aborted)v.src=url})
 v.onloadedmetadata=()=>{
  if(v.dataset.seek){v.currentTime=Number(v.dataset.seek);delete v.dataset.seek;v.play().catch(()=>{})}
 }
 v.ontimeupdate=()=>bucket.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',Math.floor(v.currentTime/7)===+b.dataset.time/7))
 v.onplay=()=>v.removeAttribute('poster')
}
function route(){
 const [page,key='']=location.hash.slice(1).split('/')
 const k=Object.hasOwn(regions,key)?key:''
 const video=page==='watch'&&(Object.hasOwn(movies,key)||(key.startsWith('guide-')&&Object.hasOwn(guides,key.slice(6))))
 const tab=video?'videos':['videos','library'].includes(page)?page:'map'
 if(!$('map').hidden&&tab!=='map')lastY=scrollY
 if(dlg.open)dlg.close()
 pendingMedia?.abort()
 bucket.querySelector('video')?.pause()
 if(mediaURL){URL.revokeObjectURL(mediaURL);mediaURL=''}
 bucket.replaceChildren()
 bucket.hidden=tab==='map';$('map').hidden=tab!=='map'
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+tab?'page':'false'))
 if(video)watch(key)
 else if(tab==='library')library(k)
 else if(tab==='videos')videos(k)
 else render()
 window.scrollTo(0,tab==='map'?lastY:0)
}
bucket.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.time!==undefined){let v=bucket.querySelector('video');if(!v.readyState){v.dataset.seek=d.time;return}v.currentTime=+d.time;v.play().catch(()=>{})}
 if(d.lift){$('search').value=$('search').value===d.lift?'':d.lift;results()}
 if(d.reset!==undefined){$('search').value='';$('area').value='';results()}
 if(d.clear!==undefined||d.pin){
  if(d.clear!==undefined)compare=[]
  else if(compare.includes(d.pin))compare=compare.filter(id=>id!==d.pin)
  else if(compare.length<3)compare.push(d.pin)
  else {modal('最多对比三项','<p>在对比表中移除一项后，就可以添加新的条目。</p>');return}
  if(!$('selection')){location.hash='library/'+byId(d.pin).areas[0];return}
  comparison();results()
  if(compare.length)$('selection').scrollIntoView({block:'nearest'})
 }
})
window.addEventListener('hashchange',route)
document.addEventListener('visibilitychange',()=>{if(document.hidden)bucket.querySelector('video')?.pause()})
route()
