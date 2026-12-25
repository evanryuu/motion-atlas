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
function stand(v,side,abd){
 // The figure faces the viewer. The moving leg is opposite the supporting leg.
 const shift=abd?-side*35*abd:side*v*39, mid=360+shift, Y=422
 const span=abd?54:76
 disk(360,710,185,'#b4d1c7',10)
 for(let d of [-1,1]){
 let h=[mid+d*32,Y],a=[360+d*span,682],moving=abd&&d===side
 if(moving){let x=360+d*(span+v*88);a=[x,Y+sqrt(260*260-(x-h[0])**2)-4*v]}
 leg(h,between(h,a,.51),a,true,false,moving?d*v*.09:0)
 if(moving)arrow([360+d*142,568],[360+d*215,552])
 }
 body([mid,Y],0,true)
 for(let i of [-1,1]){let x=360+i*229;rect(x-10,410,20,300,6,'#769796');rect(x-27,700,54,12,5,'#527778')}
 rect(105,405,510,17,8,'#476970')
 for(let d of [-1,1]){let w=[360+d*113,406];arm([mid+54*d,Y-126],[mid+82*d,Y-58],w);rect(w[0]-12,400,24,18,7,skin)}
 c.setLineDash([9,8]);line([mid-78,437],[mid+78,437],4,lime);c.setLineDash([])
 if(!abd){arrow([mid+side*85,338],[mid+side*160,338]);disk(360+side*span,717,32,teal,4)}
 else ring([mid+side*37,437])
}
function joint(a,b,L,M,dir){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),j=(L*L-M*M+d*d)/2/d,k=sqrt(Math.max(0,L*L-j*j))*dir
 return [a[0]+(j*dx-k*dy)/d,a[1]+(j*dy+k*dx)/d]
}
function squat(v){
 disk(352,710,140,'#b4d1c7',10)
 rect(480,390,155,19,8,'#557e80');rect(503,404,20,301,4,'#789c9a');rect(474,700,78,10,4,'#527778')
 let h=[352-65*v,423+54*v],a=[350,682],k=joint(h,a,133,128,-1),ang=.035+.42*v,s=off(h,125*sin(ang),-125*cos(ang)),w=[496,388]
 for(let f of [true,false]){let x=f?21:0;leg(off(h,x,0),off(k,x,0),off(a,x,0),false,f);if(f)arm(off(s,12,0),joint(off(s,12,0),off(w,18,0),89,95,1),off(w,18,0),true)}
 body(h,ang,false,-ang*.54);arm(s,joint(s,w,88,96,1),w);ring(h)
 arrow([240,411],[182,469]);c.setLineDash([7,9]);line([118,493],[266,493],3,teal);c.setLineDash([])
}
function bridge(v){
 c.save();c.translate(-8,-9)
 rect(56,698,634,14,6,'#62948c');rect(56,695,634,6,3,'#90b6ac')
 let s=[222,654],a=[518,669],ang=-1.50-.42*v
 let h=off(s,-131*sin(ang),131*cos(ang)),k=joint(h,a,137,132,-1)
 for(let f of [true,false]){let x=f?19:0;leg(off(h,x,0),off(k,x,0),off(a,x,0),false,f)}
 // The neck and head rest on the mat while the trunk pivots.
 c.save();c.translate(39,0);let n=[139,657];limb([183,654],n,17,17,shade);rect(104,630,73,62,26,skin)
 path('M118 636 L115 623 L129 632Z',skin)
 path('M157 688 Q90 713 94 660 Q89 629 112 627 Q120 641 116 657 L148 669Z',ink)
 disk(137,663,8,skin);disk(120,641,3,ink);line([142,632],[142,639],2,shade)
 c.restore();disk(...h,33,navy)
 at(h,ang,()=>path('M-32 -7 Q-27 -48 -37 -124 Q-33 -154 8 -152 Q48 -131 36 -91 L32 -8 Q0 3 -32 -7Z',shirt))
 arm([224,659],[300,679],[386,682]);rect(382,675,42,15,7,skin)
 ring(h);arrow([337,552],[337,475])
 c.restore()
}
function card(k,t){
 const cards=[
 ['右髋训练','先确认今天适合练习',['能正常走路，静息时无痛','髋没有真的锁住，也没有新发无力','反复卡压，近期预约运动医学科'], '突然剧痛、不能负重或髋部热肿伴发热，请急诊'],
 ['自测结果','两项都轻松无痛？',['是   继续下一组，可暂停休息','有顶痛、卡顿或不稳   今天先停','症状反复或影响走路   尽快面诊'],'只在无痛范围练习，不用找到疼痛临界点'],
 ['训练结束','明早再看一次',['走路、从平常的椅子起身是否如常？','如常   隔天再练，先重复相同的量','加重   暂停，恢复后减量或面诊'],'今天不再加杠铃，也不用坐低凳测试']]
 let [a,b,ls,f]=cards[k]
 rect(0,0,720,1000,0,ink)
 txt('HIP   /   01',50,72,25,lime,700);txt(a,670,72,26,white,500,'right')
 line([50,123],[670,123],2,'#46616a')
 txt(b,50,225,46,white,700)
 ls.forEach((l,i)=>{let y=358+i*121;disk(72,y,21,lime);txt(String(i+1),72,y-1,24,ink,700,'center');txt(l,111,y,29,white,500)})
 rect(44,750,632,128,24,'#204653')
 let chunks=k==0?['突然剧痛、不能负重或髋部热肿伴发热，','请尽快急诊。']:[f]
 chunks.forEach((s,i)=>txt(s,360,812-(chunks.length-1)*22+i*44,26,lime,700,'center'))
 if(k===0)txt('高音开始动作，低音回位，双响换边或收操',360,703,24,lime,500,'center');rect(50,934,620*t,6,3,lime)
}
const meta=[['扶稳左右移重心','两脚不离地，身体小幅平移',4,4,4],['扶稳浅蹲','髋略向后，脚跟贴地，膝盖朝脚尖方向',3,6,4],['扶稳站姿髋外展','脚尖朝前，腰带保持水平，身体不侧倒',10,5,5],['小幅双腿臀桥','双脚踩稳，收臀抬髋，腰部不往上顶',6,6,7]]
const times=[10,22,24,9,64,46,10]
function draw(index,t){
 if([0,3,6].includes(index)){card(index/3,t/times[index]);return}
 let i=index-(index<3?1:2),[name,tip,n,period,prep]=meta[i],T=t-prep
 let change=i==2&&T>=25&&T<32
 if(i===2&&T>=32)T-=7
 let j=Math.min(n-1,Math.max(0,Math.floor(T/period))),u=(T-j*period)/period,side=i==2?(change?(t<33.5?-1:1):(j<5?-1:1)):(j%2?1:-1),ending=T>=period*n
 let ready=T<0,hold=change||ready||ending,up=[.37,.48,.38,.33][i],down=[.57,.57,.56,.63][i]
 let v=hold?0:.5-.5*cos(PI*Math.max(0,Math.min(u/up,1,(1-u)/(1-down))))
 let stage=ready?['双手扶稳，两脚分开','手扶固定台面，站稳','双手扶稳，重心放左脚','仰卧屈膝，双手放两侧'][i]:change?'换边，重心移向右脚':ending?'放松，留意髋前侧的感觉':u<up?[side<0?'移向右脚':'移向左脚','慢慢浅蹲',side<0?'右腿向外':'左腿向外','轻轻抬髋'][i]:u<down?['保持','舒适就好','稳住','收臀，正常呼吸'][i]:['回到中间','平稳站起','缓慢收回','慢慢落下'][i]
 backdrop()
 txt((i<2?'功能自测':'基础力量')+'    /    0'+(i%2+1),42,45,24,teal,700)
 txt(name,40,104,43,ink,700)
 let right=ready?'准备 '+Math.ceil(-T):change?'换边 '+Math.ceil(32-T):ending?'完成':(i==2?(side<0?'右腿  ':'左腿  '):'')+(i==2?j%5+1:j+1)+' / '+(i==2?5:n)
 txt(right,673,103,32,teal,700,'right')
 if(i==1)squat(v);else if(i==3)bridge(v);else stand(v,side,i==2?(change?Math.max(.001,Math.min(1,Math.abs(t-33.5)/2)):1):0)
 if(i==3){txt('肩背与头贴垫',81,262,33,ink,700);txt('只需抬起一小段',81,317,29,teal,500);line([81,364],[639,364],2,'#c9dfd3')}
 if(i==0||i==2){txt('本人右侧',118,213,22,teal,700,'center');txt('本人左侧',600,213,22,teal,700,'center')}
 txt(stage,360,795,35,ink,700,'center');txt(tip,360,855,27,teal,500,'center')
 rect(40,899,640,6,3,'#cfddd7');rect(40,899,Math.max(.2,t/times[index]*640),6,3,teal)
 txt('出现顶痛、卡住或不稳就停下',360,949,26,coral,700,'center')
}
if(process.argv[2]==='preview'){times.forEach((d,i)=>{draw(i,[5,6,7,4,7.4,10,4][i]);fs.writeFileSync('p'+i+'.png',cv.toBuffer('image/png'))})}
module.exports={cv,draw,times}
