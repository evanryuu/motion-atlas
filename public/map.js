// The renderer, controls and landmarks all use the same orthographic camera.
const $ = s => document.getElementById(s);
let canvas = $('person');
function createModel() {
  try { return atlas(canvas); }
  catch (error) {
    // A rejected shader leaves the original canvas locked to WebGL.
    console.warn('Using software atlas', error);
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    canvas = replacement;
    return atlas(canvas, true);
  }
}
const view = createModel();
const panel = $('content'), dlg = $('modal'), vp = $('viewport');
const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const rear = ['back', 'low', 'glute', 'ham', 'calf'];
const center = ['head', 'neck', 'chest', 'abdomen', 'back', 'low'];
const locations = {
  head:[0,112], neck:[0,241], shoulder:[213,361], chest:[0,406], arm:[259,505], elbow:[295,621],
  forearm:[332,724], wrist:[370,839], hand:[392,926], back:[0,404], low:[0,631], abdomen:[0,606],
  hip:[108,845], glute:[100,863], quad:[111,1047], ham:[115,1075], knee:[122,1293],
  shin:[148,1478], calf:[142,1454], ankle:[163,1720], foot:[179,1797]
};
let part = '', side = 0, kind = -1, subArea = '', liftFilter = '', phaseFilter = '';
let layer = 'muscle', bones = false, line = null, station = -1, tourTimer = 0;
let yaw = 0, zoom = 1, panX = 0, panY = 922, drag = null, frame = 0;
let viewportWidth = 0, viewportHeight = 0, markerState = '', cachedAngle = '';
const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
const arc = n => Math.atan2(Math.sin(n),Math.cos(n));
const px = n => n.toFixed(1) + 'px';
const directions = [...document.querySelectorAll('[data-yaw]')];

