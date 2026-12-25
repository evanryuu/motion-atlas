const regions={
 head:['头面','颅骨、下颌','突发的剧烈头痛，或伴口角歪斜、说话不清、视物异常、单侧无力，立即呼叫急救。头部受伤或反复头痛先就医。'],
 neck:['颈部','颈椎、斜方肌上部','盯着屏幕久了发紧？坐稳，视线保持水平。轻轻往后挪一点就够了，别仰头。出现头晕、恶心或视物异常就停下并就医。','chin','blade'],
 shoulder:['肩部','锁骨、肩胛骨、肱骨头','先让肩膀放松。手臂能抬多高就抬多高，不耸肩，也别硬越过痛点。','blade','raise'],
 chest:['胸部','胸骨、肋骨、胸大肌','新发、不明原因的胸痛应尽快就医。胸闷压榨感、持续胸痛，或痛到手臂、下颌、背部，伴气短、冷汗或恶心，立即呼叫急救。不要自行开车。'],
 arm:['上臂','肱骨、肱二头肌、肱三头肌','上臂贴近身体，空手弯肘。先看能否慢慢放下，暂时别拿哑铃。','curl','hold'],
 elbow:['肘部','肱骨下端、尺骨鹰嘴、桡骨头','先空手弯伸，别猛地把肘关节顶直。弯到直角能放松停住，再试第二个动作。','curl','hold'],
 forearm:['前臂','桡骨、尺骨、腕屈伸肌群','前臂放在桌上，先让手指轻轻动起来。别使劲抓握。','fist','wrist'],
 wrist:['手腕','桡骨远端、尺骨远端、腕骨','让桌沿托住前臂，手腕留在桌外。用很小的幅度，先别用手撑地。','fist','wrist'],
 hand:['手指与手掌','掌骨、指骨、屈伸肌腱','慢慢收拢手指，指尖不用碰到掌心。手指若卡住，不要用另一只手硬掰。','fist','fan'],
 back:['上背','胸椎、肩胛骨、斜方肌中部','肩胛骨朝中间轻靠，别挺腰。伴胸痛、呼吸困难、突然剧烈背痛时，马上就医。','blade','raise'],
 low:['腰背','腰椎、骶骨、腰背肌群','仰卧时双腿放松。滑动脚跟时，腰背保持舒服的弧度。若有会阴麻木、大小便异常或双腿新发无力，立即急诊。','slide','m5'],
 abdomen:['腹部','腹壁、骨盆上缘','原因不明的腹痛先找医生评估。突然剧痛、腹部一碰就痛、呕血、黑便或晕厥应立即急诊。'],
 hip:['髋部','髂骨、髋臼、股骨头','先看看站着左右移重心是否舒服。抬膝或深蹲时有深处卡压感，就别反复往下试。','m1','m4'],
 glute:['臀部','骨盆后侧、臀大肌、臀中肌','先看双脚站着能不能平稳移重心。做臀桥时，臀部轻轻抬离垫子即可。','m1','m5'],
 quad:['大腿前侧','股骨、股四头肌','先滑动脚跟。再坐稳，让大腿留在椅面上，只抬小腿。','slide','extend'],
 ham:['大腿后侧','坐骨、股骨、腘绳肌群','滑动脚跟时不要拉到最紧。跑跳时突然听到响声，或出现大片淤青，先去看运动医学科。','slide','m5'],
 knee:['膝盖','髌骨、股骨下端、胫骨平台','让膝盖朝上，脚跟慢慢滑。膝盖卡住伸不直、突然肿起来或打软腿，先就医。','slide','extend'],
 shin:['小腿前侧','胫骨、胫骨前肌','暂停会引起疼痛的跑跳。若胫骨上有一个点特别疼，或步行也痛，先看医生。','pump','toe'],
 calf:['小腿后侧','腓肠肌、比目鱼肌、跟腱','若一侧小腿突然肿胀、发热或颜色改变，别按摩或跟练，请尽快就医。合并胸痛或气短要立即呼叫急救。','pump','heel'],
 ankle:['脚踝','内外踝、距骨、跟腱','踝关节上下小幅活动。刚扭伤、明显肿胀或踩地困难，先评估损伤。','pump','heel'],
 foot:['脚掌与脚趾','跟骨、跖骨、趾骨','坐稳后让脚跟留在地面，再试轻抬前脚掌。别用脚趾抓地。','toe','heel']
}
const movies={
 chin:['轻收下巴','坐稳，眼睛平视','15 秒'],blade:['肩胛后收','背面示范 · 不耸肩','15 秒'],raise:['手臂前举','空手抬起，缓慢放下','15 秒'],curl:['屈伸肘','上臂留在体侧','15 秒'],hold:['屈肘停留','空手停两秒','15 秒'],wrist:['手腕屈伸','前臂贴桌，手腕悬空','15 秒'],fist:['轻握拳再松开','拇指留在外面','15 秒'],fan:['手指分开','别使劲撑开','15 秒'],slide:['仰卧滑跟','脚跟贴垫，缓慢滑动','15 秒'],extend:['坐姿伸膝','大腿不离开椅面','15 秒'],pump:['踝泵','小腿垫稳，脚踝上下动','15 秒'],heel:['坐姿提踵','前脚掌踩实','15 秒'],toe:['坐姿抬前脚掌','脚跟不离地','15 秒'],m1:['左右移重心','双手扶稳，双脚着地','22 秒'],m2:['扶稳浅蹲','只做无痛的小幅度','24 秒'],m4:['站姿髋外展','扶稳，骨盆别歪','64 秒'],m5:['小幅双腿臀桥','轻收臀，别用腰顶','46 秒']
}
const types=[
 ['酸胀','运动后有点酸'],['僵紧','久坐后活动不开'],['夹痛、卡住','到某个角度就痛'],['麻、像过电','针刺或沿一条线窜'],['突然痛或肿','扭到、撞到或发热'],['说不清','休息也痛或反复痛']
]
const groups=[['头颈与躯干','head neck chest abdomen back low'],['上肢','shoulder arm elbow forearm wrist hand'],['下肢','hip glute quad ham knee shin calf ankle foot']]
const safety='<div class="box alert"><b>有这些情况，先别练</b><p>胸痛伴气短或冷汗、突然剧烈头痛、口齿不清或单侧无力、腰痛伴会阴麻木或大小便异常，请立即呼叫当地急救。</p>不能负重、关节锁住、严重外伤、新发明显无力、关节红热伴发烧，或一侧小腿突然肿痛发热，立即就医。</div>'
const $=s=>document.getElementById(s),canvas=$('person'),view=atlas(canvas),panel=$('content'),dlg=$('modal')
let yaw=0,bones=false,part='',side=0,kind=-1,frame=0,drag=null
const rear=['back','low','glute','ham','calf'],center=['head','neck','chest','abdomen','back','low']
const labels={
 front:[['neck',-.19,.144,0],['shoulder',.193,.19,211],['elbow',-.205,.335,292],['wrist',.22,.452,370],['hip',-.21,.468,111],['knee',.21,.693,124],['ankle',-.2,.916,161]],
 back:[['neck',-.2,.144,0],['back',.21,.211,94],['low',-.213,.337,70],['glute',.217,.458,100],['ham',-.2,.592,119],['calf',.21,.79,146],['foot',-.23,.951,167]]
}
function markers(){
 let rect=canvas.getBoundingClientRect(),box=$('viewport').getBoundingClientRect(),w=box.width,h=box.height,back=Math.cos(yaw)<0
 const front=Math.abs(Math.sin(yaw))<.13
 $('tags').replaceChildren()
 if(!front)return
 const pins=labels[back?'back':'front']
 for(let [key,offset,top,x] of pins){
  const d=Math.sign(offset),X=w/2+d*x*rect.width/1028,Y=top*h
  const e=document.createElement('button')
  e.className='tag'+(key===part?' picked':'');e.textContent=regions[key][0]
  e.dataset.tag=key;e.onclick=()=>choose(key,0,false);$('tags').append(e)
  const edge=Math.min(w/2-e.offsetWidth-3,Math.max(h*.231,w*.308)),left=w/2+(d<0?-edge-e.offsetWidth:edge)
  const line=document.createElement('i'),dot=document.createElement('i')
  line.className='guide';dot.className='dot'
  e.style.cssText='left:'+left+'px;top:'+(Y-e.offsetHeight/2)+'px'
  let end=left+(d<0?e.offsetWidth:0)
  line.style.cssText='left:'+Math.min(end,X)+'px;top:'+Y+'px;width:'+Math.abs(X-end)+'px'
  dot.style.cssText='left:'+(X-3.5)+'px;top:'+(Y-3.5)+'px'
  $('tags').prepend(line,dot)
 }
}
function render(){
 view.draw(yaw,part,side,bones);markers()
 $('outer').setAttribute('aria-pressed',!bones);$('inner').setAttribute('aria-pressed',bones)
 document.querySelectorAll('[data-yaw]').forEach(el=>{let a=+el.dataset.yaw;el.setAttribute('aria-pressed',Math.abs(Math.cos(yaw)-Math.cos(a))<.07)})
 $('hint').textContent=bones?'骨骼位置示意 · 点选仍对应体表区域':'左右拖动旋转 · 点身体或标签选位置'
}
function rotate(a){cancelAnimationFrame(frame);frame=0;yaw=a;render()}
$('inner').onclick=()=>{bones=true;render()};$('outer').onclick=()=>{bones=false;render()}
document.querySelectorAll('[data-yaw]').forEach(b=>b.onclick=()=>rotate(+b.dataset.yaw))
const vp=$('viewport')
vp.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY,yaw];vp.setPointerCapture(e.pointerId)}
vp.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0];if(Math.abs(dx)<4)return;yaw=drag[2]+dx*.014;if(!frame)frame=requestAnimationFrame(()=>{frame=0;render()})}
vp.onpointercancel=()=>{drag=null}
vp.onpointerup=e=>{
 if(!drag)return
 let tap=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<7;drag=null
 if(!tap)return
 let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height
 if(x<0||y<0||x>=canvas.width||y>=canvas.height)return
 let id=view.hit(x,y)
 if(!id)for(let t=4;t<18&&!id;t+=4)for(let [a,b] of [[t,0],[-t,0],[0,t],[0,-t]]){id=view.hit(x+a,y+b);if(id)break}
 if(id){let [key,d]=id.split(':');choose(key,center.includes(key)?0:+d,false)}
}
function scrollPanel(){if(innerWidth<=780)$('panel').scrollIntoView({block:'start',behavior:'instant'})}
function spotlight(k,locked=false){
 const film=({shoulder:'肩痛的三个位置',hip:'深蹲时髋前夹痛',elbow:'肘内、肘外与肘窝',wrist:'握杠时手腕疼',knee:'膝前痛与关节缝痛',ankle:'脚踝和足跟痛'})[k]
 const guide=film?'<a class="preview" href="#watch/guide-'+k+'"><img src="/media/guide-'+k+'.jpg" alt=""><span><small>位置讲解 · 21 秒</small><b>'+film+'</b></span><i>▶</i></a>':''
 return '<div class="related">'+guide+'<div><a href="#library/'+k+'">查'+regions[k][0]+'常见问题 ↗</a>'+(regions[k][3]?'<a href="#videos/'+k+'">'+(locked?'仅看示范':'看动作视频')+' ↗</a>':'')+'</div></div>'
}
function home(){
 part='';side=0;kind=-1;render()
 panel.innerHTML='<span class="eyebrow">身体地图</span><h1>哪里不舒服？</h1><p>点身体选位置，也可以直接查动作。</p><div class="quick">'+['neck','shoulder','low','hip','knee','ankle'].map(key=>'<button data-key="'+key+'">'+regions[key][0]+'<span>↗</span></button>').join('')+'</div><button class="action" data-act="list">查看全部 21 个部位</button><div class="lookup"><a href="#library">⌕　搜卧推、深蹲、肩峰撞击…</a><a href="#videos">▶　看视频</a></div><button class="quiet" data-act="help">哪些情况要先去医院？</button>'
}
function title(){
 let lr=side?(side<0?'右侧 · ':'左侧 · '):''
 return '<div class="between"><button class="quiet" data-act="home">‹ 重新选位置</button><button class="quiet" data-act="list">部位列表</button></div><h2>'+lr+regions[part][0]+'</h2>'
}
function choose(key,d=0,reorient=true){
 part=key;side=d;kind=-1
 if(reorient)yaw=rear.includes(key)?Math.PI:0
 render()
 let s=regions[key],body=title()+'<div class="box"><span class="eyebrow">附近的结构</span><br>'+s[1]+'<br><button class="quiet" data-act="bone">查看骨骼位置 ↗</button></div>'
 if(!s[3])body+='<div class="box alert"><b>这个位置先不安排跟练</b><p>'+s[2]+'</p></div><button class="action secondary" data-act="help">查看就医提示</button>'
 else body+='<h3>最像哪种感觉？</h3><div class="choices">'+types.map(([a,b],i)=>'<button data-type="'+i+'"><b>'+a+'</b><small>'+b+'</small></button>').join('')+'</div><small>这里按感受选择下一步，不能用来确诊。</small>'
 panel.innerHTML=body+spotlight(key,!s[3]);scrollPanel()
}
function prefix(){return title()+'<button data-act="back" class="chip">'+types[kind][0]+'　换一种 ↺</button>'}
function evaluateType(n){
 kind=n
 const tips=[
 '先看看日常动作有没有受影响。如果只是轻微酸胀，可以从小幅度活动开始。',
 '先松一松，别一下拉到底。只有活动起来舒服才继续。',
 '先退出引起顶痛的角度。不要反复挤压测试，也不要用力掰开。反复卡痛建议预约运动医学科。真的锁住不能动，立即就医。',
 '先停下会引出麻电感的动作。记录麻到哪里、持续多久，尽快就医评估。出现新发无力或麻木范围扩大，立即就医。',
 '暂停训练。突然剧痛、关节红热或明显肿痛，今天就医。外伤后不能负重、畸形或麻木，立即急诊。',
 '先不跟练。记下疼痛位置、持续时间和触发动作。休息痛、夜间痛、反复或加重，建议尽快面诊。']
 const urgent=part==='hip'&&n===4?'<div class="box alert"><b>今天先别练髋</b><p>摔伤后剧痛、腿麻或不能负重，立即急诊。突然剧痛、髋部发热肿胀或伴发烧，今天就医。</p>记下疼痛何时开始、有没有撞伤。不用再深蹲试痛。</div>':'<p>'+tips[n]+'</p>'+safety
 panel.innerHTML=prefix()+urgent+(n<2?'<p class="muted">刚受伤、近期手术、有医生限制、头晕或日常活动已受影响，也先暂停。仅适合成人轻微不适。</p><button class="action" data-act="ok">没有以上情况，日常活动正常</button><button class="action secondary" data-act="stop">有以上情况，或拿不准</button>':'<button class="action secondary" data-act="back">重新选择感受</button>')
 panel.innerHTML+=spotlight(part,n>=2)
 scrollPanel()
}
function row(id,label){
 let [name,cue,len]=movies[id]
 return '<button class="videoRow" data-video="'+id+'"><img src="/media/'+id+'.jpg" alt=""><div><small>'+label+' · '+len+'</small><b>'+name+'</b><small>'+cue+'</small></div><i>▶</i></button>'
}
function plan(){
 if(kind<0||kind>1||!regions[part][3])return
 let s=regions[part]
 panel.innerHTML=prefix()+'<p>'+s[2]+'</p><h3>先试一个动作</h3>'+row(s[3],kind?'轻松活动':'恢复活动')+'<p class="muted">先看一遍，按舒服的幅度试 2–3 次。轻松无痛、次晨也没加重，下次再试第二项。</p>'+row(s[4],'下一步 · 控制练习')+(['hip','glute'].includes(part)?'<a class="action secondary" href="/hip">髋部自测与跟练 ↗</a>':'')+'<div class="box alert">痛了、麻了、感觉不稳，马上停。第二天更不舒服就暂停，反复出现请就诊。</div><button class="action" data-act="home">回到身体地图</button>'
 panel.innerHTML+=spotlight(part)
 scrollPanel()
}
function modal(name,html){
 $('modalTitle').textContent=name;$('modalBody').innerHTML=html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function stopVideo(){let el=dlg.querySelector('video');if(el)el.pause()}
dlg.onclose=()=>{stopVideo();$('modalBody').replaceChildren()}
$('close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dlg.close()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVideo()})
function list(){modal('按部位找',groups.map(([g,keys])=>'<h3>'+g+'</h3><div class="quick">'+keys.split(' ').map(k=>'<button data-key="'+k+'">'+regions[k][0]+'</button>').join('')+'</div>').join(''))}
function help(){modal('什么时候先停下？',safety+'<p>有新伤、刚做过手术、活动受限或不确定原因，先找医生或物理治疗师。</p><p>位置相同，疼痛来源也可能不同。模型为简化的三维示意，省略了部分结构。动画仅示范动作方向，不能替代查体。</p><p>这里只在页面里使用你的选择。髋部记录保存在当前浏览器，清除浏览数据后会丢失。</p>')}
$('list').onclick=list;$('help').onclick=help
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let {key,type,video,act}=b.dataset
 if(key){if(dlg.open)dlg.close();choose(key)}
 if(type!==undefined)evaluateType(+type)
 if(video){
  modal(movies[video][0],'<video playsinline controls autoplay src="/media/'+video+'.mp4"></video><p>'+movies[video][1]+'。'+(video[0]==='m'?'高音开始，低音回位。':'这段示范没有声音。')+'</p><p class="muted">不用追求和画面一样的幅度。出现疼痛或头晕就停。</p><button data-act="replay" class="action">再看一遍</button>')
 }
 if(act==='replay'){let v=dlg.querySelector('video');v.currentTime=0;v.play().catch(()=>{})}
 if(act==='home'){home();window.scrollTo(0,0)}
 if(act==='list')list()
 if(act==='help')help()
 if(act==='back')choose(part,side,false)
 if(act==='bone'){bones=true;rotate(rear.includes(part)?Math.PI:0);window.scrollTo(0,0)}
 if(act==='ok')plan()
 if(act==='stop'){panel.innerHTML=prefix()+'<h3>今天先别练</h3>'+safety+'<p>拿不准时，先请医生或康复治疗师评估。</p>'+spotlight(part,true);scrollPanel()}
})
window.addEventListener('resize',markers)
home()
const refs=[
 [
  "颈部活动",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems"
 ],
 [
  "肩部活动",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-shoulder-problems/"
 ],
 [
  "肘部活动",
  "https://www.leedsth.nhs.uk/patients/resources/elbow-exercises/"
 ],
 [
  "手和腕",
  "https://www.leedsth.nhs.uk/patients/resources/wrist-exercises/"
 ],
 [
  "上背痛",
  "https://www.berkshirehealthcare.nhs.uk/advice/mid-back-pain"
 ],
 [
  "下背部活动",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain"
 ],
 [
  "膝部练习",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems"
 ],
 [
  "大腿练习",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-thigh-problems"
 ],
 [
  "小腿与脚踝",
  "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-calf-and-ankle-problems/"
 ],
 [
  "力量和平衡",
  "https://www.nhsinform.scot/healthy-living/preventing-falls/keeping-well/strength-and-balance-exercises"
 ],
 [
  "头痛",
  "https://www.nhs.uk/symptoms/headaches/"
 ],
 [
  "胸痛",
  "https://www.nhs.uk/symptoms/chest-pain/"
 ],
 [
  "腹痛",
  "https://www.nhs.uk/symptoms/stomach-ache/"
 ],
 [
  "背痛警示",
  "https://www.nhs.uk/conditions/back-pain/"
 ],
 [
  "深静脉血栓",
  "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/"
 ],
 [
  "卒中信号",
  "https://www.nhs.uk/conditions/stroke/symptoms/"
 ],
 [
  "髋部练习",
  "https://mskdorset.nhs.uk/hip-pain/hip-pain-hip-impingement/"
 ],
 [
  "髋痛警示",
  "https://www.nhs.uk/symptoms/hip-pain/"
 ]
]
$('sources').onclick=()=>modal('资料来源','<p>参考英国 NHS 的公众运动指导和就医提示。动画和练习顺序由本站制作，示范次数只作起点。</p>'+refs.map(([label,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>').join(''))
