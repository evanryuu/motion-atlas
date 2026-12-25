// 运动损伤库、独立损伤详情页 (#condition/<id>)、增强横向对比与视频播放页
// 站内搜索与对比仅保存在当前页面内存中；分享链接仅包含公开目录键值。

const byId = id => conditions.find(c => c.id === id);
const bucket = $('explore');
let compare = [];
let lastY = 0;
let mediaURL = '';
let pendingMedia = null;

const areaOptions = () =>
  '<option value="">全部解剖部位</option>' +
  groups.map(([name, keys]) =>
    '<optgroup label="' + name + '">' +
    keys.split(' ').map(k => '<option value="' + k + '">' + regions[k][0] + '</option>').join('') +
    '</optgroup>'
  ).join('');

const training = ['卧推', '深蹲', '硬拉', '推举', '引体向上', '划船', '弯举', '臂屈伸', '腿举', '箭步蹲', '跑步', '跳跃', '俯卧撑', '骑行'];

const clean = s => String(s || '').toLowerCase().replace(/[，、·（）()\s-]/g, '');

function matches(c, k, q, level = '') {
  if (k && !c.areas.includes(k)) return false;
  if (level === 'urgent' && !c.alert) return false;
  if (level === 'manage' && c.alert) return false;
  if (!q || !q.trim()) return true;
  const hay = clean([
    c.name, c.en, c.also, c.spot, c.clues, c.lifts,
    (c.subRegions || []).join(' '),
    ...c.areas.map(x => regions[x]?.[0] || '全身')
  ].join(' '));
  return q.trim().split(/\s+/).every(word => hay.includes(clean(word)));
}

function sourceName(url) {
  if (url.includes('pubmed.ncbi.nlm.nih.gov')) return 'PubMed / JOSPT';
  if (url.includes('bjsm.bmj.com')) return 'BJSM';
  if (url.includes('orthoinfo.aaos.org')) return 'AAOS';
  if (url.includes('clevelandclinic')) return 'Cleveland Clinic';
  if (url.includes('nih.gov')) return 'NCBI';
  if (url.includes('hss.edu')) return 'HSS';
  return 'NHS';
}

function riskBadge(c) {
  if (c.alert) return '<span class="badge badge-urgent">优先临床评估</span>';
  if (c.severity === 'assess') return '<span class="badge badge-assess">建议关注评估</span>';
  return '<span class="badge badge-manage">常规负荷管理</span>';
}

function card(c) {
  const k = c.areas[0];
  const guide = Object.keys(guides).find(key => guides[key][2].split(' ').includes(c.id));
  const pinned = compare.includes(c.id);
  return `
    <article class="condition">
      <div class="cond-meta">
        ${riskBadge(c)}
        <button class="pin-btn" data-pin="${c.id}" aria-pressed="${pinned}">${pinned ? '✓ 已选对比' : '＋ 加入对比'}</button>
      </div>
      <h3><a href="#condition/${c.id}">${c.name}</a></h3>
      ${c.en ? `<div class="cond-en">${c.en}</div>` : ''}
      <div class="cond-spot">常见位置：${c.spot}</div>
      <p class="cond-clues">${c.clues}</p>
      <div class="lifts">${c.lifts.split(' ').slice(0, 5).map(l => '<span>' + l + '</span>').join('')}</div>
      <p class="cond-care${c.alert ? ' caution' : ''}">${c.care}</p>
      <div class="cond-actions">
        <a href="#condition/${c.id}">查看完整指南 →</a>
        ${guide
          ? `<a href="#watch/guide-${guide}" style="color:var(--muted)">▶ 位置讲解</a>`
          : (!c.alert && regions[k]?.[3] ? `<a href="#videos/${k}" style="color:var(--muted)">示范视频</a>` : `<a href="${c.url}" target="_blank" rel="noopener noreferrer" style="color:var(--muted)">${sourceName(c.url)} ↗</a>`)}
      </div>
    </article>
  `;
}