function fitCanvas() {
  if (!vp.clientWidth || !vp.clientHeight) return;
  viewportWidth = vp.clientWidth;
  viewportHeight = vp.clientHeight;
  const ratio = Math.min(view.accelerated ? 2.25 : 1.25, window.devicePixelRatio || 1, 1750/viewportHeight);
  const w = Math.round(viewportWidth*ratio), h = Math.round(viewportHeight*ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h;
  }
  markerState = '';
  render();
}
const pins = [
  ['neck','shoulder','elbow','wrist','hip','knee','ankle'],
  ['neck','back','low','glute','ham','calf','foot']
];
const abbreviations = { ham:'大腿后侧',calf:'小腿后侧',foot:'足部' };
function markers() {
  const tags = $('tags'), back = Math.cos(yaw)<0 ? 1 : 0;
  const visible = !line && zoom<1.04 && Math.abs(Math.sin(yaw))<.16;
  if(tags.inert===visible || tags.inert===undefined){
    tags.inert=!visible;
    tags.classList.toggle('away',!visible);
  }
  if (!visible || markerState === back+part+side) return;
  markerState = back+part+side;
  const h=viewportHeight,w=viewportWidth;
  const column = Math.min(w/2-(w<420?68:84),h*.267);
  const entries = pins[back];
  // Pool the seven buttons. Only the two cardinal views need text/layout changes.
  while(tags.children.length<entries.length){
    const button = document.createElement('button');
    button.className = 'tag';
    button.onclick = () => choose(button.dataset.tag,+button.dataset.side,false);
    tags.append(button);
  }
  entries.forEach((key,i)=>{
    const e = tags.children[i], dir = i%2?1:-1;
    const [x,y] = locations[key];
    const d = x ? (back?-dir:dir) : 0;
    e.className = 'tag '+(dir<0?'west':'east')+(part===key?' picked':'');
    e.dataset.tag = key; e.dataset.side = key===part&&side?side:d;
    e.textContent = abbreviations[key]||regions[key][0];
    e.setAttribute('aria-label',(e.dataset.side<0?'右侧':e.dataset.side>0?'左侧':'')+regions[key][0]);
    const shift = key===part && side && side!==d ? -1:1;
    e.style.cssText = 'top:'+px(h*(.5+(y-922)/1900))+';left:'+px(w/2+dir*column)+';--bar:'+px(Math.max(3,column-shift*x*h/1900));
  });
}
function render(moving=false) {
  if (!viewportWidth) return;
  view.draw(yaw,line?'':part,side,!line&&bones,{
    moving,zoom,x:panX,y:panY,muscles:!!line||layer==='muscle',route:line?.code,color:line?.rgb
  });
  markers();
  if (line) drawTrace();
  const angle = Math.round(yaw/(Math.PI/2)), snap = Math.abs(yaw-angle*Math.PI/2)<.13?String((angle%4+4)%4):'-';
  if (cachedAngle!==snap) {
    directions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===+snap)));
    cachedAngle=snap;
  }
  const value=Number(zoom.toFixed(1))+'×';
  if ($('resetView').textContent!==value) $('resetView').textContent=value;
  if($('shrink').disabled!==(zoom<=1.001))$('shrink').disabled=zoom<=1.001;
  if($('grow').disabled!==(zoom>=3.999))$('grow').disabled=zoom>=3.999;
  const close = zoom>1.04;
  vp.classList.toggle('closeup',close);
  const hint = line ? (close?'左右拖动旋转，上下拖动调整位置':'点击高亮部位，或逐段查看线路') :
    close?'左右拖动旋转，上下拖动调整位置，点倍率复位':'左右拖动旋转，点击模型或标签选择部位';
  if ($('hint').textContent!==hint) $('hint').textContent=hint;
}
function cancelMove(){
  if (frame) cancelAnimationFrame(frame);
  frame=0;
}
function moveTo(angle,z=1,x=0,y=922,ms=480,coast=false){
  cancelMove();
  const start=yaw, delta=arc(angle-start), a=zoom, b=panX, c=panY;
  const instant=reduceMotion.matches || typeof requestAnimationFrame!=='function';
  let since;
  function tick(now){
    since ??= now;
    const t=instant?1:Math.min(1,(now-since)/ms);
    const k=coast?1-(1-t)**3:t*t*(3-2*t);
    yaw=start+delta*k; zoom=a+(z-a)*k;
    panX=b+(x-b)*k; panY=c+(y-c)*k;
    render(t<1);
    frame=t<1?requestAnimationFrame(tick):0;
  }
  if(instant)tick(0);
  else frame=requestAnimationFrame(tick);
}
function projectPoint([x,y,z]){
  const sc = viewportHeight*zoom/1900;
  return [viewportWidth/2+(x*Math.cos(yaw)+z*Math.sin(yaw)-panX)*sc,viewportHeight/2+(y-panY)*sc];
}
function changeZoom(by){
  pauseTour();
  const z=clamp(zoom+by,1,4);
  const pos=line && station>=0 ? line.path[line.stops[station][0]] : !line&&part ? locations[part] : null;
  const x=pos?(line?pos[0]*Math.cos(yaw)+pos[2]*Math.sin(yaw):pos[0]*side*Math.cos(yaw)):panX;
  moveTo(yaw,z,z===1?0:x,z===1?922:pos?pos[1]:panY,300);
}
function setLayer(value){
  layer=value; bones=layer==='inner';
  for(const id of ['inner','outer','muscle']) $(id).setAttribute('aria-pressed',String(id===layer));
  const btn=panel.querySelector('[data-act="bone"]');
  if(btn)btn.textContent=bones?'查看肌肉':'查看骨骼';
  render();
}
function resetCamera(){
  if(line)showStop(-1);
  else moveTo(part&&rear.includes(part)?Math.PI:0);
}
function setupViewer(){
  for (const id of ['inner','outer','muscle']) $(id).onclick=()=>setLayer(id);
  directions.forEach(b=>b.onclick=()=>moveTo(+b.dataset.yaw));
  $('resetView').onclick=resetCamera;
  $('grow').onclick=()=>changeZoom(.75);
  $('shrink').onclick=()=>changeZoom(-.75);
  vp.onkeydown=e=>{
    if (e.target!==vp) return;
    if (e.key==='0'||e.key==='Home') resetCamera();
    else if (['+','=','-'].includes(e.key)) changeZoom(e.key==='-'?-.75:.75);
    else if (['ArrowLeft','ArrowRight'].includes(e.key)){
      pauseTour(); moveTo(yaw+(e.key==='ArrowLeft'?-1:1)*Math.PI/6,zoom,0,panY,250);
    } else if (zoom>1 && ['ArrowUp','ArrowDown'].includes(e.key)){
      pauseTour(); moveTo(yaw,zoom,panX,clamp(panY+(e.key==='ArrowUp'?-150:150),100,1750),250);
    } else return;
    e.preventDefault();
  };
  vp.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0 || e.target.closest('button')) return;
    pauseTour(); cancelMove();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:yaw,top:panY,prev:e.clientX,time:e.timeStamp,speed:0,moved:false};
    vp.setPointerCapture(e.pointerId);
  };
  vp.onpointermove=e=>{
    if(!drag || e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<5)return;
    drag.moved=true;
    const rate=Math.PI*1.4/viewportWidth/Math.sqrt(zoom);
    const velocity=(e.clientX-drag.prev)*rate/Math.max(8,e.timeStamp-drag.time);
    drag.speed=.55*drag.speed+.45*velocity;drag.prev=e.clientX;drag.time=e.timeStamp;
    yaw=drag.angle+dx*rate;
    if(zoom>1.04){
      if(line && station>=0){
        const [x,,z]=line.path[line.stops[station][0]];
        panX=x*Math.cos(yaw)+z*Math.sin(yaw);
      }else if(!line && part)panX=locations[part][0]*side*Math.cos(yaw);
    }
    if(zoom>1.04)panY=clamp(drag.top-dy*1900/viewportHeight/zoom,80,1770);
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;render(!!drag);});
  };
  vp.onpointercancel=vp.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;render();}};
  vp.onpointerup=e=>{
    if(!drag || e.pointerId!==drag.id)return;
    const d=drag;drag=null;
    if(d.moved){
      const speed=e.timeStamp-d.time<70?clamp(d.speed*92,-.88,.88):0;
      const angle=yaw+speed, snap=Math.round(angle/(Math.PI/2))*Math.PI/2;
      const target=Math.abs(snap-angle)<.105?snap:angle;
      if(Math.abs(target-yaw)>.01&&!reduceMotion.matches && zoom<=1.04)moveTo(target,zoom,panX,panY,315,true);
      else render();
      return;
    }
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(line){
      const ranks=line.stops.map(([i],index)=>{
        const [X,Y]=projectPoint(line.path[i]);
        return {index,dist:Math.hypot(X-x,Y-y)};
      }).sort((a,b)=>a.dist-b.dist);
      if(ranks[0].dist<36)showStop(ranks[0].index);
      else {
        const key=view.hit(x*canvas.width/r.width,y*canvas.height/r.height).split(':')[0];
        const n=line.stops.findIndex(stop=>stop[1]===key);
        if(n>=0)showStop(n);
      }
      return;
    }
    for(const [dx,dy] of [[0,0],[-6,0],[6,0],[0,-6],[0,6]]){
      const id=view.hit((x+dx)*canvas.width/r.width,(y+dy)*canvas.height/r.height);
      if(!id)continue;
      const [key,s]=id.split(':');
      choose(key,center.includes(key)?0:+s,false);
      return;
    }
  };
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(fitCanvas).observe(vp);
  else window.addEventListener('resize',fitCanvas);
  fitCanvas();
}
// A route is a guided view of the same mesh. The symptom panel keeps its own state.
const linePanel = document.getElementById('linePanel');
const trace = $('trace');
let pathNodes = [];
function drawTrace(){
  const opacity=clamp((Math.cos(yaw-line.yaw)-.12)*2.5,0,1);
  trace.style.opacity=opacity;
  if(opacity<=0)return;
  const points=line.path.map(projectPoint);
  const curve=points.map(([x,y],i)=>{
    if(!i)return 'M'+x+' '+y;
    const a=points[i-1],p=points[i-2]||a,q=points[i+1]||points[i];
    return 'C'+[a[0]+(x-p[0])/6,a[1]+(y-p[1])/6,x-(q[0]-a[0])/6,y-(q[1]-a[1])/6,x,y].join(' ');
  }).join(' ');
  trace.firstElementChild.setAttribute('d',curve);
  pathNodes.forEach((dot,k)=>{
    const [x,y]=points[line.stops[k][0]];
    dot.setAttribute('cx',x);dot.setAttribute('cy',y);
  });
}
function pauseTour(){
  if(tourTimer)clearTimeout(tourTimer);
  tourTimer=0;
  if(line)$('tourPlay').textContent=station<0?'逐段浏览':station===line.stops.length-1?'重新浏览':'继续浏览';
}
function showStop(n,playing=false){
  if(!line)return;
  if(!playing)pauseTour();
  station=n;
  if (location.hash.startsWith('#lines/')) {
    const address='#lines/'+$('lineSelect').value+(n<0?'':'/'+(n+1));
    if(location.hash!==address)history.replaceState(null,'',address);
  }
  const current=line.stops[n];
  const caption=$('modelCaption');
  caption.hidden=!current;
  $('tourPlay').textContent=playing?'暂停':n<0?'逐段浏览':n===line.stops.length-1?'重新浏览':'继续浏览';
  $('overview').setAttribute('aria-pressed',String(!current));
  pathNodes.forEach((dot,k)=>{
    dot.setAttribute('r',n===k?7:4);
    dot.classList.toggle('here',k===n);
  });
  linePanel.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  const copy=$('lineCopy'),title=$('lineTitle'),links=$('lineLinks');
  if(current){
    const [i,key,name,info,a=line.yaw]=current,[x,y,z]=line.path[i];
    title.textContent=name;
    caption.textContent=(n+1)+' / '+line.stops.length+'　'+name;
    copy.textContent=info;
    links.innerHTML='<a href="#map" data-area="'+key+'">定位'+regions[key][0]+'疼痛 →</a>'+
      (regions[key][3]?'<a href="#videos/'+key+'">查看示范视频 ↗</a>':'<a href="#library/'+key+'">查看相关损伤 ↗</a>');
    moveTo(a,2.24,x*Math.cos(a)+z*Math.sin(a),clamp(y,294,1610),560);
  }else{
    title.textContent='全线走向';copy.textContent=line.description;
    links.innerHTML='';
    moveTo(line.yaw);
  }
  if(playing)tourTimer=setTimeout(()=>showStop(n===line.stops.length-1?-1:n+1,n<line.stops.length-1),4200);
}
function switchLine(id,step){
  pauseTour();
  const valid=Object.hasOwn(pathways,id)?id:'back';
  line=pathways[valid];
  line.rgb=line.color.slice(1).match(/../g).map(n=>parseInt(n,16));
  $('lineSelect').value=valid;
  $('map').style.setProperty('--path-color',line.color);
  trace.innerHTML='<path/>'+line.stops.map(()=>'<circle/>').join('');
  pathNodes=[...trace.querySelectorAll('circle')];
  linePanel.innerHTML=`
    <div class="line-grid">${Object.entries(pathways).map(([k,s])=>`
      <a href="#lines/${k}" aria-current="${k===valid?'true':'false'}" style="--swatch:${s.color}">${s.name}</a>`).join('')}</div>
    <h1 class="panel-title">${line.name}</h1>
    <p class="cond-en">${line.en}</p>
    <div class="line-stops">${line.stops.map(([,key,name],n)=>`
      <button data-stop="${n}"><span>0${n+1}</span>${name}</button>`).join('')}</div>
    <div class="anatomy-note"><strong id="lineTitle"></strong><p id="lineCopy"></p><div id="lineLinks"></div></div>
    <details class="line-info"><summary>如何理解这张图？</summary>
      <p>《解剖列车》用肌筋膜线路（myofascial meridians）描述不同区域的肌肉与筋膜在解剖上的联系。模型选取了六条线路的主要结构，亮色标出相关区域，细线标出一侧的浏览顺序。左右两侧大致对称，后功能线以一组对角线为例。</p>
      <p>各段的解剖证据有差异。线路无法判断疼痛来自哪里，也不能据此决定应该拉伸或训练哪块肌肉。</p>
      <a target="_blank" rel="noopener" href="https://www.anatomytrains.com/">Anatomy Trains ↗</a> ·
      <a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/26281953/">肌筋膜链解剖研究综述 ↗</a>
    </details>`;
  showStop(Number.isInteger(step)&&step>=1&&step<=line.stops.length?step-1:-1);
}
function atlasMode(id,step){
  const enabled=!!id;
  $('map').classList.toggle('lines-mode',enabled);
  $('lineSelect').hidden=$('tourBar').hidden=trace.hidden=linePanel.hidden=!enabled;
  panel.hidden=enabled;
  if(enabled)switchLine(id,step);
  else if(line){
    pauseTour();line=null;station=-1;
    $('modelCaption').hidden=true;trace.replaceChildren();pathNodes=[];
    resetCamera();
  }
  fitCanvas();
}
function setupLines(){
  $('lineSelect').innerHTML=Object.entries(pathways).map(([key,s])=>'<option value="'+key+'">'+s.name+'</option>').join('');
  $('lineSelect').onchange=e=>{location.hash='lines/'+e.target.value;};
  $('tourPlay').onclick=()=>tourTimer?pauseTour():showStop((station+1)%line.stops.length,true);
  $('prevStop').onclick=()=>showStop(station<=0?line.stops.length-1:station-1);
  $('nextStop').onclick=()=>showStop((station+1)%line.stops.length);
  $('overview').onclick=()=>showStop(-1);
  linePanel.onclick=e=>{
    const step=e.target.closest('[data-stop]'),area=e.target.closest('[data-area]');
    if(step){
      showStop(+step.dataset.stop);
      if(innerWidth<=780)window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
    }
    if(area){
      const d=line.code==='X' && station>=2 && !center.includes(area.dataset.area)?1:0;
      choose(area.dataset.area,d);
    }
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseTour();});
}

