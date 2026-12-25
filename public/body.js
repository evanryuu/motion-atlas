// Procedural 3D surface atlas. Each triangle belongs to a selectable region.
function atlas(canvas){
let ctx=canvas.getContext('2d'),{cos,sin,PI,hypot}=Math,V=[],T=[],ids=[],bone=0
function mesh(rows,id,d=0,n=22){
 let off=V.length
 function ring([y,X,Z,w,h]){
  for(let j=0;j<n;j++){
   let a=j*2*PI/n,u=cos(a),v=sin(a),x=X*(d||1)+u*w,z=Z+v*h
   let g=(p,q,r,s)=>Math.exp(-(((Math.abs(x)-p)/r)**2+((y-q)/s)**2))
   if(!bone&&id==='head'&&v>0)z+=18*g(0,139,13,18)+9*g(0,117,13,31)-8*g(35,111,25,11)+5*g(31,96,33,9)+3*g(0,165,30,7)
   if(id===trunk)z+=v>0?v*(18*g(90,398,83,56)-9*g(0,404,14,96)-6*g(85,458,94,10)+7*g(38,550,37,132)+4*g(42,590,45,98)*cos((y-516)*.09)):v*v*(13*g(0,537,16,219)-11*g(95,411,65,97)+13*g(0,864,15,73))
   let i=V.length;V.push([x,y,z,0,0,0])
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
  let steps=bone?1:3
  for(let k=0;k<steps;k++){let t=k/steps;ring(a.map((e,j)=>e+(b[j]-e)*t*t*(3-2*t)+.42*t*(1-t)*((b[j]-p[j])*(1-t)-(q[j]-e)*t)))}
 }
 ring(rows[l-1])
}
function oval(x,y,z,w,h,r,id,d=0,n=14){mesh(Array.from({length:11},(_,i)=>[y-h*cos(i*PI/10),x,z,w*sin(i*PI/10)+.01,r*sin(i*PI/10)+.01]),id,d,n)}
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
oval(0,91,-12,77,83,86,'head');oval(0,153,28,54,55,48,'head')
for(let i=0;i<24;i++){let y=161+i*25.5;oval(0,y,-41+24*cos(i*.31),i<7?19:27,11,21,y<295?'neck':y<520?'back':'low',0,10)}
oval(0,404,91,16,98,10,'chest')
oval(0,787,-38,34,74,20,"low");for(let k=0;k<12;k++){
 let w=113+60*sin(.22*k),y=304+k*23
 mesh([[y,0,0,w-9,87],[y+7,0,0,w,94],[y+14,0,0,w-9,87]],(y,v)=>v>0?'chest':'back',0,36)
}
for(let d of [-1,1]){
 function stick(x,y,z,X,Y,Z,r,id,a=id,b=id){
  mesh([[y,x,z,r,r],[Y,X,Z,r,r]],id,d,12)
  oval(x,y,z,r*1.48,r*1.47,r*1.52,a,d,10);oval(X,Y,Z,r*1.49,r*1.46,r*1.49,b,d,10)
 }
 oval(105,323,52,97,11,16,'shoulder',d);oval(112,390,-86,55,73,12,'back',d)
 oval(94,788,-23,78,100,42,'hip',d)
 stick(98,793,1,23,880,45,23,'hip')
 stick(213,349,0,292,624,-7,17,'arm','shoulder','elbow')
 for(let i of [-1,1])stick(301+i*12,627,-4,373+i*12,853,33,9,'forearm','elbow','wrist')
 oval(377,864,36,23,20,21,'wrist',d)
 for(let k=0;k<4;k++)stick(365+k*11,866,43-k*7,397+k*16,1014-Math.abs(k-1)*12,46-k*10,5,'hand')
 stick(363,890,41,349,948,66,6,'hand')
 stick(87,864,7,132,905,4,20,'hip')
 stick(132,906,4,121,1285,6,23,'quad','hip','knee')
 oval(121,1290,49,24,32,14,'knee',d)
 stick(123,1320,6,152,1734,5,18,'shin','knee','ankle')
 stick(157,1332,2,182,1736,4,9,'shin','knee','ankle')
 oval(164,1771,1,26,30,46,'ankle',d)
 for(let j=0;j<5;j++)stick(150+j*8,1760,32,146+j*17,1806,182-j*9,6,'foot')
}
for(let [a,b,c] of T){
 let v=V[a],w=V[b],u=V[c],x=w[0]-v[0],y=w[1]-v[1],z=w[2]-v[2],l=u[0]-v[0],m=u[1]-v[1],n=u[2]-v[2]
 for(let t of [v,w,u]){t[3]+=y*n-z*m;t[4]+=z*l-x*n;t[5]+=x*m-y*l}
}
for(let v of V){let L=hypot(v[3],v[4],v[5])||1;for(let j=3;j<6;j++)v[j]/=-L}
let P=new Float32Array(V.length*3),shade=new Float32Array(V.length),W,H,buf,depth,regs
function draw(yaw,selected,side=0,bones=false){
 if(W!==canvas.width||H!==canvas.height){W=canvas.width;H=canvas.height;buf=ctx.createImageData(W,H);depth=new Float32Array(W*H);regs=new Int16Array(W*H)}
 let sc=H/1900,ct=cos(yaw),st=sin(yaw),data=buf.data
 depth.fill(-1e4);regs.fill(-1);data.fill(0)
 for(let i=0;i<V.length;i++){
  let v=V[i],s=v[3]*ct+v[5]*st,f=v[5]*ct-v[3]*st,j=i*3
  P[j]=W/2+(v[0]*ct+v[2]*st)*sc;P[j+1]=H/2+(v[1]-922)*sc;P[j+2]=v[2]*ct-v[0]*st
  shade[i]=.14+.75*Math.max(0,-.49*s-.58*v[4]+.61*f)+.17*Math.max(0,f)+.48*(1-Math.abs(f))**3
 }
 const colors=ids.map(s=>{let [nm,d]=s.split(':');return nm===selected&&(!side||!+d||side==d)})
 for(let q=0;q<T.length;q++){
  let [ia,ib,ic,id,kind]=T[q];if(kind&&!bones)break
  let a=ia*3,b=ib*3,c=ic*3,x=P[a],y=P[a+1],u=P[b]-x,v=P[b+1]-y,r=P[c]-x,s=P[c+1]-y,det=u*s-r*v
  if(det>=-.00001)continue
  let x0=Math.max(0,Math.ceil(x+Math.min(0,u,r))),x1=Math.min(W-1,Math.floor(x+Math.max(0,u,r))),y0=Math.max(0,Math.ceil(y+Math.min(0,v,s))),y1=Math.min(H-1,Math.floor(y+Math.max(0,v,s)))
  let sel=colors[id],base=P[a+2],db=P[b+2]-base,dc=P[c+2]-base,light=shade[ia],ls=shade[ib]-light,lt=shade[ic]-light
  for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
   let B=((X-x)*s-(Y-y)*r)/det,C=(u*(Y-y)-v*(X-x))/det
   if(B<-.00001||C<-.00001||B+C>1.00001)continue
   let Z=base+db*B+dc*C+kind*1000,k=Y*W+X;if(depth[k]>=Z)continue
   depth[k]=Z;if(!kind||regs[k]<0)regs[k]=id
   let m=k*4,L=Math.min(1.15,light+ls*B+lt*C)
   if(kind){data[m]=78+L*166;data[m+1]=121+L*132;data[m+2]=169+L*88;data[m+3]=245}
   else if(sel){data[m]=35+125*L;data[m+1]=115+148*L;data[m+2]=82+124*L;data[m+3]=bones?174:255}
   else{data[m]=20+L*174;data[m+1]=34+L*187;data[m+2]=75+L*170;data[m+3]=bones?65:255}
  }
 }
 ctx.putImageData(buf,0,0)
}
function hit(x,y){return ids[regs[Math.round(y)*W+Math.round(x)]]||''}
return {draw,hit}
}
if(typeof module!=='undefined')module.exports=atlas
