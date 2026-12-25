// 3D 身体地图交互、四维上下文定位与安全分流逻辑
// 依赖 data/regions.js、data/media.js、conditions.js、body.js

const $ = s => document.getElementById(s);
const canvas = $('person');
const view = atlas(canvas);
const panel = $('content');
const dlg = $('modal');

let yaw = 0;
let bones = false;
let part = '';
let side = 0;
let kind = -1;
let subArea = '';
let liftFilter = '';
let phaseFilter = '';
let frame = 0;
let drag = null;

const rear = ['back', 'low', 'glute', 'ham', 'calf'];
const center = ['head', 'neck', 'chest', 'abdomen', 'back', 'low'];

const labels = {
  front: [
    ['neck', -0.19, 0.144, 0],
    ['shoulder', 0.193, 0.19, 211],
    ['elbow', -0.205, 0.335, 292],
    ['wrist', 0.22, 0.452, 370],
    ['hip', -0.21, 0.468, 111],
    ['knee', 0.21, 0.693, 124],
    ['ankle', -0.2, 0.916, 161]
  ],
  back: [
    ['neck', -0.2, 0.144, 0],
    ['back', 0.21, 0.211, 94],
    ['low', -0.213, 0.337, 70],
    ['glute', 0.217, 0.458, 100],
    ['ham', -0.2, 0.592, 119],
    ['calf', 0.21, 0.79, 146],
    ['foot', -0.23, 0.951, 167]
  ]
};

function markers() {
  const tagsEl = $('tags');
  const vpEl = $('viewport');
  if (!tagsEl || !vpEl || !canvas.getBoundingClientRect) return;
  const rect = canvas.getBoundingClientRect();
  const box = vpEl.getBoundingClientRect();
  const w = box.width;
  const h = box.height;
  const back = Math.cos(yaw) < 0;
  const front = Math.abs(Math.sin(yaw)) < 0.13;
  tagsEl.replaceChildren();
  if (!front || !w || !h) return;

  const pins = labels[back ? 'back' : 'front'];
  for (const [key, offset, top, x] of pins) {
    const d = Math.sign(offset);
    const X = w / 2 + d * x * rect.width / 1028;
    const Y = top * h;
    const e = document.createElement('button');
    e.className = 'tag' + (key === part ? ' picked' : '');
    e.textContent = regions[key][0];
    e.dataset.tag = key;
    e.onclick = () => choose(key, 0, false);
    tagsEl.append(e);

    const edge = Math.min(w / 2 - e.offsetWidth - 4, Math.max(h * 0.225, w * 0.305));
    const left = w / 2 + (d < 0 ? -edge - e.offsetWidth : edge);
    const line = document.createElement('i');
    const dot = document.createElement('i');
    line.className = 'guide';
    dot.className = 'dot';
    e.style.cssText = 'left:' + left + 'px;top:' + (Y - e.offsetHeight / 2) + 'px';
    const end = left + (d < 0 ? e.offsetWidth : 0);
    line.style.cssText = 'left:' + Math.min(end, X) + 'px;top:' + Y + 'px;width:' + Math.abs(X - end) + 'px';
    dot.style.cssText = 'left:' + (X - 3) + 'px;top:' + (Y - 3) + 'px';
    tagsEl.prepend(line, dot);
  }
}

function render() {
  view.draw(yaw, part, side, bones);
  markers();
  const outer = $('outer');
  const inner = $('inner');
  if (outer) outer.setAttribute('aria-pressed', String(!bones));
  if (inner) inner.setAttribute('aria-pressed', String(bones));
  document.querySelectorAll('[data-yaw]').forEach(el => {
    const a = +el.dataset.yaw;
    el.setAttribute('aria-pressed', String(Math.abs(Math.cos(yaw) - Math.cos(a)) < 0.07));
  });
  const hint = $('hint');
  if (hint) {
    hint.textContent = bones
      ? '骨骼位置示意 · 点击区域仍对应体表定位'
      : '左右拖动旋转模型 · 点击体表或标签定位区域';
  }
}

function rotate(a) {
  if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame);
  frame = 0;
  yaw = a;
  render();
}

if ($('inner')) $('inner').onclick = () => { bones = true; render(); };
if ($('outer')) $('outer').onclick = () => { bones = false; render(); };
document.querySelectorAll('[data-yaw]').forEach(b => { b.onclick = () => rotate(+b.dataset.yaw); });

const vp = $('viewport');
if (vp && vp.addEventListener) {
  vp.onpointerdown = e => {
    if (e.target.closest('button')) return;
    drag = [e.clientX, e.clientY, yaw];
    vp.setPointerCapture(e.pointerId);
  };
  vp.onpointermove = e => {
    if (!drag) return;
    const dx = e.clientX - drag[0];
    if (Math.abs(dx) < 4) return;
    yaw = drag[2] + dx * 0.014;
    if (!frame) {
      frame = requestAnimationFrame(() => { frame = 0; render(); });
    }
  };
  vp.onpointercancel = () => { drag = null; };
  vp.onpointerup = e => {
    if (!drag) return;
    const tap = Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 7;
    drag = null;
    if (!tap) return;
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * canvas.width / r.width;
    const y = (e.clientY - r.top) * canvas.height / r.height;
    if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
    let id = view.hit(x, y);
    if (!id) {
      for (let t = 4; t < 18 && !id; t += 4) {
        for (const [a, b] of [[t, 0], [-t, 0], [0, t], [0, -t]]) {
          id = view.hit(x + a, y + b);
          if (id) break;
        }
      }
    }
    if (id) {
      const [key, d] = id.split(':');
      choose(key, center.includes(key) ? 0 : +d, false);
    }
  };
}

function scrollPanel() {
  if (typeof innerWidth !== 'undefined' && innerWidth <= 780 && $('panel') && $('panel').scrollIntoView) {
    $('panel').scrollIntoView({ block: 'start', behavior: 'smooth' });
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
  render();
  panel.innerHTML = `
    <span class="kicker">交互式运动解剖与症状梳理</span>
    <h1 class="panel-title">选择疼痛部位</h1>
    <p class="panel-lead">在 3D 人体模型上点击不适区域，或从常见训练部位直接进入，结合具体动作与疼痛表现获取鉴别线索与恢复思路。</p>
    <div class="quick-grid">
      ${['shoulder', 'low', 'hip', 'knee', 'elbow', 'ankle'].map(key => `
        <button class="quick-btn" data-key="${key}">${regions[key][0]}<span>→</span></button>
      `).join('')}
    </div>
    <button class="btn-secondary" data-act="list">查看全部 21 个解剖部位</button>
    <a class="home-search-bar" href="#library">
      <span>⌕</span>
      <span>按训练动作或名称检索（如：卧推肩前痛、深蹲髋夹痛、TFCC…）</span>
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
  if (reorient) yaw = rear.includes(key) ? Math.PI : 0;
  render();

  const s = regions[key];
  let html = titleBar() + `
    <div class="info-block">
      <div class="between">
        <span class="kicker">主要解剖结构</span>
        <button class="text-link-btn" data-act="bone">${bones ? '返回体表视图' : '查看骨骼位置 ↗'}</button>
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
  scrollPanel();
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
    if (act === 'bone') {
      bones = !bones;
      rotate(rear.includes(part) ? Math.PI : 0);
      if (part) choose(part, side, false);
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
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

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('resize', markers);
}

home();