function scrollPanel() {
  if (typeof innerWidth !== 'undefined' && innerWidth <= 780 && $('panel') && $('panel').scrollIntoView) {
    $('panel').scrollIntoView({ block: 'start', behavior: reduceMotion.matches?'instant':'smooth' });
  }
}

function severityBadge(c) {
  if (c.severity === 'urgent' || c.alert) return '<span class="badge badge-urgent">优先临床评估</span>';
  if (c.severity === 'assess') return '<span class="badge badge-assess">建议关注评估</span>';
  return '<span class="badge badge-manage">负荷管理与科普</span>';
}

// 根据当前部位 + 精细子区域 + 训练动作 + 疼痛阶段筛选可能相关的科普线索（不做诊断概率推断）
function matchedConditions(k) {
  if (typeof conditions === 'undefined') return [];
  const base = conditions.filter(c => c.areas.includes(k));
  if (!subArea && !liftFilter && !phaseFilter) return base.slice(0, 4);

  const phaseKeywords = {
    eccentric: ['下放', '离心', '底部', '深蹲', '弯曲', '屈髋'],
    concentric: ['推起', '发力', '启动', '蹬地', '拉起', '抬腿'],
    lockout: ['顶峰', '末端', '过头', '后仰', '锁定', '伸直'],
    after: ['次晨', '训练后', '晨起', '发僵', '久坐'],
    rest: ['静息', '夜间', '侧卧', '日常', '久坐', '上下楼']
  };

  const scored = base.map(c => {
    let score = 0;
    const text = [c.name, c.spot, c.clues, c.lifts, (c.subRegions || []).join(' '), (c.phases || []).join(' ')].join(' ');
    if (subArea && ((c.subRegions || []).includes(subArea) || text.includes(subArea.slice(0, 3)))) score += 3;
    if (liftFilter && c.lifts.includes(liftFilter)) score += 3;
    if (phaseFilter && (phaseKeywords[phaseFilter] || []).some(w => text.includes(w))) score += 2;
    return { c, score };
  });

  const filtered = scored.filter(x => x.score > 0).sort((a, b) => b.score - a.score).map(x => x.c);
  return (filtered.length ? filtered : base).slice(0, 4);
}

