// Schematic surface landmarks. Run node tools/landmarks.js from the repo root.
const {createCanvas,Path2D}=require("@napi-rs/canvas"),canvas=createCanvas(960,720),fs=require("node:fs")
const films={
 shoulder:['肩痛，先分清三个位置','肩部前面',[
 [278,140,'肩外侧 · 肩峰下疼痛','抬手够高处，肩外侧连着上臂痛。','也叫肩峰撞击，单凭疼痛不能断定骨头互相挤压。'],
 [222,153,'肩前方 · 肱二头肌长头腱','弯举、提东西时，痛点偏前，有时顺着上臂走。','肩袖问题也能引起肩前痛，两者还可能同时出现。'],
 [209,80,'肩顶 · 肩锁关节','卧推时，痛点集中在锁骨外端附近。','突然撕裂、瘀青或明显无力，停练并尽快就医。']]],
 hip:['深蹲髋痛，痛在哪一侧？','髋部前面',[
 [183,191,'髋前深处 · 关节相关','低凳、深蹲时，大腿根深处像被顶住。','撞击综合征和盂唇问题可有相似感觉，别压到底试痛。'],
 [152,201,'大腿根前面 · 髂腰肌区域','上楼、上车抬腿时，前侧也可能痛。','主动抬腿痛并不能排除关节问题。反复发作应面诊。'],
 [264,214,'髋外侧 · 臀肌腱区域','侧躺压到这一边，或单腿承重时更明显。','若突然剧痛、髋部红热肿胀或不能负重，请及时就医。']]],
 knee:['膝盖痛，在髌骨哪里？','膝关节前面',[
 [167,164,'髌骨周围 · 髌股疼痛','下楼、蹲起或久坐后起身，膝前一圈酸痛。','比起某一个压痛点，更常见的是边界模糊的疼。'],
 [176,227,'髌骨下方 · 髌腱区域','跳跃落地、加速或深蹲后，髌骨下缘局部痛。','撞击后持续骨头痛，先排除外伤，别反复按揉。'],
 [259,203,'膝关节间隙 · 半月板区域','转身时扭了膝盖，一侧痛，之后可能肿起来。','膝盖锁住伸不直、突然大肿或不能负重，立即就医。']]],
 elbow:['肘痛，分清内外和肘窝','右肘前面 · 掌心朝前',[
 [92,173,'肘外侧 · 网球肘','靠拇指这一边，握哑铃、提包或伸腕时痛。','手腕活动会牵动附着在肘外侧的肌腱。'],
 [252,172,'肘内侧 · 高尔夫球肘','靠小指这一边，屈腕、抓握时更明显。','若无名指和小指发麻，还需要评估尺神经。'],
 [163,189,'肘窝 · 远端肱二头肌腱','接住重物时突然一响，肘窝痛、瘀青。','转动掌心明显没力，尽快就医，不要再试弯举。']]],
 ankle:['跟腱、足跟和脚踝','脚踝内侧',[
 [80,169,'脚跟后方 · 跟腱','跑跳后跟腱痛，早晨刚起床时发僵。','突然像被人踢到，蹬地无力，立即停练就医。'],
 [114,268,'脚跟底面 · 足底筋膜','起床后第一脚落地，脚跟底下刺痛。','跑量增加后持续定点骨痛，还要排除骨应力损伤。'],
 [148,182,'内踝后下方 · 胫后肌腱','沿内踝往足弓方向痛，走得越久越明显。','外伤后无法负重或出现畸形，应立即就医。']]],
 wrist:['握杠手腕痛，先看哪一侧','右手掌面',[
 [67,226,'拇指侧 · 桡骨茎突区域','握紧、抬拇指时，靠近手腕的拇指根部痛。','常见于桡骨茎突狭窄性腱鞘炎，不要强压拇指测试。'],
 [248,233,'小指侧 · 三角纤维软骨区域','拧东西或手掌撑地时，小指侧深处疼。','腕尺侧的肌腱也可能疼，仅凭位置分不开。'],
 [158,212,'掌侧中间 · 腕管','拇指、食指、中指发麻，晚上更明显。','发麻或握力下降要就医评估，避免负重测试。']]]
}
const paths={
 shoulder:['M16 4L34 72Q50 87 133 85Q249 40 287 121Q310 162 302 224L325 342H181L158 253Q153 216 158 195Q129 232 19 220L16 4Z',
 'M25 100Q93 119 168 88Q213 67 244 94L239 109Q203 92 171 107Q87 141 25 114Z M183 156C185 93 273 88 276 155Q277 179 253 201L280 340H229L210 201Q182 189 183 156Z',
 'M171 119Q217 73 258 112Q296 142 279 207Q277 168 254 143Q232 121 189 138Z M221 121Q203 152 220 211Q183 264 215 333L232 334Q261 267 231 213Q212 146 230 124Z'],
 hip:['M4 16Q170 58 250 17Q309 142 294 234L281 350H94L55 262L4 253Z',
 'M25 47Q107 78 215 37Q269 34 249 104L193 158Q127 161 140 219L96 241L36 228L67 176Q18 136 25 47Z M149 183C149 146 202 145 209 180L242 196Q270 179 267 218L243 260L249 353H196L194 240L164 211Q146 205 149 183Z',
 'M94 9Q85 72 105 113Q100 160 185 228L199 225Q142 153 143 84L144 15Z M232 91Q282 124 270 219L253 225Q250 152 206 126Z'],
 knee:['M57 0L285 0Q258 83 272 141Q293 178 264 236L254 346L78 346L68 234Q47 188 68 143Z',
 'M123 0L219 0L223 104Q299 199 217 199L178 180Q125 219 89 184Q64 157 121 103Z M88 214Q166 220 258 214L236 250L209 264L206 350L132 350L123 268L95 244Z',
 'M135 82L207 82L208 167L192 264L159 264L135 175Z M83 195Q113 201 136 197L132 215L84 212Z M215 197L264 195L262 210L216 214Z'],
 elbow:['M92 0L247 0Q225 85 269 171L245 247L221 350H98L60 239L75 169Q112 74 92 0Z',
 'M126 0L211 0L208 95L253 157Q274 192 211 189L135 187Q75 192 88 164L131 100Z M87 204L147 198L136 226L157 350H114Z M172 200L239 201L207 351H173Z',
 'M96 162L77 229L120 320L128 235Z M249 162Q184 215 198 318L231 243Z M121 0Q108 112 157 143L146 228L159 234L173 150Q232 96 208 0Z'],
 ankle:['M72 10H188L192 175Q229 217 298 234C345 240 344 280 302 281Q207 258 161 278Q36 305 68 231L85 188Z',
 'M113 8L169 8L166 171L137 200L107 175Z M109 200Q153 183 183 206L208 235L162 244L144 265L82 260L84 233Z M213 231L299 246L300 260L218 252Z',
 'M64 36Q72 127 75 170L68 229L88 229L90 167L97 40Z M85 260Q167 247 308 267L304 275L86 271Z M108 94Q115 196 147 212L215 250L224 240Q138 204 121 92Z'],
 wrist:['M81 342L86 240Q35 184 8 134Q5 99 33 117L76 154L62 55Q65 28 85 47L113 108L111 22Q124 1 138 20L156 101L165 28Q181 13 190 35L194 109L223 66Q248 46 252 76L248 184L231 237L234 342Z',
 'M90 345L86 233L162 234L139 346Z M184 346L174 233L226 239L219 346Z M84 197L135 179L166 205L205 181L236 204L219 220L100 218Z',
 'M45 154L92 275L106 273L74 157Z M174 220L230 207L241 231L177 231Z M137 156L147 304L170 305L174 151Z']
}
function paint(id,t){
 const c=canvas.getContext('2d'),[name,view,frames]=films[id],i=Math.floor(t/7),u=t%7
 const [x,y,loc,what,why]=frames[i],mint='#88f6d1',fog='#b7c9e9',white='#f6f9ff',amber='#ffbf87'
 function txt(s,x,y,size,col=white,w=500){c.fillStyle=col;c.font=w+' '+size+'px "Noto Sans CJK SC",sans-serif';c.fillText(s,x,y,880)}
 function line(d,col,width=1){c.strokeStyle=col;c.lineWidth=width;c.stroke(new Path2D(d))}
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 let g=c.createRadialGradient(280,314,40,280,314,650);g.addColorStop(0,'#223f5d');g.addColorStop(1,'#0b1429');c.fillStyle=g;c.fillRect(0,0,960,720)
 txt('MOTION  /  ATLAS      +      疼痛地图',42,49,19,mint,700);txt('0'+(i+1)+'    /    03',800,49,22)
 txt(name,40,110,43,white,700)
 c.save();c.translate(50,135)
 for(let j=0;j<21;j++)for(let a=0;a<18;a++)dot(j*19,a*19,1,'#b2e6ff32')
 let shape=(p,f,s)=>{c.fillStyle=f;c.fill(new Path2D(p));line(p,s,2)}
 let [outline,bone,tissue]=paths[id];shape(outline,'#47648c6e','#9ebee0');shape(bone,'#a9c6dfb5','#cae0f7');shape(tissue,'#5dddcf88','#85e9d1')
 if(id==='knee'){c.fillStyle='#d4e5f2';c.beginPath();c.ellipse(173,165,44,49,0,0,7);c.fill()}
 dot(x,y,36+4*Math.sin(4*u),'#fe985139');dot(x,y,22,'#ffab6460');dot(x,y,10,'#ffb275');dot(x,y,4,'#ffeed2')
 let ty=62+i*91,p=Math.min(1,u*2+.1);c.setLineDash([650*p,1000]);line('M'+x+' '+y+'L336 '+ty+'H407',amber,2.4);c.setLineDash([]);c.restore()
 for(let j=0;j<3;j++){let y0=198+j*91;txt('0'+(j+1),474,y0+7,20,j===i?amber:fog);txt(frames[j][2],522,y0+8,25,j===i?amber:fog,j===i?700:400)}
 txt(view+'  ·  位置示意',455,465,19,fog)
 line('M40 497H920','#435770')
 txt(what,40,551,31,white,700);txt(why,40,600,26,fog);txt('回忆痛点即可，不用做动作试痛。位置不能确诊。',40,665,21,mint)
 for(let j=0;j<3;j++){c.fillStyle='#304366';c.fillRect(40+j*296,696,287,5);c.fillStyle=mint;c.fillRect(40+j*296,696,287*Math.min(1,Math.max(0,t/7-j)),5)}
 return canvas.data()
}
async function build(){
 for(let id in films){
  const dest='public/media/guide-'+id
  let proc=require('node:child_process').spawn('ffmpeg',('-loglevel error -y -f rawvideo -pix_fmt rgba -s 960x720 -r 10 -i - -threads 3 -vcodec libx264 -pix_fmt yuv420p -preset veryfast -crf 21 -movflags +faststart '+dest+'.mp4').split(' '),{stdio:['pipe','ignore','inherit']})
  for(let j=0;j<210;j++){
   const data=paint(id,j/10)
   if(j===15)fs.writeFileSync(dest+'.jpg',canvas.toBuffer('image/jpeg',85))
   if(!proc.stdin.write(data))await require('node:events').once(proc.stdin,'drain')
  }
  proc.stdin.end()
  let [code]=await require('node:events').once(proc,'close')
  if(code)throw new Error(id+' encode failed')
 }
}
build()
