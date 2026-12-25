// 髋部渐进式自测与本地训练记录（兼容既有 localStorage key: hip-first-zh-v1）
const $ = id => document.getElementById(id);
const names = ['扶稳左右重心转移', '扶稳浅蹲', '扶稳站姿髋外展', '小幅双腿臀桥'];
const key = 'hip-first-zh-v1';

let journal = [];
let persist = true;
let active = -1;

try {
  journal = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(journal)) journal = [];
  localStorage.setItem(key, JSON.stringify(journal));
} catch (e) {
  persist = false;
}

const day = d => [
  d.getFullYear(),
  String(d.getMonth() + 1).padStart(2, '0'),
  String(d.getDate()).padStart(2, '0')
].join('-');

function save() {
  journal = journal.slice(0, 24);
  if (persist) {
    try {
      localStorage.setItem(key, JSON.stringify(journal));
    } catch (e) {
      persist = false;
    }
  }
  render();
}

function stopmedia() {
  document.querySelectorAll('video').forEach(v => v.pause());
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopmedia();
});

function page(id) {
  stopmedia();
  ['home', 'out', 'session'].forEach(s => { $(s).hidden = s !== id; });
  if ($('history')) $('history').open = false;
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
}

function start() {
  const e = journal[0];
  if (e && e.date === day(new Date())) {
    message(
      '今天已经完成一次记录',
      '建议保留 24 小时观察窗口，待明早对比日常起身和步行的反应后再安排下一次训练。今日如需回顾动作，可直接在首页点击预览图观看。'
    );
    return;
  }
  if (e && e.am === 2 && !confirm('上一次的次晨反馈显示症状有加重。请确认当前已恢复平稳、步行无痛并准备减量后再开始。是否继续？')) return;
  if (e && !e.am && !confirm('上一次训练的次晨反馈尚未填写。请确认没有出现次晨加重且日常活动正常。是否继续？')) return;
  step(0);
}

function step(n, watch = false) {
  $('choices' + n).hidden = watch;
  $('watch' + n).hidden = !watch;
  page('session');
  active = n;
  for (let j = 0; j < 4; j++) $('v' + j).hidden = j !== n;
  const v = $('film' + n);
  if (v && v.readyState) v.currentTime = 0;
}

function reset() {
  active = -1;
  page('home');
}

function message(title, desc, extra = '') {
  page('out');
  active = -1;
  $('out').innerHTML = `
    <span class="kicker">本次评估建议</span>
    <h2 style="font-size:22px;margin-top:6px">${title}</h2>
    <p style="margin-top:10px;font-size:15px">${desc}</p>
    ${extra}
    <button class="btn-secondary" style="margin-top:16px" onclick="reset()">返回髋部首页</button>
  `;
}

function rest() {
  message(
    '建议暂缓自助评估与跟练',
    '若当前在平地步行或静息状态下已有疼痛或明显跛行，建议优先由运动医学科或物理治疗师线下查体，暂不通过深蹲测试痛点。如出现突发剧痛、无法承重、关节突然无法正常屈伸、髋部红热肿胀伴发热或新发明显无力，请及时就医。',
    '<div class="panel-related-links" style="margin-top:14px"><a href="/#condition/fai">阅读髋关节撞击科普 ↗</a><a href="/#library/hip">浏览髋部损伤库 ↗</a></div>'
  );
}

const pain = [
  '轻微重心转移即出现痛感，建议先暂停站姿负重练习。若日常步行同样伴痛、出现跛行或疼痛持续不缓解，请尽快面诊评估。',
  '今日建议暂停蹲起练习。待症状回落且步行平稳无痛后，下次可先从温和半幅双腿臀桥 2–3 次尝试（若仰卧屈膝即感挤压痛也请停止）。浅蹲反复出现夹痛时建议预约专科评估。',
  '今日建议在此结束。待不适平复后，可先保留已平稳通过的重心转移练习，暂不进行单腿外抬。建议记下疼痛出现在患侧腿抬起时，还是患侧腿撑地承重时，方便面诊沟通。',
  '今日建议在此结束。若后续仰卧屈膝位完全舒适无痛，可先尝试轻柔收紧臀肌保持 3 秒再放松（做 3 次、暂不抬起骨盆）；若这样依然诱发疼痛，建议直接咨询康复科或运动医学科。'
];

const unsteady = [
  '下次可选择更稳固的台面、保持双脚平稳着地并进一步缩小平移幅度；若仍明显站立不稳，建议先完成线下评估。',
  '下次可将浅蹲幅度减半并保持双手稳扶支撑面；若依然出现重心偏斜或下肢发软，建议优先就医评估。',
  '下次可保持双手扶稳，先让移动侧脚尖轻贴地面向外小幅滑动再收回，暂不将腿抬离地面。',
  '下次可先保持双脚对称踩地、轻柔激活臀肌而不抬离骨盆；若腰部感到代偿不适请停止。'
];