function results() {
  const k = $('area') ? $('area').value : '';
  const q = $('search') ? $('search').value : '';
  const level = $('level') ? $('level').value : '';
  const list = conditions.filter(c => matches(c, k, q, level));
  if ($('resultCount')) $('resultCount').textContent = '共 ' + list.length + ' 条运动医学条目';
  if ($('cards')) {
    $('cards').innerHTML = list.map(card).join('') ||
      '<div class="empty">没有找到匹配的条目。可以缩短关键词、换用常见训练动作名，或清空部位筛选。<br><button data-reset>清空全部筛选</button></div>';
  }
  bucket.querySelectorAll('[data-lift]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lift === q)));
  if ($('inRegion')) {
    $('inRegion').innerHTML = k && regions[k]?.[3] ? `<a href="#videos/${k}">查看${regions[k][0]}示范视频 →</a>` : '';
  }
}

function comparison() {
  const sel = $('selection');
  if (!sel) return;
  if (!compare.length) {
    sel.innerHTML = '';
    sel.hidden = true;
    return;
  }
  const items = compare.map(byId).filter(Boolean);
  if (items.length === 1) {
    sel.innerHTML = `
      <div class="between">
        <strong>横向对比 · 1 / 3</strong>
        <button class="text-link-btn" data-clear>清空</button>
      </div>
      <p style="font-size:13.5px;margin-top:6px">已选择「${items[0].name}」，再点选 1–2 项即可并排查看鉴别区别与替代方案。</p>
    `;
  } else {
    const rows = [
      ['疼痛位置', c => c.spot],
      ['常见诱发动作', c => c.lifts],
      ['核心症状特征', c => c.clues],
      ['训练调整与建议', c => c.detail?.trainingMod || c.care],
      ['优先就医信号', c => c.detail?.redFlags || c.care]
    ];
    sel.innerHTML = `
      <div class="between">
        <strong>相似损伤横向对比 · ${items.length} / 3</strong>
        <button class="text-link-btn" data-clear>清空对比</button>
      </div>
      <div class="table-wrap">
        <table class="compare-table">
          <tr>
            <th>项目</th>
            ${items.map(c => `<td><a href="#condition/${c.id}">${c.name}</a><button class="compare-remove" data-unpin="${c.id}" aria-label="移除${c.name}">×</button></td>`).join('')}
          </tr>
          ${rows.map(([label, fn]) => `<tr><th>${label}</th>${items.map(c => `<td>${fn(c)}</td>`).join('')}</tr>`).join('')}
        </table>
      </div>
    `;
  }
  sel.hidden = false;
}

function openBatchCompare(ids, areaKey = '') {
  compare = ids.filter(id => byId(id)).slice(0, 3);
  location.hash = areaKey ? 'library/' + areaKey : 'library';
}

function library(k) {
  bucket.innerHTML = `
    <div class="page-head">
      <div>
        <span class="kicker">运动医学知识库 · ${conditions.length} 条</span>
        <h1>运动损伤与常见问题库</h1>
        <p>按训练动作、疼痛部位或医学名称检索。每条均提供解剖机制、鉴别对比、训练调整与渐进康复路径，也可勾选 2–3 项并排对比。</p>
      </div>
    </div>
    <div class="inline-notice">
      <span>提示：检索结果仅按部位与动作归类，不代表个人患病概率。突发剧痛、关节交锁、无法承重或新发明显无力请优先就医。</span>
      <button data-act="help">查看完整就医指征 ↗</button>
    </div>
    <div class="filters">
      <input type="search" id="search" aria-label="搜索训练动作、疼痛部位或名称" placeholder="搜索动作、症状或术语（如：卧推、肩前、TFCC、腰突）" maxlength="80">
      <select id="area" aria-label="按解剖部位筛选">${areaOptions()}</select>
      <select id="level" aria-label="按处理优先级筛选">
        <option value="">全部分级</option>
        <option value="manage">常规负荷管理</option>
        <option value="urgent">优先临床评估</option>
      </select>
    </div>
    <div class="lift-strip" aria-label="常用训练动作快捷筛选">
      ${training.map(l => '<button data-lift="' + l + '" aria-pressed="false">' + l + '</button>').join('')}
    </div>
    <div id="selection" hidden></div>
    <div class="result-bar">
      <span id="resultCount" aria-live="polite"></span>
      <div style="display:flex;align-items:center;gap:12px">
        <span id="inRegion"></span>
        <button data-reset>清空筛选</button>
      </div>
    </div>
    <div id="cards"></div>
  `;
  $('area').value = k;
  $('area').onchange = results;
  $('level').onchange = results;
  $('search').oninput = results;
  results();
  comparison();
}

function conditionDetail(id) {
  const c = byId(id);
  if (!c) {
    library('');
    return;
  }
  const d = c.detail || {};
  const primaryArea = c.areas.find(a => regions[a]) || '';
  const areaNames = c.areas.map(a => regions[a]?.[0] || '全身').join(' · ');
  const guideKey = Object.keys(guides).find(key => guides[key][2].split(' ').includes(c.id));
  const pinned = compare.includes(c.id);
  const diffItems = (d.differentials || []).map(x => ({ ...x, item: byId(x.id) })).filter(x => x.item);

  const toc = [
    ['sec-overview', '概述与解剖'],
    ['sec-symptoms', '表现与诱发动作'],
    diffItems.length ? ['sec-diff', '相似问题鉴别'] : null,
    d.selfCheck ? ['sec-self', '安全自我观察'] : null,
    (d.trainingMod || d.alternatives?.length) ? ['sec-train', '训练调整与替代'] : null,
    (d.rehab?.length || d.returnToTrain) ? ['sec-rehab', '康复进阶与恢复'] : null,
    ['sec-redflags', '就医提示与文献']
  ].filter(Boolean);

  bucket.innerHTML = `
    <div class="breadcrumbs">
      <a href="#library">运动损伤库</a>
      <span>/</span>
      ${primaryArea ? `<a href="#library/${primaryArea}">${regions[primaryArea][0]}</a><span>/</span>` : ''}
      <span style="color:var(--fg-2)">${c.name}</span>
    </div>

    <div class="detail-layout">
      <article class="detail-main">
        <div class="detail-hero">
          <div class="between" style="flex-wrap:wrap">
            ${riskBadge(c)}
            <button class="pin-btn" data-pin="${c.id}" aria-pressed="${pinned}">${pinned ? '✓ 已加入横向对比' : '＋ 加入横向对比'}</button>
          </div>
          <h1>${c.name}</h1>
          ${c.en ? `<div class="en-name">${c.en}</div>` : ''}
          ${c.also ? `<div class="also-names">常见别名：${c.also.split(' ').join(' · ')}</div>` : ''}
        </div>

        ${c.alert ? `
          <div class="callout callout-danger">
            <strong>优先临床评估 · 知识浏览与训练建议分离</strong>
            <p>${c.care}</p>
            <p>以下内容仅供理解解剖机制、鉴别线索及面诊沟通使用，在完成专业评估前不建议自行跟练。</p>
          </div>
        ` : ''}

        <section class="detail-section" id="sec-overview">
          <h2>这是什么？</h2>
          <p>${d.what || c.clues}</p>
          ${d.anatomy ? `<h2 style="margin-top:20px">涉及哪些解剖结构？</h2><p>${d.anatomy}</p>` : ''}
          ${d.whyGym ? `<h2 style="margin-top:20px">为什么健身过程中容易出现？</h2><p>${d.whyGym}</p>` : ''}
        </section>

        <section class="detail-section" id="sec-symptoms">
          <h2>常见疼痛位置与表现</h2>
          <p>${d.symptoms || c.clues}</p>
          ${d.triggers ? `<h2 style="margin-top:20px">易诱发的训练动作与阶段</h2><p>${d.triggers}</p>` : ''}
          <div class="lifts" style="margin-top:12px">${c.lifts.split(' ').map(l => '<span>' + l + '</span>').join('')}</div>
        </section>

        ${diffItems.length ? `
          <section class="detail-section" id="sec-diff">
            <div class="between" style="flex-wrap:wrap;margin-bottom:8px">
              <h2>容易与哪些问题混淆？</h2>
              <button class="text-link-btn" data-compare-batch="${[c.id, ...diffItems.slice(0, 2).map(x => x.id)].join(',')}" data-compare-area="${primaryArea}">一键并排对比 ↗</button>
            </div>
            <div class="diff-grid">
              ${diffItems.map(x => `
                <div class="diff-card">
                  <div class="diff-card-head">
                    <a href="#condition/${x.item.id}">${x.item.name}</a>
                    <a href="#condition/${x.item.id}" style="font-size:12px">详情 →</a>
                  </div>
                  <p>${x.note}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${d.selfCheck ? `
          <section class="detail-section" id="sec-self">
            <h2>安全的自我观察线索</h2>
            <p>${d.selfCheck}</p>
            <p style="font-size:13px;color:var(--subtle);margin-top:8px">说明：以上仅作日常观察与就诊沟通参考，不推荐高风险诱发性自测，也不能替代临床查体与影像学诊断。</p>
          </section>
        ` : ''}

        ${(d.trainingMod || d.alternatives?.length) ? `
          <section class="detail-section" id="sec-train">
            <h2>训练期调整思路</h2>
            ${d.trainingMod ? `<p>${d.trainingMod}</p>` : ''}
            ${d.alternatives?.length ? `
              <h2 style="margin-top:20px">可考虑的替代动作与过渡方式</h2>
              <ul class="bullet-list">${d.alternatives.map(a => '<li>' + a + '</li>').join('')}</ul>
            ` : ''}
          </section>
        ` : ''}

        ${(d.rehab?.length || d.returnToTrain) ? `
          <section class="detail-section" id="sec-rehab">
            <h2>康复进阶路径</h2>
            ${d.rehab?.length ? `
              <div class="stage-list">
                ${d.rehab.map(st => `
                  <div class="stage-card">
                    <strong>${st.stage}</strong>
                    <p>${st.focus}</p>
                    ${st.criteria ? `<div class="stage-criteria">进阶参考条件：${st.criteria}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            ${d.returnToTrain ? `<h2 style="margin-top:20px">何时可以逐步恢复正常训练？</h2><p>${d.returnToTrain}</p>` : ''}
          </section>
        ` : ''}

        <section class="detail-section" id="sec-redflags">
          <h2>哪些表现需要及时就医？</h2>
          <div class="callout callout-danger" style="margin-top:10px">
            <strong>就医警示信号</strong>
            <p>${d.redFlags || c.care}</p>
          </div>
          <h2 style="margin-top:22px">参考资料与临床指南</h2>
          <div class="ref-list">
            ${(c.refs || [{ label: sourceName(c.url) + ' 英文原文', url: c.url }]).map(r => `
              <a href="${r.url}" target="_blank" rel="noopener noreferrer">
                <span>${r.label}</span>
                <span>↗</span>
              </a>
            `).join('')}
          </div>
        </section>
      </article>

      <aside class="detail-aside">
        <div class="aside-card">
          <h3>信息速览</h3>
          <div class="aside-kv"><small>所属解剖区域</small>${areaNames}</div>
          <div class="aside-kv"><small>典型疼痛位置</small>${c.spot}</div>
          ${c.phases?.length ? `<div class="aside-kv"><small>高发时机</small>${c.phases.join('、')}</div>` : ''}
          ${primaryArea ? `<a class="btn-secondary" href="#map" data-jump-area="${primaryArea}" style="margin-top:14px">在 3D 身体地图定位 ↗</a>` : ''}
        </div>

        <div class="aside-card">
          <h3>本页目录</h3>
          <div class="toc-list">
            ${toc.map(([secId, label]) => `<button data-scroll="${secId}">${label}</button>`).join('')}
          </div>
        </div>

        ${guideKey ? `
          <div class="aside-card">
            <h3>配套位置讲解</h3>
            <a class="guide-preview" style="margin-top:0" href="#watch/guide-${guideKey}">
              <img src="/media/guide-${guideKey}.jpg" alt="">
              <div>
                <small>21 秒解剖示意</small>
                <strong>${guides[guideKey][0]}</strong>
              </div>
              <i class="play-icon">▶</i>
            </a>
          </div>
        ` : ''}

        ${(!c.alert && c.videoIds?.length) ? `
          <div class="aside-card">
            <h3>温和基础示范</h3>
            <p style="font-size:12.5px;color:var(--subtle);margin-bottom:8px">仅适合症状平稳、无急症红旗时参考动作方向。</p>
            ${c.videoIds.slice(0, 2).map(vid => `
              <a class="video-row" style="margin-top:8px" href="#watch/${vid}">
                <img src="/media/${vid}.jpg" alt="">
                <div>
                  <small>${movies[vid][2]}</small>
                  <strong>${movies[vid][0]}</strong>
                </div>
                <i class="play-icon">▶</i>
              </a>
            `).join('')}
            ${['fai', 'psoas', 'hlab', 'gtp'].includes(c.id) ? '<a class="btn-secondary" href="/hip" style="margin-top:12px">进入髋部自测与跟练 ↗</a>' : ''}
          </div>
        ` : ''}
      </aside>
    </div>
  `;
}

function tile(id) {
  const g = id.startsWith('guide-');
  const [name, cue, duration] = g ? guides[id.slice(6)] : movies[id];
  return `
    <a class="tile ${g ? 'film' : ''}" href="#watch/${id}">
      <div class="tile-thumb">
        <img src="/media/${id}.jpg" loading="lazy" alt="">
      </div>
      <div class="tile-body">
        <div class="tile-kicker">
          <span>${g ? '▶ 位置讲解' : '▶ 动作示范'}</span>
          <span>${g ? '21 秒' : duration}</span>
        </div>
        <strong>${name}</strong>
        <small>${cue}</small>
      </div>
    </a>
  `;
}

function movieList(k) {
  return k ? (areaMovies[k] || regions[k].slice(3)) : Object.keys(movies);
}

function videos(k) {
  const shown = movieList(k);
  const external = hospital.map(([name, code, keys, org]) =>
    !k || keys.split(' ').includes(k)
      ? `<a href="https://www.youtube.com/watch?v=${code}" target="_blank" rel="noopener noreferrer"><small>${org}</small><strong>${name} ↗</strong></a>`
      : ''
  ).join('');
  const guideKeys = k ? (guides[k] ? [k] : []) : Object.keys(guides);

  bucket.innerHTML = `
    <div class="page-head">
      <div>
        <span class="kicker">6 段位置讲解 · 17 段动作示范 · 12 条医院真人参考</span>
        <h1>${k ? regions[k][0] + '视频库' : '视频与解剖讲解库'}</h1>
        <p>浏览前可先明确知识学习与实际跟练的边界：如处于急性肿痛、关节交锁、发麻或明显无力阶段，请仅观看示意，暂缓跟练。</p>
      </div>
      <select id="area" aria-label="按解剖部位筛选视频">${areaOptions()}</select>
    </div>

    ${guideKeys.length ? `
      <h2 class="section-heading">疼痛位置讲解</h2>
      <p class="section-sub">每段 21 秒，按章节对照同一关节最易混淆的三个位置线索。</p>
      <div class="tiles">${guideKeys.map(x => tile('guide-' + x)).join('')}</div>
    ` : ''}

    ${shown.length ? `
      <h2 class="section-heading">基础动作示范</h2>
      <p class="section-sub">按解剖部位整理的基础活动与控制示范，练习幅度应以自身无痛舒适为界。</p>
      <div class="tiles">${shown.map(tile).join('')}</div>
    ` : `<div class="callout callout-danger"><strong>该区域不安排自助跟练示范</strong><p>${regions[k][2]}</p></div>`}

    ${external ? `
      <h2 class="section-heading">医疗机构真人示范（外部链接）</h2>
      <p class="section-sub">来自牛津大学医院（OUH NHS）与巴斯皇家联合医院（RUH NHS）的公开康复示范，将在 YouTube 打开。</p>
      <div class="hosp">${external}</div>
    ` : ''}

    <div class="panel-related-links" style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line)">
      <a href="#videos">查看全部部位视频</a>
      <a href="#library/${k}">前往${k ? regions[k][0] : ''}运动损伤库 →</a>
    </div>
  `;
  $('area').value = k;
  $('area').onchange = () => { location.hash = $('area').value ? 'videos/' + $('area').value : 'videos'; };
}

function watch(id) {
  const g = id.startsWith('guide-');
  const k = g ? id.slice(6) : Object.keys(regions).find(key => movieList(key).includes(id));
  const data = g ? guides[k] : movies[id];
  const [name, cue, third, fourth] = data;
  const parts = g ? third.split(' ').map(byId).filter(Boolean) : [];
  const chapters = g ? fourth : [];

  bucket.innerHTML = `
    <div class="breadcrumbs">
      <a href="#videos">视频库</a>
      <span>/</span>
      <a href="#videos/${k}">${regions[k][0]}视频</a>
      <span>/</span>
      <span style="color:var(--fg-2)">${name}</span>
    </div>

    <div class="cinema ${g ? 'diagram' : ''}">
      <div class="player-shell">
        <video preload="metadata" aria-label="${name}" controls playsinline poster="/media/${id}.jpg"></video>
        <div class="caption-strip" id="captionStrip">
          ${g
            ? `<strong>0:00 · ${chapters[0].title}</strong><span>${chapters[0].note}</span>`
            : `<strong>动作要点</strong><span>${fourth || cue}</span>`}
        </div>
      </div>

      <div>
        <span class="kicker">${g ? '疼痛位置示意 · 21 秒' : '动作示范 · ' + third}</span>
        <h1 style="font-size:24px;margin-top:6px;line-height:1.3">${name}</h1>
        <p style="font-size:14px;margin-top:6px;color:var(--muted)">${cue}</p>

        ${g ? `
          <div class="section-label" style="margin-top:18px"><span>按章节跳转</span><small>点击切换对应位置</small></div>
          ${parts.map((c, i) => `
            <button class="chapter-btn" data-time="${i * 7}" aria-pressed="${i === 0}">
              <span>0:${['00', '07', '14'][i]}</span>
              <div>
                <div style="font-weight:600;color:var(--fg)">${c.name}</div>
                <div style="font-size:12px;color:var(--muted)">${c.spot}</div>
              </div>
            </button>
          `).join('')}
        ` : `
          <div class="info-block" style="margin-top:16px">
            <span class="kicker">执行说明</span>
            <p>${fourth || cue}</p>
            <p style="font-size:13px;color:var(--muted);margin-top:6px">${/^m/.test(id) ? '音频节拍：高音提示开始，低音提示平稳回位。' : '本片为无声动画，按画面节奏在舒适范围内活动。'}</p>
          </div>
        `}

        <div class="callout ${g ? 'callout-calm' : ''}" style="margin-top:16px">
          <strong>${g ? '仅需回忆痛点位置' : '安全提示'}</strong>
          <p>${g ? '无需在观看时刻意做诱发疼痛的动作验证位置；具体鉴别请结合下方完整损伤指南与专业查体。' : '如当前处于急性肿痛、关节交锁、神经麻刺或明显无力状态，请先仅浏览示范，暂缓实际跟练。'}</p>
        </div>

        <div class="panel-related-links">
          <a href="/media/${id}.mp4" target="_blank" rel="noopener noreferrer">直接打开 MP4 ↗</a>
          <a href="#library/${k}">查看${regions[k][0]}相关损伤 →</a>
        </div>
      </div>
    </div>

    ${g ? `
      <h2 class="section-heading">本片涉及的三类常见问题</h2>
      <p class="section-sub">点击任一条目可进入完整运动医学指南，或勾选加入横向对比。</p>
      <div id="cards">${parts.map(card).join('')}</div>
    ` : `
      <h2 class="section-heading">同部位其他基础示范</h2>
      <div class="tiles">${movieList(k).filter(x => x !== id).map(tile).join('')}</div>
    `}
  `;

  const v = bucket.querySelector('video');
  if (!v) return;
  const url = '/media/' + id + '.mp4';
  const controller = new AbortController();
  pendingMedia = controller;
  fetch(url, { signal: controller.signal })
    .then(response => {
      if (!response.ok) throw Error('Video unavailable');
      return response.blob();
    })
    .then(blob => {
      if (controller.signal.aborted) return;
      mediaURL = URL.createObjectURL(blob);
      v.src = mediaURL;
    })
    .catch(() => { if (!controller.signal.aborted) v.src = url; });

  v.onloadedmetadata = () => {
    if (v.dataset.seek) {
      v.currentTime = Number(v.dataset.seek);
      delete v.dataset.seek;
      v.play().catch(() => {});
    }
  };
  v.ontimeupdate = () => {
    if (!g) return;
    const idx = Math.min(2, Math.floor(v.currentTime / 7));
    bucket.querySelectorAll('[data-time]').forEach(b => b.setAttribute('aria-pressed', String(idx === +b.dataset.time / 7)));
    const strip = $('captionStrip');
    if (strip && chapters[idx]) {
      strip.innerHTML = `<strong>0:${['00', '07', '14'][idx]} · ${chapters[idx].title}</strong><span>${chapters[idx].note}</span>`;
    }
  };
  v.onplay = () => v.removeAttribute('poster');
}

function route() {
  const [page, key = '', segment] = location.hash.slice(1).split('/');
  const k = Object.hasOwn(regions, key) ? key : '';
  const isCondition = page === 'condition' && !!byId(key);
  const isVideo = page === 'watch' && (Object.hasOwn(movies, key) || (key.startsWith('guide-') && Object.hasOwn(guides, key.slice(6))));
  const tab = isVideo ? 'videos' : (isCondition || page === 'library') ? 'library' : page === 'videos' ? 'videos' : 'map';

  if (!$('map').hidden && tab !== 'map') lastY = scrollY;
  if (dlg && dlg.open) dlg.close();
  pendingMedia?.abort();
  bucket.querySelector('video')?.pause();
  if (mediaURL) { URL.revokeObjectURL(mediaURL); mediaURL = ''; }

  bucket.replaceChildren();
  bucket.hidden = tab === 'map';
  $('map').hidden = tab !== 'map';
  const inLines=page==='lines';
  if(tab!=='map')pauseTour();
  document.querySelectorAll('nav a').forEach(a => a.setAttribute('aria-current', (inLines?a.id==='linesLink':a.hash==='#'+tab) ? 'page' : 'false'));

  if (isCondition) conditionDetail(key);
  else if (isVideo) watch(key);
  else if (tab === 'library') library(k);
  else if (tab === 'videos') videos(k);
  else {
    if(line || inLines)lastY=0;
    atlasMode(inLines?key||'back':'',Number(segment));
  }

  if (typeof window.scrollTo === 'function') window.scrollTo(0, tab === 'map' ? lastY : 0);
}

if (bucket && bucket.addEventListener) {
  bucket.addEventListener('click', e => {
    const a = e.target.closest('a[data-jump-area]');
    if (a) {
      const targetArea = a.dataset.jumpArea;
      if (targetArea && regions[targetArea]) {
        choose(targetArea);
      }
      return;
    }

    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;

    if (d.scroll) {
      const el = $(d.scroll);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (d.time !== undefined) {
      const v = bucket.querySelector('video');
      if (!v) return;
      if (!v.readyState) { v.dataset.seek = d.time; return; }
      v.currentTime = +d.time;
      v.play().catch(() => {});
      return;
    }
    if (d.lift) {
      $('search').value = $('search').value === d.lift ? '' : d.lift;
      results();
      return;
    }
    if (d.reset !== undefined) {
      if ($('search')) $('search').value = '';
      if ($('area')) $('area').value = '';
      if ($('level')) $('level').value = '';
      results();
      return;
    }
    if (d.compareBatch) {
      openBatchCompare(d.compareBatch.split(',').filter(Boolean), d.compareArea || '');
      return;
    }
    if (d.clear !== undefined || d.pin || d.unpin) {
      const targetId = d.pin || d.unpin;
      if (d.clear !== undefined) compare = [];
      else if (d.unpin || compare.includes(targetId)) compare = compare.filter(id => id !== targetId);
      else if (compare.length < 3) compare.push(targetId);
      else {
        modal('最多同时对比 3 项', '<p>对比表已满 3 项。请先移除其中一项，再添加新的条目。</p>');
        return;
      }
      if (!$('selection')) {
        location.hash = 'library/' + (byId(targetId)?.areas[0] || '');
        return;
      }
      comparison();
      results();
      if (compare.length && $('selection').scrollIntoView) $('selection').scrollIntoView({ block: 'nearest' });
    }
  });
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) bucket.querySelector('video')?.pause();
  });
  route();
}