function renderClueSection(k, knowledgeOnly = false) {
  const list = matchedConditions(k);
  if (!list.length) return '';
  const hasFilter = !!(subArea || liftFilter || phaseFilter);
  const label = knowledgeOnly
    ? '相关运动医学科普（仅供了解，暂不作为训练建议）'
    : (hasFilter ? '与当前筛选线索相关的常见问题' : regions[k][0] + '常见运动损伤线索');
  const compareIds = list.slice(0, 3).map(c => c.id).join(',');

  return `
    <div class="section-label">
      <span>${label}</span>
      <small>按解剖与动作整理 · 非临床诊断</small>
    </div>
    <div class="clue-list">
      ${list.map(c => `
        <a class="clue-item" href="#condition/${c.id}">
          <div class="clue-top">
            <strong>${c.name}</strong>
            ${severityBadge(c)}
          </div>
          <p>${c.clues}</p>
        </a>
      `).join('')}
    </div>
    ${list.length >= 2 ? `<div class="panel-related-links"><a href="#library/${k}">查看${regions[k][0]}全部条目 →</a><button class="text-link-btn" data-compare-batch="${compareIds}">将前 ${Math.min(3, list.length)} 项并排对比 ↗</button></div>` : ''}
  `;
}

function spotlight(k, locked = false) {
  const g = typeof guides !== 'undefined' ? guides[k] : null;
  const guideHtml = g
    ? `<a class="guide-preview" href="#watch/guide-${k}">
        <img src="/media/guide-${k}.jpg" alt="">
        <div>
          <small>位置讲解短片 · 21 秒${locked ? '（仅作知识浏览）' : ''}</small>
          <strong>${g[0]}</strong>
        </div>
        <i class="play-icon">▶</i>
      </a>`
    : '';
  const videoLink = regions[k][3]
    ? `<a href="#videos/${k}">${locked ? '浏览示范视频（暂不建议跟练）' : '查看相关示范视频'} ↗</a>`
    : '';
  return `
    <div class="panel-related">
      ${guideHtml}
      <div class="panel-related-links">
        <a href="#library/${k}">浏览${regions[k][0]}损伤库 ↗</a>
        ${videoLink}
      </div>
    </div>
  `;
}