function respond(k) {
  const i = active;
  if (i < 0) return;
  if (k === 0 && i < 3) {
    step(i + 1);
    return;
  }
  journal.unshift({ date: day(new Date()), i, k, am: 0 });
  save();

  const extra = '<div class="callout callout-calm" style="margin-top:14px"><strong>次晨观察提示</strong><p>明早请在下方「本地训练记录与次晨反应追踪」中对比日常起身与平地步行的状态，无需刻意坐低凳测试痛点。</p></div>';
  if (k === 0) {
    message(
      '本轮低负荷练习已完成',
      '今日训练量已足够，暂无需追加深蹲或外部负重。若明早起身与步行状态和训练前保持一致，可至少间隔一天再重复同一组量；连续两次平稳无痛后，可参考下方渐进路线图。',
      extra
    );
  } else if (k === 1) {
    message(
      '建议本轮先停在这里',
      unsteady[i] + ' 今日无需继续推进，待状态平稳后再试。如伴随突发明显无力、腿打软或关节突然无法正常屈伸，请及时就医。',
      extra
    );
  } else {
    message(
      '建议停止当前动作，避免反复试痛',
      pain[i] + ' 反复出现的深部夹痛建议预约运动医学科评估；若出现关节突然无法正常屈伸、突发剧痛、无法承重或新发无力，请及时就医。',
      extra
    );
  }
}

function aman(j, k) {
  if (!journal[j] || journal[j].date >= day(new Date())) return;
  journal[j].am = k;
  save();
}

function render() {
  if ($('privacy')) {
    $('privacy').textContent = persist
      ? '本设备最多保留最近 24 条记录，数据仅保存在当前浏览器本地，不会上传。更换设备或清理浏览器缓存后记录将一并清除。'
      : '当前浏览器环境不支持持久化存储，如需留存记录请在关闭页面前截图保存。';
  }
  const log = $('logs');
  if (!log) return;
  log.replaceChildren();

  if (!journal.length) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.style.fontSize = '13.5px';
    empty.textContent = '暂无本地记录。完成一轮练习或中途标记不适后，系统会自动记入此处。';
    log.appendChild(empty);
  }

  journal.forEach((e, j) => {
    const el = document.createElement('div');
    el.className = 'log-item';

    const hd = document.createElement('strong');
    hd.textContent = String(e.date) + ' · ' + (e.k === 0 ? '全程平稳无痛' : names[e.i] + (e.k === 1 ? ' · 发虚或吃力' : ' · 夹痛或卡顿'));
    el.appendChild(hd);

    const p = document.createElement('div');
    p.className = 'muted';
    p.textContent = e.am === 2
      ? '次晨反馈：较平时加重。建议暂休，待恢复平稳后减量；若持续或反复加重请面诊。'
      : e.am === 1
        ? (e.k === 0 ? '次晨反馈：如常或更轻松。至少隔一天可重复同量。' : '次晨反馈：如常。下次仍建议按当时提示退一步减幅。')
        : e.date === day(new Date())
          ? '请于明早回到此处，记录日常起身与步行的对比状态。'
          : '与训练前相比，次日早晨的髋部状态如何？';
    el.appendChild(p);

    if (e.date < day(new Date())) {
      const r = document.createElement('div');
      r.className = 'hip-row';
      ['如常或更轻松', '较平时加重'].forEach((s, h) => {
        const b = document.createElement('button');
        b.className = e.am === h + 1 ? 'btn-primary' : 'btn-secondary';
        b.style.marginTop = '8px';
        b.textContent = (e.am === h + 1 ? '✓ ' : '') + s;
        b.onclick = () => aman(j, h + 1);
        r.appendChild(b);
      });
      el.appendChild(r);
    }
    log.appendChild(el);
  });

  const e = journal[0];
  if ($('notice')) {
    $('notice').innerHTML = !e
      ? ''
      : e.am === 2
        ? '<div class="callout callout-danger"><strong>上次次晨反馈有加重</strong><p>在日常活动完全恢复平稳前建议暂停练习；若持续或反复出现，请尽快面诊评估。</p></div>'
        : e.date === day(new Date())
          ? '<div class="callout callout-calm"><strong>今日已完成记录</strong><p>建议留到明早观察次晨反应，今日无需重复跟练，可直接通过下方预览图回顾动作。</p></div>'
          : e.k !== 0
            ? '<div class="callout"><strong>上次中途停止提示</strong><p>' + (e.k === 1 ? unsteady[e.i] : pain[e.i]) + '</p></div>'
            : !e.am
              ? '<div class="callout callout-calm"><strong>待补充次晨反馈</strong><p>请先展开下方「本地训练记录与次晨反应追踪」核对次晨状态，再决定是否继续。</p></div>'
              : '';
  }
}

function wipe() {
  if (confirm('确定清除当前浏览器中保存的全部髋部训练记录吗？')) {
    journal = [];
    save();
  }
}

render();
