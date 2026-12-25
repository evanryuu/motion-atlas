const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
const cv=createCanvas(720,1000),c=cv.getContext('2d'),{PI,cos,sin,sqrt,atan2}=Math
const ink='#102f39',light='#eaf4ee',teal='#087a70',skin='#de9365',shade='#bc704c',shirt='#137f77',navy='#1c3952',lime='#d4f58c',white='#ffffff',coral='#af4027'
const fill=(col)=>c.fillStyle=col,txt=(s,x,y,size=26,col=ink,w=500,align='left')=>{c.textAlign=align;c.textBaseline='middle';c.font=w+' '+size+'px "Noto Sans CJK JP"';fill(col);c.fillText(s,x,y)}
function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);fill(col);c.fill()}
function disk(x,y,r,col,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,2*PI);fill(col);c.fill()}
function path(p,col){fill(col);c.fill(new Path2D(p))}
function line(a,b,w,col){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineCap='round';c.lineWidth=w;c.stroke()}
function at([x,y],ang,f){c.save();c.translate(x,y);c.rotate(ang);f();c.restore()}
const off=([x,y],u,v)=>[x+u,y+v],between=([x,y],[u,v],p)=>[x+(u-x)*p,y+(v-y)*p]
function limb(a,b,r,s,col){
 let t=atan2(b[1]-a[1],b[0]-a[0]),l=Math.hypot(b[0]-a[0],b[1]-a[1])
 at(a,t,()=>{path('M0 '+(-r)+' L'+l+' '+(-s)+' L'+l+' '+s+' L0 '+r+'Z',col);disk(0,0,r,col);disk(l,0,s,col)})
}
function arrow(a,b,col=teal){
 line(a,b,6,col);at(b,atan2(b[1]-a[1],b[0]-a[0]),()=>{line([-14,-11],[0,0],6,col);line([-14,11],[0,0],6,col)})
}
function ring([x,y]){disk(x,y,19,'#ffffff61');disk(x,y,13,ink);disk(x,y,9,lime)}
function shoe(a,front=false,dark=false,ang=0){at(a,ang,()=>{
 let col=dark?'#63818a':'#173847'
 if(front){rect(-15,-4,30,28,10,col);disk(0,16,18,col,10);rect(-18,20,36,6,3,'#fff');line([-6,7],[6,7],3,'#d9eee9')}
 else{path('M-13 -6 Q-20 8 -14 22 L55 22 Q57 11 44 10 Q25 8 13 -6 Q8 -9 5 -4 Q0 2 -13 -6Z',col);rect(-16,19,72,7,3,white);line([12,3],[26,10],4,'#c3edab')}
})}
function leg(h,k,a,front=false,far=false,ang=0){
 let col=far?shade:skin
 limb(h,k,25,16,col);limb(k,between(k,a,.39),15,17,col);limb(between(k,a,.32),a,17,10,col)
 limb(between(k,a,.76),a,12,11,'#fdfbf4');line(between(k,a,.77),between(k,a,.86),18,'#d3e3e1')
 let t=between(h,k,.62);limb(h,t,front?29:33,24,far?'#14283d':navy)
 at(t,atan2(k[1]-h[1],k[0]-h[0]),()=>{rect(-14,-24,24,48,3,far?'#14283d':navy);rect(-3,-24,4,48,1,'#455e73')})
 shoe(a,front,far,ang)
}
function body(h,ang,front=false,headang=0){
 at(h,ang,()=>{
 if(front){rect(-59,-17,118,55,20,navy)}
 else disk(0,0,34,navy,31)
 rect(-18,-171,36,52,10,shade)
 if(front){
 path('M-56 -134 Q-48 -145 -17 -149 Q0 -127 17 -149 Q48 -145 56 -134 L61 -109 L52 -58 L58 -9 Q0 0 -58 -9 L-52 -58 L-61 -109Z',shirt)
 path('M-53 -109 Q-37 -59 -11 -43 L-52 -56 L-58 -9 L-39 -8 L-47 -107Z','#0a6f6c')
 rect(20,-118,20,6,3,lime)
 }else{
 path('M-28 -7 C-25 -61 -58 -135 -18 -146 L13 -147 Q42 -120 35 -91 L32 -9 Q10 1 -35 -6Z',shirt)
 path('M-36 -104 L-13 -65 L-28 -65 L-7 -24 L-34 -8 Q-28 -47 -36 -104Z','#056763')
 }
 at([0,-177],headang,()=>{
 if(front){
 disk(0,0,33,shade,13);rect(-29,-32,58,67,25,skin)
 path('M-29 2 Q-42 -39 -23 -38 Q-9 -52 22 -41 Q39 -35 29 2 L21 -21 Q6 -13 -19 -20Z',ink)
 for(let i of [-1,1]){disk(i*12,-2,2.7,ink);line([i*8,-10],[i*16,-11],3,ink)}
 line([-5,19],[5,19],2,'#8c452d')
 }else{
 rect(-25,-30,56,66,18,skin);path('M28 -9 L38 6 L27 8Z',skin)
 path('M-22 15 Q-39 -3 -31 -25 Q-34 -44 -7 -41 Q32 -48 36 -24 Q26 -14 6 -19 L0 -1 L-14 9Z',ink)
 disk(-5,1,7,skin,9);disk(20,-3,3,ink);line([15,-11],[24,-10],3,ink);line([22,18],[29,17],2,'#8c452d')
 }
 })
 })
}
function arm(s,e,w,far=false){
 let col=far?shade:skin;limb(s,e,16,12,col);limb(e,w,13,9,col)
 limb(s,between(s,e,.52),22,18,far?'#075654':'#13958b')
 let t=between(s,e,.52);at(t,atan2(e[1]-s[1],e[0]-s[0]),()=>{rect(-11,-18,20,36,3,far?'#075654':'#13958b');rect(0,-18,4,36,1,lime)})
 disk(...w,12,col,11)
}
function backdrop(){
 rect(0,0,720,1000,0,'#f6f8f2')
 rect(24,152,672,596,32,'#e4f1eb')
 c.save();c.beginPath();c.roundRect(24,152,672,596,32);c.clip()
 for(let i=40;i<720;i+=48)line([i,152],[i,748],1.2,'#d4e8e1')
 for(let i=165;i<680;i+=48)line([24,i],[696,i],1.2,'#d4e8e1')
 rect(24,686,672,70,0,'#cfe3db');c.restore()
}
function joint(a,b,L,M,dir){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),j=(L*L-M*M+d*d)/2/d,k=sqrt(Math.max(0,L*L-j*j))*dir
 return [a[0]+(j*dx-k*dy)/d,a[1]+(j*dy+k*dx)/d]
}
const list={
 chin:['轻收下巴','视线平着，头往后移一点','头向后平移','回到中间'],
 blade:['肩胛后收','双肩放松，肩胛骨轻轻往中间靠','肩胛靠拢','放松'],
 raise:['手臂前举','拇指朝上，抬到舒服的位置就够','向前抬起','慢慢放下'],
 curl:['屈伸肘','大臂留在身旁，别甩手','屈肘','伸回去'],
 hold:['屈肘停留','空手练，弯到直角附近停两秒','弯到直角附近','慢慢放下'],
 wrist:['手腕屈伸','前臂放稳，手腕伸出桌沿','手背轻抬','慢慢放下'],
 fist:['轻握拳再松开','手指慢慢弯，拇指留在外面','轻轻握拢','张开手'],
 fan:['手指分开','手腕摆正，手指向两边张开','手指分开','慢慢并拢'],
 slide:['仰卧滑跟','脚跟贴垫，膝盖朝上','脚跟向回滑','滑回原位'],
 extend:['坐姿伸膝','坐稳，伸直一条小腿，不要猛踢','缓缓伸膝','慢慢放下'],
 pump:['踝泵','小腿有支撑，脚踝轻轻上下动','脚尖勾向自己','轻轻往远处送'],
 heel:['坐姿提踵','前脚掌踩地，两侧脚跟一起抬起','抬起脚跟','轻轻落地'],
 toe:['坐姿抬前脚掌','脚跟别离地，前脚掌往上抬','抬起前脚掌','轻轻落地'],
}
function upper(id,v){
 c.save();c.translate(340,589);c.scale(1.68,1.68)
 if(id==='blade'){
  body([0,0],0,true)
  rect(-31,-204,62,54,20,ink);disk(0,-198,32,ink,22);rect(-18,-163,36,20,6,shade);rect(-40,-128,80,45,8,shirt)
  for(let d of [-1,1]){
   let x=d*(60-11*v)
   arm([x,-118],[x+12*d,-46],[x+9*d,35])
   at([x*.66,-109],d*.14,()=>{path('M-15 -10 L15 -10 L0 34Z','#83cdb3')})
   arrow([d*121,-102],[d*75,-102])
  }
  rect(-57,-11,114,120,12,navy)
 }else{
  let a=id==='chin'?1:0,h=[0,0]
  if(a){
   c.save();c.beginPath();c.rect(-260,-144,520,291);c.clip();body(h,0);c.restore()
   limb([11-12*v,-171],[0,-142],16,17,shade)
   c.save();c.translate(12-12*v,0);c.beginPath();c.rect(-260,-260,520,116);c.clip();body(h,0);c.restore()
   arrow([-46,-174],[-114,-174]);c.setLineDash([5,6]);line([56,-180],[132,-180],2,teal);c.setLineDash([])
  }else body(h,0)
  let theta=id==='raise'?.1+.99*v:.04,s=[0,-123],e=off(s,76*sin(theta),76*cos(theta)),b=id==='curl'?.2+1.94*v:id==='hold'?.1+1.47*v:theta+.11,w=off(e,72*sin(b),72*cos(b))
  arm(s,e,w);limb(w,off(w,17*sin(b),17*cos(b)),11,8,skin)
  if(id==="raise")arrow([73,-100],[92,-159])
  if(['curl','hold'].includes(id)){ring(e);arrow([111,0],[111,-67])}
  rect(-33,6,63,110,10,navy)
 }
 c.restore()
}
function wrist(v){
 rect(50,493,337,29,8,'#5d7a80');rect(92,522,35,162,6,'#789e9a')
 limb([119,446],[410,459],45,30,skin)
 at([410,459],.31-.72*v,()=>{limb([0,0],[96,0],30,36,skin);limb([94,0],[194,12],34,16,skin);limb([41,9],[115,33],17,14,shade);line([129,-4],[191,6],3,shade)})
 ring([410,459]);arrow([562,317],[538,245])
}
function fingers(id,v){
 let close=id==='fist'?v:0,spread=id==='fan'?v:0
 rect(293,522,136,166,27,skin);rect(250,370,222,225,73,skin)
 for(let j=0;j<4;j++){
  let x=279+j*54,h=[138,163,155,117][j],a=(j-1.5)*.22*spread,t=close*1.12
  let base=[x,401],mid=off(base,sin(a)*h*.53,-h*.53*cos(t)*cos(a)),tip=off(mid,sin(a)*h*.47,-h*.47*cos(2.53*t)*cos(a))
  limb(base,mid,25,24,skin);limb(mid,tip,23,21,close>.6?'#d4885e':skin)
  if(close>.65)disk(...tip,14,'#f0b590',16)
 }
 limb([287,513],[214+45*close,469],35,28,skin);limb([214+45*close,469],[183+164*close,392+49*close],28,23,'#e59e74')
 if(id==='fan'){arrow([171,290],[102,278]);arrow([546,290],[615,278])}else arrow([534,322],[534,400])
}
function seated(id,v){
 c.save();c.translate(-30,62);c.scale(1.22,1.22)
 let h=[212,337],k=[344,349],a=[345,477],bend=id==='extend'?v*1.27:0
 rect(138,367,148,14,4,'#547980');for(let x of [147,256])rect(x,379,14,126,5,'#678e8b')
 body(h,0)
 for(let far of [true,false]){
  let x=far?23:0,ang=far?0:bend
  let f=[345+x+128*sin(ang),349+128*cos(ang)],rot=-ang
  if(id==='toe'){rot=-.42*v;f[1]-=4*v;f[0]-=10*v}
  if(id==='heel'){rot=.39*v;f[1]-=18*v;f[0]+=4*v}
  leg(off(h,x,0),off(k,x,0),f,false,far,rot)
 }
 arm([212,213],[222,297],[286,313])
 if(id==='extend')arrow([473,477],[520,413]);else if(id==='heel')arrow([311,493],[311,436]);else arrow([445,485],[445,428])
 c.restore()
}
function mat(id,v){
 c.save();c.translate(9,-75)
 rect(32,698,640,15,6,'#548783')
 let h=[263,664],s=[132,659]
 body(h,-PI/2);arm(s,[200,675],[278,681])
 for(let far of [true,false]){
  let a=[520-(id==='slide'&&!far?95*v:0),670],k=joint(h,a,133,126,-1),ang=id==='pump'&&!far?-.69-.94*v:(id==='slide'&&!far?-.87+.59*v:-.87)
  if(far){a[0]+=16;k[0]+=12}
  if(id==='pump'){a[1]-=23;k[1]-=22}
  leg(h,k,a,false,far,ang)
 }
 if(id==='pump'){rect(363,664,139,33,15,'#79a59f');arrow([622,572],[574,518])}else arrow([546,730],[441,730])
 c.restore()
}
function frame(id,t){
 const [name,tip,rise,fall]=list[id],u=t%5/5,b=id==='hold'?.72:.57,L=id==='hold'?.3:.39,v=.5-.5*cos(PI*Math.max(0,Math.min(u/L,1,(1-u)/(1-b))))
 backdrop()
 c.save();c.beginPath();c.roundRect(24,152,672,596,32);c.clip()
 if(id==='wrist')wrist(v)
 else if(['fist','fan'].includes(id))fingers(id,v)
 else if(['extend','heel','toe'].includes(id))seated(id,v)
 else if(['slide','pump'].includes(id))mat(id,v)
 else upper(id,v)
 c.restore()
 txt('动 作 示 范',42,46,22,teal,700);txt(name,40,103,42,ink,700)
 txt((Math.floor(t/5)+1)+' / 3',680,98,31,teal,700,'right')
 txt(u<L?rise:u<b?'停一下':fall,360,795,35,ink,700,'center');txt(tip,360,855,27,teal,500,'center')
 rect(40,899,640,6,3,'#cfddd7');rect(40,899,Math.max(.2,t/15*640),6,3,teal)
 txt('全程保持舒适，出现疼痛就停下',360,949,26,coral,700,'center')
}
if(process.argv[2]==='list')console.log(Object.keys(list).join(' '))
else if(process.argv[2]==='preview'){for(let id in list){frame(id,2.43);fs.writeFileSync(id+'.jpg',cv.toBuffer('image/jpeg',85))}}
else (async()=>{for(let i=0;i<225;i++){frame(process.argv[2],i/15);if(!process.stdout.write(cv.data()))await require('events').once(process.stdout,'drain')}})()