function home() {
  part = '';
  side = 0;
  kind = -1;
  subArea = '';
  liftFilter = '';
  phaseFilter = '';
  if (zoom!==1) resetCamera();
  render();
  panel.innerHTML = `
    <span class="kicker">身体地图　/　21 个部位</span>
    <h1 class="panel-title">选择疼痛部位</h1>
    <p class="panel-lead">点选模型上的疼痛位置，或从下方选择。左右侧以模型自身为准。</p>
    <div class="quick-grid">
      ${['shoulder', 'low', 'hip', 'knee', 'elbow', 'ankle'].map(key => `
        <button class="quick-btn" data-key="${key}">${regions[key][0]}<span>→</span></button>
      `).join('')}
    </div>
    <button class="btn-secondary" data-act="list">查看全部部位</button>
    <a class="home-search-bar" href="#library">
      <span>⌕</span>
      <span>按动作或损伤名称查找，如卧推、肩峰撞击</span>
    </a>
    <a class="line-teaser" href="#lines/back">
      <svg viewBox="0 0 72 64" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2">${Array.from({length:9},(_,i)=>`<path opacity="${.4+i*.07}" d="M${i*4+3} 63 C${52-i} 48 ${10+i*5} 18 ${37+i*4} 1"/>`).join('')}</g><circle cx="36" cy="34" r="3" fill="currentColor"/></svg>
      <span><strong>探索肌筋膜线路</strong><small>沿浅背线，从脚跟看到颈后</small></span><b>↗</b>
    </a>
    <div class="home-links">
      <button class="text-link-btn" data-act="help">哪些表现需要优先就医？</button>
      <a href="#videos">进入视频库 →</a>
    </div>
  `;
}

