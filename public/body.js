// Procedural 3D surface atlas. Each triangle belongs to a selectable region.
function atlas(canvas,software=false){
let {cos,sin,PI,hypot}=Math,V=[],T=[],ids=[],bone=0
function mesh(rows,id,d=0,n=22){
 let off=V.length
 function ring([y,X,Z,w,h]){
  for(let j=0;j<n;j++){
   let a=j*2*PI/n,u=cos(a),v=sin(a),x=X*(d||1)+u*w,z=Z+v*h
   let g=(p,q,r,s)=>Math.exp(-(((Math.abs(x)-p)/r)**2+((y-q)/s)**2))
   if(!bone&&id==='head'&&v>0)z+=18*g(0,139,13,18)+9*g(0,117,13,31)-8*g(35,111,25,11)+5*g(31,96,33,9)+3*g(0,165,30,7)
   if(id===trunk)z+=v>0?v*(18*g(90,398,83,56)-9*g(0,404,14,96)-6*g(85,458,94,10)+7*g(38,550,37,132)+4*g(42,590,45,98)*cos((y-516)*.09)):v*v*(13*g(0,537,16,219)-11*g(95,411,65,97)+13*g(0,864,15,73))
   let i=V.length;const inset=bone||id==='head'||id==='hand'||id==='foot'?0:y<258?.035:y<851?.106:y<1235?.082:.057
   V.push([x,y,z,0,0,0,0,0,u*w*inset,v*h*inset])
   if(i-off>=n){
    let a=i-n,b=a+(j===n-1?1-n:1),name=typeof id==='function'?id(y,v):id
    let key=name+':'+(d||(['hip','glute'].includes(name)?(x>0?1:-1):0))
    if(!ids.includes(key))ids.push(key)
    for(let [A,B,C] of [[a,b,a+n],[b,b+n,a+n]])T.push([A,B,C,ids.indexOf(key),bone])
   }
  }
 }
 let l=rows.length
 for(let i=0;i<l-1;i++){
  let p=rows[i-1]||rows[i],a=rows[i],b=rows[i+1],q=rows[i+2]||b
  let steps=bone?1:(id==='head'||id===trunk?3:2)
  for(let k=0;k<steps;k++){let t=k/steps;ring(a.map((e,j)=>e+(b[j]-e)*t*t*(3-2*t)+.42*t*(1-t)*((b[j]-p[j])*(1-t)-(q[j]-e)*t)))}
 }
 ring(rows[l-1])
}
function oval(x,y,z,w,h,r,id,d=0,n=14){mesh(Array.from({length:bone?7:11},(_,i)=>[y-h*cos(i*PI/(bone?6:10)),x,z,w*sin(i*PI/(bone?6:10))+.01,r*sin(i*PI/(bone?6:10))+.01]),id,d,n)}
function trunk(y,z){return y<290?'neck':y<510?(z<0?'back':'chest'):y<751?(z<0?'low':'abdomen'):z<-.3?'glute':'hip'}
mesh([[8,0,-15,10,13],[25,0,-15,55,65],[60,0,-15,78,89],[96,0,-11,83,99],[110,0,-11,82,99],[128,0,-10,79,99],[140,0,-6,76,95],[158,0,1,68,89],[179,0,13,60,77],[202,0,31,42,55],[217,0,57,18,23],[221,0,54,2,3]],'head',0,48)
mesh([[117,0,-24,52,47],[195,0,-20,57,58],[247,0,-24,57,61],[271,0,-23,87,67],[298,0,-16,159,79],[327,0,-12,203,99],[386,0,-7,202,117],[445,0,-6,193,115],[463,0,-6,190,108],[502,0,-5,175,111],[560,0,-6,153,103],[611,0,0,146,99],[660,0,6,141,101],[715,0,2,151,107],[750,0,-5,166,110],[784,0,-8,175,108],[844,0,-13,183,117],[902,0,-10,167,112],[938,0,0,124,83],[963,0,0,52,52],[971,0,0,12,15]],trunk,0,48)
for(let d of [-1,1]){
 oval(81,122,-7,10,28,16,'head',d)
 mesh([[296,177,0,12,19],[310,193,-3,43,59],[347,209,-4,61,76],[382,219,-5,62,78],[426,233,-4,55,62],[459,243,0,51,56],[507,260,0,53,62],[562,277,-8,44,53],[603,288,-12,36,42],[629,297,-14,39,43],[674,316,-10,45,49],[718,332,2,41,44],[789,355,15,30,33],[838,370,29,24,29],[865,378,32,22,28],[875,380,33,6,15]],y=>y<435?'shoulder':y<582?'arm':y<669?'elbow':y<807?'forearm':'wrist',d)
 mesh([[844,370,31,18,23],[885,383,32,32,31],[924,393,32,37,31],[948,401,37,36,26],[967,405,39,22,16]],'hand',d)
 for(let j=0;j<4;j++){let x=375+j*17,z=56-j*11,L=[69,80,74,56][j];mesh([[937,x,z,9,10],[963,x+7,z,9,9],[949+L,x+20,z-7,7,7],[955+L,x+19,z-7,1,1]],'hand',d,10)}
 mesh([[887,366,49,9,12],[910,358,61,13,13],[943,352,68,9,10],[951,353,70,1,1]],'hand',d,10)
 mesh([[793,98,4,40,60],[839,101,1,78,98],[902,98,1,91,116],[968,98,7,91,114],[1041,110,13,85,102],[1126,121,15,72,84],[1192,123,18,63,73],[1258,121,14,54,64],[1294,122,10,53,62],[1332,127,4,53,60],[1392,134,-8,57,64],[1457,142,-22,63,74],[1515,149,-18,57,65],[1594,154,-9,43,47],[1684,161,2,30,35],[1722,163,0,32,36],[1767,165,2,30,38],[1780,165,0,8,8]],(y,z)=>y<928?(z<-.3?'glute':'hip'):y<1241?(z<0?'ham':'quad'):y<1360?'knee':y<1674?(z<0?'calf':'shin'):'ankle',d)
 oval(121,1291,60,30,37,16,'knee',d)
 mesh([[1725,163,13,23,30],[1759,168,34,37,77],[1790,180,66,44,121],[1817,184,70,47,126],[1826,183,66,43,124],[1828,184,66,9,100]],'foot',d)
}
bone=1
// Facial bones. Orbital and nasal depressions displace the anterior skull surface.
const skullStart=V.length
mesh([[12,0,-13,5,9],[21,0,-14,43,54],[39,0,-16,63,74],[70,0,-12,77,91],[90,0,-10,79,98],[97,0,-10,78,96],[106,0,-10,77,94],[116,0,-12,74,94],[126,0,-13,72,94],[134,0,-15,69,97],[140,0,-13,66,91],[148,0,-3,59,86],[158,0,21,44,61],[169,0,50,34,34],[174,0,59,28,21]],'head',0,56)
for(let i=skullStart;i<V.length;i++){
 const v=V[i],x=Math.abs(v[0]),y=v[1]
 if(v[2]<36)continue
 const dip=(p,q,a,b)=>1/(1+(((x-p)/a)**2+((y-q)/b)**2)**3)
 v[2]+=12*dip(0,119,9,18)-31*dip(31,115,19,18)-24*dip(0,146,9,15)+10*dip(51,137,15,10)
}
mesh([[173,0,63,30,16],[181,0,61,35,21],[198,0,62,31,21],[208,0,67,21,14],[211,0,66,9,6]],'head')
for(let i=0;i<24;i++){
 const y=172+i*25.5,z=-44+23*cos(i*.31),w=i<7?16:i<19?21:28
 oval(0,y,z,w,15,20,y<295?'neck':y<520?'back':'low',0,10)
 oval(0,y+5,z-19,w*1.5,9,15,y<295?'neck':y<520?'back':'low',0,8)
}
mesh([[306,0,77,21,10],[339,0,93,17,9],[384,0,100,12,8],[456,0,98,13,8],[487,0,96,3,6]],'chest')
mesh([[724,0,-52,25,13],[767,0,-67,52,24],[810,0,-77,49,17],[880,0,-59,15,13],[896,0,-49,5,5]],'low')
for(let d of [-1,1]){
 // A tube follows each rib from its vertebral end, curving down and forward.
 function rib(k){
  const n=6,N=20,w=87+79*sin((k+1)*.206),y=288+k*20
  const end=k<7?1:k<10?.94-.065*(k-7):.65-.12*(k-10)
  const at=t=>{
   const a=t*PI
   return [d*(10+w*sin(a)),y+sin(a*.71)*(37+5*k)+16*t-(k>=7&&k<10?30:14)*t**6,
     -62-26*sin(a*.98)+(143+18*sin(.265*k))*(1-cos(a))/2]
  }
  for(let i=0;i<=N;i++){
   const t=i*end/N,[x,Y,z]=at(t),[X,,Z]=at(t+.01)
   const angle=Math.atan2(Z-z,X-x)
   const key=(z<0?'back':'chest')+':0'
   for(let j=0;j<n;j++){
    const b=2*PI*j/n,r=cos(b)*(i===N&&k>=10?2:6.5)
    const a=V.length-n,c=a+(j===n-1?1-n:1)
    V.push([x-r*sin(angle),Y+sin(b)*6,z+r*cos(angle),0,0,0])
    if(i)T.push([a,c,a+n,ids.indexOf(key),1],[c,c+n,a+n,ids.indexOf(key),1])
   }
  }
 }
 for(let k=0;k<12;k++)rib(k)
 function stick(x,y,z,X,Y,Z,r,id,a=id,b=id){
  mesh([[y,x,z,r,r],[Y,X,Z,r,r]],id,d,10)
  oval(x,y,z,r*1.39,r*1.37,r*1.4,a,d,8);oval(X,Y,Z,r*1.38,r*1.4,r*1.39,b,d,8)
 }
 // Jaw, clavicle, scapula
 mesh([[132,58,16,6,10],[156,56,24,9,16],[178,50,34,11,22],[193,35,56,15,20],[202,22,62,13,14]],'head',d,12)
 for(let i=0;i<5;i++)oval(3+i*6,173,83-i*i*.51,3.1,5,4,'head',d,6)
 mesh([[303,168,32,20,9],[309,152,43,46,13],[318,94,68,59,13],[326,45,80,36,11],[332,21,81,11,6]],'shoulder',d)
 mesh([[302,165,-37,10,7],[319,134,-60,56,14],[342,122,-82,69,15],[375,110,-94,57,13],[412,99,-99,34,9],[461,86,-91,6,4]],'back',d)
 // Ilium, pubic ramus and ischium
 mesh([[697,125,-18,10,14],[709,118,-25,39,34],[737,105,-32,64,48],[774,98,-43,65,47],[803,90,-41,55,42],[840,85,-19,32,34],[865,82,-6,26,25],[900,76,-29,18,19],[922,64,-32,14,11]],'hip',d)
 mesh([[841,81,1,14,17],[855,62,22,25,16],[866,38,43,30,18],[878,17,59,17,17],[893,15,59,13,14],[916,42,3,13,16],[924,61,-26,12,12]],'hip',d)
 // Long bones have narrower shafts and widened articular ends.
 oval(207,349,0,28,30,29,'shoulder',d)
 mesh([[329,217,0,11,13],[359,223,0,23,25],[405,232,0,15,15],[476,257,1,17,15],[557,278,-1,13,13],[600,286,-6,23,20],[620,290,-8,32,20],[632,292,-9,18,16]],y=>y<580?'arm':'elbow',d,16)
 for(let i of [-1,1])stick(298+i*15,628,-7,374+i*14,850,31,i>0?9:10,'forearm','elbow','wrist')
 for(let j=0;j<5;j++)oval(360+j*9,859+(j%2)*12,37-j*3,9,12,13,'wrist',d,8)
 for(let j=0;j<4;j++){
  let x=377+j*17,z=56-j*11,L=[68,77,71,53][j]
  stick(365+j*12,875,43-j*6,x,947,z,5,'hand')
  for(let i=0;i<3;i++)stick(x+6*i,950+L*i/3,z-i*2,x+6*i+5,948+L*(i+1)/3,z-2-i*2,4-i*.5,'hand')
 }
 stick(363,886,41,352,914,58,6,'hand');stick(352,917,58,350,944,66,5,'hand')
 stick(88,855,1,133,897,3,19,'hip')
 mesh([[867,147,0,9,10],[886,142,-1,23,25],[932,128,2,24,26],[998,118,10,19,20],[1120,119,17,18,19],[1203,120,12,20,23],[1248,122,4,31,29],[1270,122,1,40,35],[1280,122,0,37,28]],y=>y<930?'hip':y<1241?'quad':'knee',d,16)
 for(let i of [-1,1])oval(123+i*18,1279,-2,22,22,34,'knee',d)
 oval(121,1290,49,24,31,13,'knee',d)
 mesh([[1305,122,2,37,32],[1324,122,8,39,33],[1347,124,13,29,27],[1432,136,10,20,18],[1573,147,5,14,15],[1684,154,5,16,17],[1728,156,2,23,23],[1740,156,1,21,17]],y=>y<1346?'knee':y<1676?'shin':'ankle',d,16)
 stick(163,1332,1,187,1744,3,8,'shin','knee','ankle')
 oval(164,1752,2,25,20,30,'ankle',d)
 oval(168,1788,-14,29,27,36,'foot',d)
 oval(170,1777,38,31,19,31,'foot',d)
 for(let j=0;j<5;j++){
  const x=149+j*17,z=141-j*6
  stick(150+j*9,1771,50,x,1802,z,6,'foot')
  oval(x,1806,z+11,7-j*.5,7-j*.5,15,'foot',d,8)
  oval(x+1,1807,z+32-j*1.6,7-j*.5,6-j*.5,11,'foot',d,8)
 }
}
// Muscle and fascia sweeps. Coordinates in mm, y measured from the crown.
// Each station describes the centre, width and thickness; roll follows the flank.
// Route codes are shared with lines.js. A band can belong to multiple routes.
const movingBands=[]
const materials=[{routes:''},{routes:''}]
const mix=(a,b,t)=>a+(b-a)*t
function spline(rows,i,t){
 const a=rows[i], b=rows[i+1], p=rows[i-1]||a, q=rows[i+2]||b
 return a.map((v,j)=>mix(v,b[j],t*t*(3-2*t))+.46*t*(1-t)*((b[j]-p[j])*(1-t)-(q[j]-v)*t))
}
for(const d of [-1,1]){
 function band(region,routes,rows,roll=0,tendon=false){
  const mat=materials.push({routes,tendon})-1
  const n=14, count=(rows.length-1)*4, off=V.length
  for(let k=0;k<=count;k++){
   const r=Math.min(rows.length-2,Math.floor(k/4)), t=k/4-r
   const [x,y,z,w,h,theta=roll]=spline(rows,r,t)
   const l=spline(rows,r,t-.01),u=spline(rows,r,t+.01)
   const a=Math.atan2(u[0]-l[0],u[1]-l[1]),s=sin(theta),c=cos(theta)
   const name=typeof region==='function'?region(y):region
   const key=name+':'+(['head','neck','abdomen','back','low','chest'].includes(name)?0:d)
   if(!ids.includes(key))ids.push(key)
   const id=ids.indexOf(key)
   for(let j=0;j<n;j++){
    const angle=j*PI*2/n, across=cos(angle)*w*d, deep=sin(angle)*h
    const dx=across*c-deep*s, i=V.length
    V.push([(x+dx*cos(a))*d,y-dx*sin(a),z+across*s+deep*c,0,0,0,j/n,k/count])
    if(i-off>=n){
     const A=i-n,B=A+(j===n-1?1-n:1)
     T.push([A,B,i,id,mat],[B,B+n,i,id,mat])
     if(k%2===0&&j%2===0){
      const C=i-2*n,D=C+(j===n-2?2-n:2)
      movingBands.push([C,D,i,id,mat],[D,D+2*n,i,id,mat])
     }
    }
   }
  }
 }
 // Head and cervical attachments
 band('head','B',[[30,46,-75,9,4],[35,73,-96,21,6],[32,116,-99,25,6],[28,161,-80,13,5]],0,true)
 band('head','',[[68,60,14,8,5],[78,91,21,24,8],[68,127,35,9,5]],-1.32)
 band('head','',[[62,112,36,4,3],[63,147,51,14,8],[48,183,57,7,4]],-.8)
 band('neck','FL',[[69,148,-13,3,3],[53,201,10,11,9],[42,249,28,14,12],[22,293,59,8,6],[14,312,73,4,4]],-.58)
 band('neck','L',[[49,165,-52,4,3],[51,226,-51,15,14],[70,272,-56,17,14],[120,304,-49,4,4]],.9)
 // Anterior chest fan, rectus abdominis and obliques
 for(let j=0;j<4;j++){
  band('chest','A',[[8,326+34*j,88+10*j,13,11],[54,326+36*j,91+11*j,24,24],[118,337+34*j,77+9*j,27,29],[176,366+15*j,59+4*j,20,17],[226,405,52,6,6]])
 }
 band('chest','F',[[10,307,72,3,2],[9,401,126,7,6],[9,462,105,7,5],[9,509,112,5,3]],0,true)
 for(let j=0;j<4;j++){
  const y=[467,535,603,673][j],len=[68,68,70,156][j],z=[105,103,105,106][j]
  band(y=>y<510?'chest':'abdomen','F',[[36,y,z-4,26,7],[39,y+len*.19,z,33,15],[38,y+len*.67,z-(j===3?12:0),32,15],[33,y+len,z-(j===3?9:2),j===3?12:27,7]],-.15)
 }
 for(let j=0;j<4;j++){
  band(y=>y<510?'chest':'abdomen','L',[[186-j*7,408+j*35,28,5,4],[167-j*8,449+j*35,54,17,12],[138-j*10,488+j*34,76,18,10],[82,538+j*26,91,4,4]],-.73)
 }
 band('abdomen','L',[[156,500,40,9,6],[128,584,57,39,22],[106,662,65,44,20],[92,717,78,32,14],[42,824,98,4,5]],-.7)
 band(y=>y<515?'chest':'abdomen','L',[[187,380,0,18,9],[188,448,6,53,14],[159,539,0,53,15],[138,637,0,56,13],[159,752,3,42,14],[174,790,0,7,5]],-1.55)
 // Deltoid, arm compartments and forearm tendon groups
 band('shoulder','R',[[154,299,-4,6,5],[202,323,-7,53,73],[226,363,-6,63,84],[248,407,-5,45,65],[273,468,0,7,8]])
 for(const f of [-1,1]){
  band(y=>y>585?'elbow':'arm',f===1?'D':'T',[[210,367,44*f,7,9],[232,431,42*f,30,21],[257,505,39*f,41,30],[278,562,32*f-6,29,23],[292,616,22*f-11,9,9]])
  band(y=>y>585?'elbow':'arm',f===1?'A':'R',[[f===1?196:246,399,23*f,5,3],[f===1?202:283,463,23*f,15,15],[f===1?218:303,521,19*f,12,15],[f===1?251:317,592,9*f-8,12,10],[f===1?259:324,631,-9,7,6]],-1.1,true)
  for(let j=-1;j<=1;j++){
   band(y=>y<669?'elbow':y>813?'wrist':'forearm',f===1?'A':'R',[[298+17*j,602,19*f-10,4,4],[309+26*j,653,32*f-8-9*f*j*j,15,15],[325+27*j,704,36*f-7*f*j*j,17,16],[352+16*j,781,29*f+11-5*f*j*j,9,9],[377+11*j,872,26*f+33,4,4]],-.54*f*j)
   band('hand',f===1?'A':'R',[[371+12*j,842,24*f+31,3,4],[387+18*j,912,29*f+32,7,5],[400+16*j,961,21*f+35,2,2]],0,true)
  }
 }
 // Posterior thorax, trapezius, spinal extensors and lumbar fascia
 band(y=>y<295?'neck':'back','R',[[22,163,-70,8,5],[30,246,-76,29,15],[68,297,-80,65,23],[133,325,-84,50,21],[202,323,-65,6,5]])
 band('back','R',[[172,334,-79,6,4],[86,363,-115,41,20],[44,409,-123,35,16],[9,498,-112,7,5]])
 band('back','T',[[75,357,-108,5,6],[119,389,-110,44,23],[161,408,-85,30,17],[211,389,-60,5,5]])
 band(y=>y<292?'neck':y<520?'back':'low','B',[[29,151,-76,4,3],[21,232,-83,15,10],[25,304,-93,20,15],[26,403,-116,23,21],[30,515,-111,24,18],[32,625,-93,28,16],[36,715,-100,25,16],[24,795,-113,5,5]])
 band(y=>y<514?'back':'low',d<0?'AX':'A',[[219,409,-38,7,6],[166,458,-71,37,26],[121,508,-88,58,24],[88,578,-84,48,21],[63,640,-86,32,17],[30,698,-101,8,5]],.58)
 band('low','X',[[54,588,-93,8,4],[32,662,-103,30,12],[18,742,-112,21,8],[8,797,-119,6,5]],.14,true)
 band(y=>y<540?'back':'low',d<0?'AX':'A',[[159,454,-61,16,7],[133,523,-61,38,20],[111,605,-61,39,17],[90,685,-71,31,13],[62,737,-93,9,5]],.83)
 band('arm','',[[266,433,7,4,4],[292,501,3,25,21],[307,556,-7,20,17],[324,605,-9,5,4]],-1.52)
 band('forearm','',[[317,611,7,6,5],[351,676,13,21,15],[365,733,17,17,10],[389,828,32,4,4]],-1.12)
 // Pelvis, lateral fascia and thigh
 band('glute','L',[[102,730,-63,9,4],[147,793,-64,48,26],[173,857,-46,26,13],[184,886,-26,4,4]],.96)
 band('glute',d>0?'X':'',[[13,766,-99,10,6],[54,821,-109,58,35],[89,877,-102,82,43],[138,925,-72,55,34],[173,949,-53,8,7]],.31)
 band('hip','L',[[132,748,47,7,5],[163,819,54,25,21],[175,876,51,18,15],[186,963,28,5,5]],-1)
 band(y=>y<930?'hip':y<1250?'quad':'knee','L',[[159,817,40,8,4],[189,921,25,29,10],[197,1021,19,31,8],[183,1143,19,27,9],[172,1248,10,19,8],[169,1321,15,8,5]],-1.57,true)
 band(y=>y<917?'hip':'quad','F',[[113,824,74,7,5],[107,923,108,35,24],[113,1014,100,40,29],[121,1100,95,35,22],[124,1198,87,20,10],[123,1250,73,12,6]],-.08)
 band('quad',d>0?'FX':'F',[[164,888,50,8,4],[164,968,70,31,23],[169,1061,73,36,23],[163,1142,69,29,20],[148,1218,68,21,12],[136,1263,64,6,5]],-.63)
 band('quad','F',[[61,964,89,5,6],[66,1046,87,23,22],[73,1142,77,29,23],[80,1216,63,24,22],[107,1259,64,6,4]],.62)
 band(y=>y<935?'hip':'quad','',[[33,895,85,8,6],[58,933,99,28,19],[58,991,91,23,18],[70,1063,74,9,6]],.56)
 band('quad','',[[22,909,35,3,4],[40,975,52,34,28],[54,1068,42,32,26],[74,1167,37,9,6]],.84)
 band(y=>y<927?'hip':'quad','',[[147,778,59,5,5],[132,856,104,10,9],[91,956,124,13,9],[49,1057,94,12,8],[54,1142,55,9,6],[67,1247,21,4,4]],.34)
 band('knee','F',[[120,1186,90,9,4],[121,1250,76,25,8],[121,1290,74,30,11],[124,1330,65,19,8],[132,1372,52,9,6]],0,true)
 for(const j of [-1,1]){
  band(y=>y<1250?'ham':'knee','B',[[74,891,-105,7,4],[95+j*20,964,-92,33,24],[108+j*37,1046,-71,42,30],[115+j*36,1125,-56,34,24],[120+j*35,1215,-41,18,12],[125+j*41,1310,-27,6,5]],j*.47)
  band(y=>y<1350?'knee':'calf','B',[[123+j*24,1288,-36,6,5],[130+j*28,1374,-53,25,20],[141+j*27,1443,-78,37,27],[148+j*22,1500-13*j,-77,25,20],[155+j*6,1604,-53,7,6]],j*.45)
 }
 band(y=>y<1668?'calf':'ankle','B',[[149,1491,-83,4,5],[154,1562,-69,22,11],[160,1651,-40,13,11],[163,1720,-33,9,9],[171,1788,-49,10,7]],0,true)
 band(y=>y<1670?'shin':'ankle','F',[[149,1321,46,7,4],[152,1400,46,27,19],[153,1493,47,23,14],[153,1592,34,15,9],[151,1712,34,6,5],[153,1769,96,4,3]],-.38)
 band(y=>y<1670?'shin':'ankle','L',[[166,1328,-5,5,4],[190,1410,-10,27,15],[200,1496,-19,26,12],[193,1600,-8,15,8],[193,1714,-10,6,6],[203,1786,32,6,4]],-1.43)
 for(let i=-1;i<=1;i++){
  band('foot','F',[[163+i*6,1740,35,2,2],[169+i*13,1766,100,5,5],[180+i*17,1793,184,3,3]],0,true)
  band('foot','B',[[168,1812,-47,2,2],[179+i*15,1825,43,9,6],[183+i*19,1824,175,4,2]],0,true)
 }
}
for(let [a,b,c] of T){
 let v=V[a],w=V[b],u=V[c],x=w[0]-v[0],y=w[1]-v[1],z=w[2]-v[2],l=u[0]-v[0],m=u[1]-v[1],n=u[2]-v[2]
 for(let t of [v,w,u]){t[3]+=y*n-z*m;t[4]+=z*l-x*n;t[5]+=x*m-y*l}
}
for(let v of V){let L=hypot(v[3],v[4],v[5])||1;for(let j=3;j<6;j++)v[j]/=-L}
const routes='BFLARDTX'
const areas=[...new Set(ids.map(k=>k.split(':')[0]))]
const regionId=ids.map(key=>{
 const [name,d]=key.split(':')
 return (areas.indexOf(name)+1)*(+d||1)
})
const boneStart=T.findIndex(t=>t[4]===1), muscleStart=T.findIndex(t=>t[4]>1)
const vert=`
attribute vec3 position, normal;
attribute vec2 inset;
attribute vec4 surface;
attribute vec3 meta;
uniform vec4 camera, scale;
uniform vec3 selection;
uniform vec3 accent;
varying vec3 pigment;
varying vec3 N;
varying vec2 fibre;
varying float fade;
void main(){
 vec2 point=position.xz-(scale.z==2.?inset:vec2(0.));
 float x=dot(point,camera.xy), z=dot(point,vec2(-camera.y,camera.x));
 float layer=meta.y;
 bool skeleton=scale.z==1.;
 bool muscle=layer>1.;
 bool onRoute=selection.z>0. && mod(floor(meta.z/selection.z),2.)>0.;
 bool picked=abs(meta.x)==selection.x && meta.x*selection.y>=0.;
 gl_Position=vec4((x-camera.z)*scale.x,(camera.w-position.y)*scale.y,-z*.0007-(layer==1.?.55:0.),1.);
 N=vec3(dot(normal.xz,camera.xy), normal.y,dot(normal.xz,vec2(-camera.y,camera.x)));
 fade=skeleton&&layer==0.?(picked?.42:.13):1.;
 pigment=layer==1.?vec3(.94,.89,.78):scale.z==2.?vec3(.66,.61,.57):vec3(.64,.74,.83);
 fibre=vec2(0.);
 if(muscle){
  float end=abs(surface.y-.5)*2.;
  float pale=max(surface.z,smoothstep(.61,1.,end)*.85);
  vec3 red=mix(vec3(.75,.246,.205),vec3(.92,.43,.28),surface.w);
  pigment=mix(red,vec3(.96,.855,.72),pale);
  fibre=vec2(surface.x,(1.-pale)*scale.w);
 }
 if(selection.z>0.)pigment=onRoute?accent:vec3(.36,.44,.53)*(muscle?1.:.78);
 if(selection.x==${areas.indexOf('hip')+1}. && layer!=1.){
  float dx=(selection.y==0.?abs(position.x):position.x*selection.y)-111.;
  vec3 delta=vec3(dx,position.y-852.,(position.z-63.)*.69);
  pigment=mix(pigment,vec3(.18,.93,.76),1.-smoothstep(56.,136.,length(delta)));
 }else if(picked)pigment=vec3(.18,.93,.76);
}`
const frag=`
precision mediump float;
varying vec3 pigment, N;
varying vec2 fibre;
varying float fade;
void main(){
 vec3 n=normalize(N);
 float lit=max(0.,dot(n,vec3(-.46,-.52,.72)));
 float rim=pow(1.-min(1.,abs(n.z)),3.);
 float glint=pow(max(0.,dot(n,vec3(-.25,-.27,.93))),18.);
 float grain=fibre.y*(.055*sin(fibre.x*144.51)+.027*cos(fibre.x*251.33));
 vec3 rgb=pigment*(.28+.66*lit+.12*n.z+grain)+vec3(.095,.09,.082)*glint+vec3(.23,.32,.38)*rim;
 gl_FragColor=vec4(rgb*fade,fade);
}`
function gpu(gl){
 const program=gl.createProgram()
 for(const [type,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 // Duplicate only seams with a different region id or a wrapped fibre coordinate.
 const data=[], indices=[], shared=new Map()
 for(const tri of T){
  const [a,b,c,id,m]=tri, mat=materials[m]
  const seam=m>1&&Math.max(V[a][6],V[b][6],V[c][6])-Math.min(V[a][6],V[b][6],V[c][6])>.5
  for(let j=0;j<3;j++){
   const i=tri[j],v=V[i],wrap=seam&&v[6]===0?1:0,key=i*128+id*2+wrap
   if(!shared.has(key)){
    shared.set(key,data.length/15)
    const mask=[...mat.routes].reduce((s,r)=>s+2**routes.indexOf(r),0)
    data.push(v[0],v[1],v[2],v[3],v[4],v[5],(v[6]||0)+wrap,v[7]||0,mat.tendon?1:0,m%4/3,regionId[id],m,mask,v[8]||0,v[9]||0)
   }
   indices.push(shared.get(key))
  }
 }
 if(shared.size>=65536)throw Error('Atlas mesh exceeds 16-bit vertex budget')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW)
 for(const [name,size,offset] of [['position',3,0],['normal',3,3],['surface',4,6],['meta',3,10],['inset',2,13]]){
  const loc=gl.getAttribLocation(program,name)
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,60,offset*4)
 }
 const [camera,scale,selection,accent]=['camera','scale','selection','accent'].map(name=>gl.getUniformLocation(program,name))
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)
 return ({ct,st,x,y,sc,w,h,layer,selected,side,route,color})=>{
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform4f(camera,ct,st,x,y)
  gl.uniform4f(scale,2*sc/w,2*sc/h,layer,Math.min(1,sc*.9))
  gl.uniform3f(selection,areas.indexOf(selected)+1,side,route?2**routes.indexOf(route):0)
  gl.uniform3f(accent,...color.map(c=>c/255))
  gl.drawElements(gl.TRIANGLES,3*(layer===1?muscleStart:boneStart),gl.UNSIGNED_SHORT,0)
  if(layer===2)gl.drawElements(gl.TRIANGLES,3*(T.length-muscleStart),gl.UNSIGNED_SHORT,muscleStart*6)
 }
}
let gl,paint,state,picked=false
try{if(!software)gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true})}catch{}
if(gl?.createShader){
 paint=gpu(gl)
 canvas.addEventListener('webglcontextlost',e=>e.preventDefault())
 canvas.addEventListener('webglcontextrestored',()=>{paint=gpu(gl);if(state)paint(state)})
}
const ctx=paint?null:canvas.getContext('2d')
const P=new Float32Array(V.length*3),shade=new Float32Array(V.length)
// Pack CPU fallback geometry once. During motion skip alternate muscle rings
// and facets; restore the detailed surface and fibres as soon as motion stops.
const packed=new Float32Array(V.length*10)
for(let i=0;i<V.length;i++)packed.set(V[i],i*10)
const packFaces=tris=>{
 const out=new Uint16Array(tris.length*5)
 for(let i=0;i<tris.length;i++)out.set(tris[i],i*5)
 return out
}
const full=paint?null:packFaces(T)
const fast=paint?null:packFaces(T.slice(0,boneStart).concat(movingBands))
const visible=paint?null:new Uint8Array(V.length)
if(!paint)for(let i=0;i<fast.length;i+=5)visible[fast[i]]=visible[fast[i+1]]=visible[fast[i+2]]=1
const hipWeight=paint?null:new Float32Array(V.length)
const points=V.length, boneVertex=T[boneStart][0], muscleVertex=T[muscleStart][0]
if(!paint){T.length=0;V.length=0}
movingBands.length=0
let W,H,buf,depth,regs
function project({ct,st,sc,x,y,w,h,layer,moving,selected,side}){
 const reduced=!paint&&moving&&layer===2
 const blendHip=!paint&&selected==='hip'
 const end=layer===2?points:layer===1?muscleVertex:boneVertex
 for(let i=0;i<end;i++){
  if(layer===2&&i===boneVertex)i=muscleVertex
  if(reduced&&!visible[i])continue
  const k=i*10,j=i*3
  const X=packed[k]-(layer===2?packed[k+8]:0),Z=packed[k+2]-(layer===2?packed[k+9]:0)
  P[j]=w/2+(X*ct+Z*st-x)*sc;P[j+1]=h/2+(packed[k+1]-y)*sc;P[j+2]=Z*ct-X*st
  if(paint)continue
  if(blendHip){
   const dx=(side?packed[k]*side:Math.abs(packed[k]))-111,dy=packed[k+1]-852,dz=(packed[k+2]-63)*.69
   const t=Math.max(0,Math.min(1,(136-Math.sqrt(dx*dx+dy*dy+dz*dz))/80))
   hipWeight[i]=t*t*(3-2*t)
  }
  const s=packed[k+3]*ct+packed[k+5]*st,f=packed[k+5]*ct-packed[k+3]*st,rim=1-Math.abs(f)
  shade[i]=.28+.66*Math.max(0,-.46*s-.52*packed[k+4]+.72*f)+.12*f+.34*rim*rim*rim
 }
}
function raster({w,h,layer,route,color,selected,side,moving}){
 const tris=moving&&layer===2?fast:full, blendHip=selected==='hip'
 if(W!==w||H!==h){W=w;H=h;buf=ctx.createImageData(W,H);depth=new Float32Array(W*H);regs=new Int16Array(W*H)}
 const data=buf.data
 depth.fill(-1e4);regs.fill(-1);data.fill(0)
 const colors=regionId.map(id=>Math.abs(id)===areas.indexOf(selected)+1&&id*side>=0)
 const palette=materials.map((mat,i)=>route?mat.routes.includes(route)?color:i?[93,112,136]:[72,87,104]:
  i===0?layer===2?[166,153,143]:[162,188,211]:i===1||mat.tendon?[239,223,194]:[191+i%4*14,64+i%4*15,51+i%4*7])
 const end=layer===2?tris.length:5*(layer===1?muscleStart:boneStart)
 for(let q=0;q<end;q+=5){
  if(tris===full&&layer===2&&q===boneStart*5)q=muscleStart*5
  const ia=tris[q],ib=tris[q+1],ic=tris[q+2],id=tris[q+3],kind=tris[q+4]
  let a=ia*3,b=ib*3,c=ic*3,x=P[a],y=P[a+1],u=P[b]-x,v=P[b+1]-y,r=P[c]-x,s=P[c+1]-y,det=u*s-r*v
  if(det>=-.00001)continue
  let x0=Math.max(0,Math.ceil(x+Math.min(0,u,r))),x1=Math.min(W-1,Math.floor(x+Math.max(0,u,r))),y0=Math.max(0,Math.ceil(y+Math.min(0,v,s))),y1=Math.min(H-1,Math.floor(y+Math.max(0,v,s)))
  const sel=colors[id],rgb=sel&&(!blendHip||kind===1)?[46,237,194]:palette[kind],alpha=layer===1&&!kind?sel?108:38:255
  let base=P[a+2]+(kind===1?900:0),db=P[b+2]-P[a+2],dc=P[c+2]-P[a+2],light=shade[ia],ls=shade[ib]-light,lt=shade[ic]-light
  for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
   let B=((X-x)*s-(Y-y)*r)/det,C=(u*(Y-y)-v*(X-x))/det
   if(B<-.00001||C<-.00001||B+C>1.00001)continue
   let Z=base+db*B+dc*C,k=Y*W+X;if(depth[k]>=Z)continue
   depth[k]=Z;regs[k]=id
   let m=k*4,L=Math.min(1.16,light+ls*B+lt*C)
   if(blendHip&&kind!==1){
    const t=hipWeight[ia]*(1-B-C)+hipWeight[ib]*B+hipWeight[ic]*C
    data[m]=mix(rgb[0],46,t)*L;data[m+1]=mix(rgb[1],237,t)*L;data[m+2]=mix(rgb[2],194,t)*L
   }else if(!moving&&kind>1&&!route&&!sel&&!materials[kind].tendon){
    const p=ia*10,h=ib*10,g=ic*10
    const f=packed[p+7]+(packed[h+7]-packed[p+7])*B+(packed[g+7]-packed[p+7])*C
    const uv=packed[p+6]+(packed[h+6]-packed[p+6])*B+(packed[g+6]-packed[p+6])*C
    const t=Math.max(0,Math.abs(f-.5)*5-1.5)*.85
    L+=.04*sin(uv*144.51)
    data[m]=mix(rgb[0],243,t)*L;data[m+1]=mix(rgb[1],218,t)*L;data[m+2]=mix(rgb[2],183,t)*L
   }else{data[m]=rgb[0]*L;data[m+1]=rgb[1]*L;data[m+2]=rgb[2]*L}
   data[m+3]=alpha
  }
 }
 ctx.putImageData(buf,0,0)
}
function draw(yaw,selected,side=0,bones=false,options={}){
 const {zoom=1,x=0,y=922,muscles=false,route='',color=[247,166,76]}=options
 const w=canvas.width,h=canvas.height,sc=h/1900*zoom
 state={ct:cos(yaw),st:sin(yaw),sc,x,y,w,h,layer:bones?1:muscles?2:0,selected,side,route,color,moving:!!options.moving}
 picked=false
 if(paint)paint(state)
 else{project(state);raster(state)}
}
// On GPU, test just the pointer against projected triangles. No readPixels stall.
function hit(x,y){
 if(!state||x<0||y<0||x>=state.w||y>=state.h)return ''
 if(!paint)return ids[regs[Math.floor(y)*W+Math.floor(x)]]||''
 if(!picked){project(state);picked=true}
 let id=-1,near=-1e4
 for(let q=0;q<(state.layer===2?T.length:state.layer===1?muscleStart:boneStart);q++){
  if(state.layer===2&&q===boneStart)q=muscleStart
  const tri=T[q],a=tri[0]*3,b=tri[1]*3,c=tri[2]*3
  if(y<Math.min(P[a+1],P[b+1],P[c+1])||y>Math.max(P[a+1],P[b+1],P[c+1]))continue
  const u=P[b]-P[a],v=P[b+1]-P[a+1],r=P[c]-P[a],s=P[c+1]-P[a+1],det=u*s-r*v
  if(det>=-.00001)continue
  const B=((x-P[a])*s-(y-P[a+1])*r)/det,C=(u*(y-P[a+1])-v*(x-P[a]))/det
  if(B<0||C<0||B+C>1)continue
  const z=P[a+2]+(P[b+2]-P[a+2])*B+(P[c+2]-P[a+2])*C+(tri[4]===1?900:0)
  if(z>near){near=z;id=tri[3]}
 }
 return ids[id]||''
}
return {draw,hit,accelerated:!!paint}
}
if(typeof module!=='undefined')module.exports=atlas