function titleBar() {
  const lr = side ? (side < 0 ? '右侧 · ' : '左侧 · ') : '';
  const en = typeof regionDetails !== 'undefined' && regionDetails[part] ? regionDetails[part].en : '';
  return `
    <div class="between">
      <button class="text-link-btn" data-act="home">‹ 返回部位选择</button>
      <button class="text-link-btn" data-act="list">切换其他部位</button>
    </div>
    <h2 class="panel-title">${lr}${regions[part][0]}</h2>
    ${en ? `<div class="cond-en">${en}</div>` : ''}
    <div class="focus-tools">
      ${center.includes(part)?'':`<div class="segmented">${[-1,0,1].map((d,i)=>`<button data-side="${d}" aria-pressed="${side===d}">${['右侧','两侧','左侧'][i]}</button>`).join('')}</div>`}
      <button class="text-link-btn" data-act="focus">放大查看 ⤢</button>
    </div>
  `;
}

function renderContextFilters(key) {
  const meta = typeof regionDetails !== 'undefined' ? regionDetails[key] : null;
  if (!meta) return '';
  return `
    <div class="section-label">
      <span>细化定位与训练情境</span>
      <small>可按需点选，下方线索实时更新</small>
    </div>
    ${meta.subRegions?.length ? `
      <div class="chip-row" aria-label="精细子区域">
        ${meta.subRegions.map(sr => `<button class="chip-btn" data-sub="${sr}" aria-pressed="${subArea === sr}">${sr}</button>`).join('')}
      </div>
    ` : ''}
    ${meta.commonLifts?.length ? `
      <div class="chip-row" style="margin-top:8px" aria-label="相关训练动作">
        ${meta.commonLifts.map(lf => `<button class="chip-btn" data-map-lift="${lf}" aria-pressed="${liftFilter === lf}">${lf}</button>`).join('')}
      </div>
    ` : ''}
    <div class="chip-row" style="margin-top:8px" aria-label="疼痛发生阶段">
      ${painPhases.map(ph => `<button class="chip-btn" data-phase="${ph.id}" aria-pressed="${phaseFilter === ph.id}" title="${ph.hint}">${ph.label}</button>`).join('')}
    </div>
  `;
}

function choose(key, d = 0, reorient = true) {
  const changedPart = part !== key;
  part = key;
  side = d;
  kind = -1;
  if (changedPart) {
    subArea = '';
    liftFilter = '';
    phaseFilter = '';
  }
  if (reorient && !line) moveTo(rear.includes(key)?Math.PI:0);
  else render();

  const s = regions[key];
  let html = titleBar() + `
    <div class="info-block">
      <div class="between">
        <span class="kicker">主要解剖结构</span>
        <button class="text-link-btn" data-act="bone">${bones ? '查看肌肉' : '查看骨骼'}</button>
      </div>
      <p>${s[1]}</p>
    </div>
  `;

  if (!s[3]) {
    html += `
      <div class="callout callout-danger">
        <strong>该区域不安排自助跟练</strong>
        <p>${s[2]}</p>
      </div>
      <button class="btn-secondary" data-act="help">查看完整就医指征</button>
      ${renderClueSection(key, true)}
    `;
  } else {
    html += renderContextFilters(key);
    html += `
      <div class="section-label">
        <span>你感受到的是哪种疼痛？</span>
        <small>用于安全分流，不用于临床诊断</small>
      </div>
      <div class="choice-grid">
        ${types.map(([a, b], i) => `
          <button class="choice-btn" data-type="${i}">
            <strong>${a}</strong>
            <small>${b}</small>
          </button>
        `).join('')}
      </div>
      ${renderClueSection(key, false)}
    `;
  }

  panel.innerHTML = html + spotlight(key, !s[3]);
  if (!line && (changedPart || reorient)) {
    if (innerWidth<=780)scrollPanel();
    else if (window.scrollY>90)window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
  }
}

function prefix() {
  const filters = [subArea, liftFilter, painPhases.find(p => p.id === phaseFilter)?.label].filter(Boolean);
  return titleBar() + `
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
      <button data-act="back" class="selected-pill">${types[kind][0]} · 更改感受 ↺</button>
      ${filters.map(f => `<span class="badge badge-manage" style="margin-top:8px">${f}</span>`).join('')}
    </div>
  `;
}

function evaluateType(n) {
  kind = n;
  const advice = triageAdvice[n];
  const isHipAcute = part === 'hip' && n === 4;

  const urgentBox = isHipAcute
    ? `<div class="callout callout-danger">
        <strong>建议暂停髋部负重训练并尽快评估</strong>
        <p>摔伤后剧痛、下肢麻木或无法承重时，请立即急诊。突发剧痛、髋部红热肿胀或伴随发热时，建议当日就医。</p>
        <p>面诊前可记录疼痛开始时间与触发动作，避免再通过深蹲测试痛点。</p>
      </div>`
    : `<div class="callout ${advice.allowPractice ? 'callout-calm' : 'callout-danger'}">
        <strong>${advice.title}</strong>
        <p>${advice.summary}</p>
      </div>`;

  const actionArea = advice.allowPractice
    ? `<p class="panel-lead">若近期存在急性外伤、术后恢复期、医生明确限制活动、伴随头晕或日常动作明显受限，仍建议暂缓跟练。</p>
       <button class="btn-primary" data-act="ok">日常活动正常且无急症表现，查看起步练习</button>
       <button class="btn-secondary" data-act="stop">存在上述情况或暂时不确定</button>`
    : `${safety}
       <button class="btn-secondary" data-act="back">返回重新选择疼痛表现</button>`;

  panel.innerHTML = prefix() + urgentBox + actionArea + renderClueSection(part, !advice.allowPractice) + spotlight(part, !advice.allowPractice);
  scrollPanel();
}

function row(id, label) {
  const [name, cue, len] = movies[id];
  return `
    <button class="video-row" data-video="${id}">
      <img src="/media/${id}.jpg" alt="">
      <div>
        <small>${label} · ${len}</small>
        <strong>${name}</strong>
        <small>${cue}</small>
      </div>
      <i class="play-icon">▶</i>
    </button>
  `;
}

function plan() {
  if (kind < 0 || kind > 1 || !regions[part][3]) return;
  const s = regions[part];
  panel.innerHTML = prefix() + `
    <div class="info-block">
      <span class="kicker">当前阶段建议</span>
      <p>${s[2]}</p>
    </div>
    <div class="section-label">
      <span>低负荷起步练习</span>
      <small>在舒适的活动范围内缓慢移动</small>
    </div>
    ${row(s[3], kind ? '第一步 · 温和恢复活动' : '第一步 · 轻度循环激活')}
    <p class="panel-lead">建议先完整观看示范，再在无痛范围内试做 2–3 次。若过程平稳且次日早晨没有加重，下次再加入第二项控制练习。</p>
    ${row(s[4], '第二步 · 基础控制练习')}
    ${['hip', 'glute'].includes(part) ? '<a class="btn-secondary" href="/hip">进入髋部渐进自测与训练记录 ↗</a>' : ''}
    <div class="callout">
      <strong>停止与复盘原则</strong>
      <p>练习中若出现锐痛、麻木、关节不稳或明显卡顿，请立即停止。次日晨起如比平时更不适，建议暂停并减量；症状反复出现应预约运动医学科或物理治疗师评估。</p>
    </div>
    ${renderClueSection(part, false)}
    <button class="btn-secondary" data-act="home">返回身体地图首页</button>
  ` + spotlight(part, false);
  scrollPanel();
}

function modal(name, html) {
  if (!dlg) return;
  $('modalTitle').textContent = name;
  $('modalBody').innerHTML = html;
  if (!dlg.open && dlg.showModal) dlg.showModal();
  dlg.scrollTop = 0;
}

function stopVideo() {
  const el = dlg && dlg.querySelector ? dlg.querySelector('video') : null;
  if (el) el.pause();
}

if (dlg) {
  dlg.onclose = () => {
    stopVideo();
    if ($('modalBody')) $('modalBody').replaceChildren();
  };
  if ($('close')) $('close').onclick = () => dlg.close();
  dlg.onclick = e => {
    if (e.target === dlg) {
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom) dlg.close();
    }
  };
}

if (document.addEventListener) {
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopVideo(); });
}

function list() {
  modal('全部 21 个解剖部位', groups.map(([g, keys]) => `
    <div class="section-label"><span>${g}</span></div>
    <div class="quick-grid">
      ${keys.split(' ').map(k => `<button class="quick-btn" data-key="${k}">${regions[k][0]}</button>`).join('')}
    </div>
  `).join(''));
}

function help() {
  modal('安全使用与就医说明', `
    ${safety}
    <div class="info-block">
      <span class="kicker">科普与临床诊断的边界</span>
      <p>相同体表位置的不适可能来源于多种不同解剖结构。本站提供的 3D 模型、鉴别线索和康复阶段思路均属于运动医学科普，不构成个体临床诊断或医疗处方。</p>
      <p>对于急性创伤、术后恢复期、持续加重的静息痛或夜间痛，以及反复影响正常生活的症状，请优先由运动医学科医生、骨科医生或物理治疗师面诊查体。</p>
    </div>
    <div class="info-block">
      <span class="kicker">隐私与本地存储</span>
      <p>本站不设账号系统，不接入第三方统计或追踪脚本。身体地图中的浏览状态仅保留在当前页面内存中；髋部跟练记录仅保存在当前设备的浏览器本地存储（localStorage），清除浏览器数据后将同步移除。</p>
    </div>
  `);
}

if ($('list')) $('list').onclick = list;
if ($('help')) $('help').onclick = help;
if ($('sources')) {
  $('sources').onclick = () => modal('参考指南与权威医学文献', `
    <p style="font-size:13.5px;margin-bottom:10px">本站运动医学科普内容优先参考 JOSPT（骨科与运动物理治疗杂志）、BJSM（英国运动医学杂志）、AAOS、NHS、HSS、Cleveland Clinic 与 PubMed 收录临床实践指南及系统综述。</p>
    ${refs.map(([label, url]) => `<a class="modal-ref" target="_blank" rel="noopener noreferrer" href="${url}"><span>${label}</span><span>↗</span></a>`).join('')}
  `);
}

if (document.addEventListener) {
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { key, type, video, act, sub, mapLift, phase, compareBatch } = b.dataset;

    if (key) {
      if (dlg && dlg.open) dlg.close();
      choose(key);
    }
    if (sub !== undefined) {
      subArea = subArea === sub ? '' : sub;
      choose(part, side, false);
    }
    if (mapLift !== undefined) {
      liftFilter = liftFilter === mapLift ? '' : mapLift;
      choose(part, side, false);
    }
    if (phase !== undefined) {
      phaseFilter = phaseFilter === phase ? '' : phase;
      choose(part, side, false);
    }
    if (type !== undefined) evaluateType(+type);
    if (video) {
      const [vName, vCue, vLen, vDetail] = movies[video];
      modal(vName, `
        <video playsinline controls autoplay src="/media/${video}.mp4"></video>
        <p style="font-size:14.5px;color:var(--fg)">${vDetail || vCue}</p>
        <p style="font-size:13px;color:var(--muted);margin-top:6px">${video[0] === 'm' ? '配乐提示：高音开始动作，低音平稳回位。' : '本段为无声动作示意，请以画面节奏为准。'} 无需强求与示范相同的幅度，如出现疼痛或头晕请停止。</p>
        <button data-act="replay" class="btn-primary">重新播放</button>
      `);
    }
    if (act === 'replay') {
      const v = dlg.querySelector('video');
      if (v) { v.currentTime = 0; v.play().catch(() => {}); }
    }
    if (act === 'home') { home(); if (typeof window.scrollTo === 'function') window.scrollTo(0, 0); }
    if (act === 'list') list();
    if (act === 'help') help();
    if (act === 'back') choose(part, side, false);
    if(b.dataset.side!==undefined && !b.dataset.tag){
      side=+b.dataset.side;
      panel.querySelectorAll('[data-side]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.side===side)));
      panel.querySelector('.panel-title').textContent=(side<0?'右侧 · ':side>0?'左侧 · ':'')+regions[part][0];
      if(zoom>1.04)changeZoom(0);else render();
    }
    if(act==='focus'){
      const [x,y]=locations[part],a=rear.includes(part)?Math.PI:0;
      moveTo(a,side||!x?2.6:Math.min(2.6,viewportWidth*900/viewportHeight/(x+55)),x*side*Math.cos(a),clamp(y,243,1605));
      if(innerWidth<=780)window.scrollTo(0,0);
    }
    if (act === 'bone') {
      setLayer(bones?'muscle':'inner');
      if (innerWidth<=780) window.scrollTo(0, 0);
    }
    if (act === 'ok') plan();
    if (act === 'stop') {
      panel.innerHTML = prefix() + `
        <div class="callout callout-danger">
          <strong>建议暂缓自助跟练，优先完成专业评估</strong>
          <p>当存在不确定因素或伴随警示表现时，安全起见请先咨询运动医学科医生或物理治疗师。下方仍可继续查阅解剖科普与位置讲解以辅助沟通。</p>
        </div>
        ${safety}
        ${renderClueSection(part, true)}
      ` + spotlight(part, true);
      scrollPanel();
    }
    if (compareBatch && typeof openBatchCompare === 'function') {
      openBatchCompare(compareBatch.split(',').filter(Boolean), part);
    }
  });
}

if (vp?.addEventListener) {
  setupViewer();
  setupLines();
}
home();
