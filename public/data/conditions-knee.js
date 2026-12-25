// 大腿与膝关节运动损伤（共 16 条）
// 本内容仅作运动医学科普与鉴别线索参考，不替代临床查体与诊断。

const conditionsKnee = [
  {
    id: 'ham',
    areas: ['ham', 'glute'],
    subRegions: ['大腿后侧中段肌腹', '坐骨下方臀腿交界'],
    name: '腘绳肌急性拉伤',
    en: 'Acute Hamstring Strain',
    also: '股二头肌拉伤 大腿后侧拉伤 冲刺拉伤',
    spot: '大腿后侧中段肌腹或肌腱移行部',
    lifts: '冲刺 跑步 硬拉 罗马尼亚硬拉 腿弯举',
    phases: ['推起/发力启动', '下放/离心底部'],
    alert: false,
    severity: 'manage',
    clues: '全力冲刺跨步着地前或大重量罗马尼亚硬拉离心下放时，大腿后侧突然锐痛拉裂感，随后步态受限、屈膝或弯腰牵拉痛，数日内可能出现瘀青。',
    care: '当次立即停止训练，切勿强行拉伸或重压按摩急性伤处；若近臀坐骨处突闻弹响、大片瘀青或完全无法伸髋承重，应当日就医排查近端肌腱撕脱。',
    detail: {
      what: '腘绳肌拉伤是田径、球类与力量训练中最常见且复发率较高的肌肉损伤，最常累及股二头肌长头（高速冲刺型）或半膜肌近端（大幅屈髋拉伸型）。',
      anatomy: '由大腿后侧的股二头肌、半腱肌与半膜肌构成，跨越髋膝双关节，在冲刺摆腿末期承受极高离心制动负荷。',
      whyGym: '热身不足即全力冲刺、疲劳状态下强行加量、离心力量相对薄弱，或大重量罗马尼亚硬拉下放失控。',
      symptoms: '明确瞬间突发拉痛，局部按压敏感，迈大步或主动屈膝发力时加重；II 度以上拉伤常在 24–72 小时内于大腿后侧或膝后下方浮现瘀青。',
      triggers: '冲刺加速跑、踢腿、大重量罗马尼亚硬拉离心底部、俯卧腿弯举疲劳组。',
      differentials: [
        { id: 'hight', note: '近端腘绳肌腱病多为慢性渐进起病且痛点紧贴坐骨下缘；急性拉伤有清晰发作时刻，多位于中段肌腹。' },
        { id: 'sci', note: '坐骨神经痛表现为沿腿向下的过电或烧灼感，通常无明确肌肉拉裂瞬间与局部瘀青。' }
      ],
      selfCheck: '观察能否在无明显跛行下短距平地步行，并留意未来 48 小时是否出现大片瘀青或近臀凹陷；急性期切勿反复直腿弯腰测试拉伸度。',
      trainingMod: '伤后前 3–5 天相对保护（避免跛行硬走与任何拉伸），在无明显痛感前提下及早开展极轻负荷的等长激活与平滑步态恢复。',
      alternatives: [
        '急性痛平稳后，先保留上肢及温和坐姿核心训练',
        '早期康复采用温和仰卧屈膝脚跟轻压垫面（低角度等长激活）'
      ],
      rehab: [
        {
          stage: '阶段一 · 保护与早期温和等长（第 1 周）',
          focus: '无痛步态步行、仰卧微屈膝双腿臀桥与低力度脚跟压垫等长收缩，避免过度牵拉伤处。',
          criteria: '日常步行完全无跛行，轻力度等长屈膝无刺痛。'
        },
        {
          stage: '阶段二 · 渐进动态与拉长位离心强化（第 2–4 周）',
          focus: '双腿过渡至单腿滑盘伸腿、可控轻重量罗马尼亚硬拉（逐步加深幅度）、仰卧单腿臀桥与受控北欧挺（Nordic Hamstring，早期用弹力带减重）。',
          criteria: '中等负荷拉长位离心训练流畅，双侧肌力接近。'
        },
        {
          stage: '阶段三 · 阶梯式跑速回归（第 4 周后）',
          focus: '由匀速慢跑 → 70% → 85% → 95% 直线加速逐步推进，最后恢复全力冲刺与变向，避免跳级复出导致高复发。',
          criteria: '连续 2 次高速度跑动及离心力量训练后次晨无紧痛。'
        }
      ],
      returnToTrain: '轻度（I 度）拉伤常需 2–3 周，中度（II 度）拉伤通常需 4–8 周系统离心重建后方可安全重返全力冲刺与大重量硬拉。',
      redFlags: '坐骨下方突发清晰弹响、大片瘀青迅速扩散、局部触及明显凹陷或完全无法正常步行，需当日就医排除近端总肌腱撕脱。'
    },
    refs: [
      { label: 'JOSPT 2022 腘绳肌损伤临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/35232257/' },
      { label: 'Cleveland Clinic · Hamstring Injury', url: 'https://my.clevelandclinic.org/health/diseases/17039-hamstring-injury' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/35232257/',
    videoIds: ['slide', 'm5']
  },
  {
    id: 'quad',
    areas: ['quad'],
    subRegions: ['大腿前侧中段肌腹', '大腿上端近髋前'],
    name: '股四头肌拉伤',
    en: 'Quadriceps Strain',
    also: '股直肌拉伤 大腿前侧拉伤',
    spot: '大腿前侧中段或偏上段肌腹',
    lifts: '冲刺 深蹲 腿屈伸 踢腿 跳跃',
    phases: ['推起/发力启动', '下放/离心底部'],
    alert: false,
    severity: 'manage',
    clues: '踢腿、冲刺减速或大重量深蹲起立瞬间大腿前侧拉扯痛，随后主动伸直膝盖或大幅屈膝牵拉时局部疼痛明显。',
    care: '立即停止冲刺、跳跃与大重量伸膝训练；若突发断裂感、迅速明显肿胀瘀青或无法主动伸直膝盖，需立即就医排查肌腱撕裂或撕脱。',
    detail: {
      what: '股四头肌拉伤最常发生于跨髋膝双关节的股直肌（Rectus Femoris），多由爆发踢腿或高速减速离心制动诱发。',
      anatomy: '股四头肌由股直肌、股外侧肌、股内侧肌与股中间肌构成，其中股直肌兼顾屈髋与伸膝，是最易拉伤的一束。',
      whyGym: '球类大力射门、冲刺急停减速、大重量坐姿腿屈伸或深蹲底部失控。',
      symptoms: '大腿前侧明确局限压痛，伸膝发力或屈膝超过 90° 时牵拉痛明显；中重度拉伤可伴局部肿胀、瘀青与上楼无力。',
      triggers: '冲刺减速、踢球、大重量腿屈伸、深蹲与保加利亚分腿蹲。',
      differentials: [
        { id: 'qt', note: '股四头肌腱撕裂痛点紧贴髌骨正上方，常伴明显凹陷与完全不能主动伸直小腿。' },
        { id: 'fas', note: '股四头肌挫伤（“死腿”）源于直接外力撞击，深部血肿风险需警惕骨化性肌炎。' }
      ],
      selfCheck: '确认坐姿下仍可平缓主动抬起小腿伸膝、平地慢走无明显打软腿；急性期避免把脚跟拼命拉向臀部做极限拉伸。',
      trainingMod: '急性前 3–5 天避开深屈膝与爆发跑跳，采用温和坐姿无负重伸膝与仰卧滑跟维持关节活动度。',
      alternatives: [
        '上肢训练、仰卧双腿臀桥与温和仰卧滑跟'
      ],
      rehab: [
        {
          stage: '阶段一 · 恢复无痛屈伸与等长激活',
          focus: '仰卧滑跟逐步恢复舒适屈膝角度，坐姿温和等长伸膝激活股四头肌。',
          criteria: '日常平地行走与上下楼梯无痛，屈膝角度接近健侧。'
        },
        {
          stage: '阶段二 · 渐进复合下肢承重',
          focus: '从扶稳浅蹲、箱式深蹲、温和腿举过渡到可控分腿蹲与慢速腿屈伸。',
          criteria: '双侧伸膝力量接近，慢跑与轻度加速无拉痛。'
        }
      ],
      returnToTrain: '轻度拉伤一般 2–3 周恢复，中度拉伤常需 4–6 周以上系统强化后再回归冲刺、踢腿与大重量深蹲。',
      redFlags: '无法主动伸直小腿、大腿前侧迅速显著肿胀僵硬、大片瘀青或触摸到明显肌肉断层凹陷，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Quadriceps Muscles & Strain', url: 'https://my.clevelandclinic.org/health/body/22816-quad-muscles' },
      { label: 'NHS Inform · Thigh Exercises & Self-Care', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-thigh-problems' }
    ],
    url: 'https://my.clevelandclinic.org/health/body/22816-quad-muscles',
    videoIds: ['slide', 'extend']
  },
  {
    id: 'fas',
    areas: ['quad', 'arm', 'calf'],
    subRegions: ['大腿前侧中段肌腹', '上臂前侧（二头肌区）', '小腿肚上段（腓肠肌）'],
    name: '肌肉钝挫伤与深部血肿',
    en: 'Muscle Contusion (Charley Horse / Corked Thigh)',
    also: '撞伤 磕伤 顶伤 铁膝撞击',
    spot: '直接受撞击部位的肌腹深处',
    lifts: '球类 碰撞 器械磕碰 搏击',
    phases: ['外伤撞击瞬间'],
    alert: true,
    severity: 'assess',
    clues: '被膝盖、杠铃杆或硬物直接重击后，局部迅速深部肿痛、僵硬、屈伸受限或出现瘀青；仅凭表皮颜色深浅不能判断深部出血量。',
    care: '伤后切勿暴力揉搓、热敷或用筋膜枪击打新伤（可能加重出血并增加异位骨化风险）；若剧痛持续加剧、肢体异常紧硬发麻或远端发凉，请立即急诊排查骨筋膜室综合征。',
    detail: {
      what: '肌肉挫伤（Muscle Contusion）是钝性外力将肌腹直接压向下方骨骼造成的深部肌纤维压碎与微血管出血。若早期处理不当（如强力推拿、热敷），重度股四头肌挫伤可能并发骨化性肌炎（肌腹内异常钙化）。',
      anatomy: '最常见于直接暴露、下方紧贴粗大骨骼的股四头肌前外侧与小腿肌腹。',
      whyGym: '球类对抗中被对手膝盖重顶大腿、低扫踢撞击，或大重量硬拉/奥举杠铃失控砸撞大腿前侧。',
      symptoms: '伤处深部胀痛、发硬，膝盖（或相邻关节）主动弯曲角度明显缩小；表皮瘀青可能在 1–3 天后才逐步显现。',
      triggers: '直接钝性撞击。',
      differentials: [
        { id: 'comp', note: '若撞击后疼痛不成比例地剧烈升级、整个肌隔像石头般紧绷、伴远端麻木发白，需紧急排除急性骨筋膜室综合征。' },
        { id: 'quad', note: '肌肉拉伤源于主动拉伸/发力撕裂而非外物直接撞击。' }
      ],
      selfCheck: '观察肢体张力与远端脚趾/手指的温觉及活动是否正常；切勿对刚撞伤的肌肉进行推拿、拔罐或热敷。',
      trainingMod: '伤后 48–72 小时以温和冰敷、弹性适度加压与相对保护为主；避免任何刺激血肿的撞击、大重量训练和按摩。待肿胀稳定后在无痛区间轻缓恢复关节屈伸。',
      alternatives: [
        '待急性期肿胀回落，可从温和仰卧滑跟恢复屈膝角度起步'
      ],
      rehab: [
        {
          stage: '保护与早期无痛屈曲恢复',
          focus: '避免揉搓热敷，急性期后轻缓恢复屈膝活动度（避免强力硬压），待步态正常与屈膝接近对称后再渐进恢复力量训练。',
          criteria: '深部硬结软化、屈伸基本恢复且日常无痛。'
        }
      ],
      returnToTrain: '轻度挫伤常在 1–2 周恢复；重度大腿挫伤（初期屈膝小于 90°）常需 4–6 周以上，若数周后局部仍持续僵硬发硬伴活动倒退，需就医拍片排查骨化性肌炎。',
      redFlags: '伤后疼痛持续剧烈攀升且止痛无效、肢体异常肿胀绷硬、伴远端皮肤苍白发凉或麻木，请立即急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Muscle Contusion', url: 'https://my.clevelandclinic.org/health/diseases/25005-muscle-contusion' },
      { label: 'AAOS OrthoInfo · Muscle Contusion (Bruise)', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/muscle-contusion-bruise/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/25005-muscle-contusion',
    videoIds: []
  },
  {
    id: 'pf',
    areas: ['knee'],
    subRegions: ['髌骨周围或后方'],
    name: '髌股疼痛综合征（PFPS）',
    en: 'Patellofemoral Pain Syndrome (PFPS)',
    also: '跑步膝 膝前痛 髌骨软化症 髌骨周围痛',
    spot: '髌骨周围或正后方，痛点往往较弥散',
    lifts: '深蹲 下楼 跑步 箭步蹲 骑行 腿举',
    phases: ['下放/离心底部', '推起/发力启动', '久坐起身或下楼梯时'],
    alert: false,
    severity: 'manage',
    clues: '深蹲起立、下楼梯、下坡跑或久坐电影院后起身时，膝盖骨周围或后方一圈隐痛发酸，通常难以用单指点出唯一痛点，有时伴无痛摩擦沙沙声。',
    care: '先适度缩减诱发疼痛的深蹲深度、跑量或下坡训练，重点通过髋部外展外旋肌与股四头肌联合强化提升膝关节承重能力；若外伤后存在固定骨点痛或明显积液，应先评估。',
    detail: {
      what: '髌股疼痛综合征（Patellofemoral Pain Syndrome，简称 PFPS）是运动与健身人群中最常见的膝前痛原因。它源于髌骨（膝盖骨）与股骨滑车之间在屈膝承重时承受的关节反应力超过了当前软骨下骨与滑膜的耐受阈值。',
      anatomy: '涉及髌骨、股骨滑车关节面、髌周支持带与髌下脂肪垫，其受力轨迹高度受股四头肌平衡、臀中肌/臀大肌控制及足踝对线影响。',
      whyGym: '深蹲/箭步蹲容量或频率骤增、跑步里程短期跳升、下蹲时膝盖持续明显内扣（动态膝外翻）伴股四头肌与臀肌耐力不足，以及长期久坐屈膝后突然大负荷训练。',
      symptoms: '典型呈膝前弥散性钝痛（患者常习惯用手掌罩住整个膝盖示意），下楼比上楼更痛、深蹲起立和久坐超过 30 分钟后伸膝起身时酸痛明显；关节本身通常不明显肿大积液。',
      triggers: '深蹲、保加利亚分腿蹲、大角度腿屈伸、跑步（尤其下坡）、骑行低坐垫重齿比与爬楼梯。',
      differentials: [
        { id: 'pat', note: '髌腱病痛点非常局限，能用单指精准点在髌骨正下缘，且跳跃落地等高储能动作最敏感。' },
        { id: 'qt_tend', note: '股四头肌腱病痛点精准在髌骨正上缘肌腱处。' },
        { id: 'men', note: '半月板损伤痛点多在膝内或外侧关节缝，常伴旋转扭伤史、关节积液或机械卡顿。' }
      ],
      selfCheck: '在镜前缓慢徒手浅蹲，观察膝盖是否明显向内塌陷，同时留意下楼痛与久坐起身痛是否典型；注意无痛的膝盖弹响或轻微摩擦音在健康人群中也很常见，无需恐慌。',
      trainingMod: '依据 JOSPT 2019 临床实践指南，治疗核心是“负荷管理 + 髋膝联合肌力训练”，而非完全静养：先将深蹲深度暂限在无痛或微痛范围（如高箱深蹲），降低跑步总里程 20%–40% 并避开陡下坡，调高动感单车坐垫高度。',
      alternatives: [
        '高箱深蹲与垂直胫骨角度的箱式后撤弓步（大幅降低髌股压缩力）',
        '髋主导后链训练：罗马尼亚硬拉、双腿臀桥、臀推',
        '站姿髋外展、侧步走与短弧（最后 30°–45°）坐姿温和伸膝'
      ],
      rehab: [
        {
          stage: '阶段一 · 降激惹与髋膝低痛激活',
          focus: '靠墙静蹲（浅角度 30°–45° 无痛等长保持 30–45 秒）、站姿扶稳髋外展与双腿臀桥，先强化臀肌以改善下肢动态对线。',
          criteria: '日常下楼梯与久坐起身疼痛明显减轻（≤2/10）。'
        },
        {
          stage: '阶段二 · 髋膝联合渐进抗阻（JOSPT 核心推荐）',
          focus: '高箱深蹲、可控台阶缓慢下放（Step-down，重点控制膝盖对准第二脚趾不内扣）、分腿蹲与坐姿受控腿屈伸，逐周渐进加负荷。',
          criteria: '连续 2 周完成中等负荷髋膝强化且次晨无膝前僵酸反弹。'
        },
        {
          stage: '阶段三 · 逐步加深蹲幅与恢复跑量',
          focus: '每次仅增加深度、重量或跑量中的一项，保持 48 小时恢复观察窗口。',
          criteria: '常规深度深蹲、跑步及下楼梯均无明显疼痛。'
        }
      ],
      returnToTrain: '大多数 PFPS 通过 6–12 周规律的髋膝联合强化和负荷调整即可明显改善并回归全幅深蹲与跑步；日常注意避免训练量单周跳升过快。',
      redFlags: '明确外伤后突发疼痛、膝关节明显肿胀积液、关节突然卡顿无法伸直、反复打软腿不稳，或夜间持续静息痛，应及时至运动医学科排查关节内结构损伤。'
    },
    refs: [
      { label: 'JOSPT 2019 髌股疼痛综合征临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/31475628/' },
      { label: 'Cleveland Clinic · Patellofemoral Pain Syndrome', url: 'https://my.clevelandclinic.org/health/diseases/17914-patellofemoral-pain-syndrome-pfps' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/31475628/',
    videoIds: ['extend', 'm4', 'm5']
  },
  {
    id: 'pat',
    areas: ['knee'],
    subRegions: ['髌骨下方（髌腱）'],
    name: '髌腱病（跳跃膝）',
    en: 'Patellar Tendinopathy (Jumper’s Knee)',
    also: '髌腱炎 髌韧带痛 跳跃膝 髌骨下缘痛',
    spot: '髌骨正下缘（下极）至胫骨粗隆之间的一小片局限区域',
    lifts: '跳跃 深蹲 腿举 跑步 篮球 排球',
    phases: ['下放/离心底部', '推起/发力启动', '起跳落地缓冲瞬间'],
    alert: false,
    severity: 'manage',
    clues: '起跳落地、急停变向或大重量深蹲时，髌骨正下方出现能用单指精准指出的痛点；典型表现为热身后痛感暂时减轻，但训练结束冷却后及次晨明显发僵疼痛。',
    care: '先缩减高冲击跳跃落地与诱发刺痛的重蹲，不要盲目完全静养数月（肌腱需要渐进可控负荷重建）；若突发断裂感或完全不能伸直小腿，立即急诊。',
    detail: {
      what: '髌腱病（Patellar Tendinopathy）是连接髌骨下极与胫骨粗隆的粗大髌腱因反复高频“储能—释放”负荷超载引起的胶原微结构改变与负荷相关性疼痛。现代运动医学强调其本质是负荷耐受失衡，治疗核心在于分阶段渐进机械加载（Load Management）。',
      anatomy: '主要累及髌腱近端深层纤维附着于髌骨下极处。',
      whyGym: '篮球/排球高频起跳落地、跳箱与双摇跳绳骤增，以及大重量高频深蹲、过膝深度前蹲（ATG）在短期内负荷递增过快、恢复不足。',
      symptoms: '两大特征高度提示髌腱病：① 痛点极其局限在髌骨下极，可用一根手指点出；② 呈现明确“负荷依赖性”与“热身现象”——跳得越高、蹲得越深越痛，但热身后痛感短暂变轻，次日早晨下楼起步明显发僵痛。',
      triggers: '连续起跳落地、跳箱、急停变向、大重量前蹲/全深度深蹲与大重量腿屈伸。',
      differentials: [
        { id: 'pf', note: '髌股疼痛范围较散且久坐后起身酸痛更突出；髌腱病痛点极精准且对跳跃落地负荷高度敏感。' },
        { id: 'qt_tend', note: '股四头肌腱病痛点位于髌骨正上方，而非髌骨下方。' }
      ],
      selfCheck: '观察次日早晨下楼梯或轻做一次单腿浅蹲（不超过 30°–45°）时的髌骨下极痛感评分（0–10），以此作为 24 小时负荷耐受监控指标（而非反复高跳试痛）。',
      trainingMod: '依据 Malliaras / Cook 等 JOSPT 经典髌腱病负荷管理方案：第一阶段先停掉高储能冲击（跳箱、篮球对抗、冲刺变向），用慢速重阻力量训练替代快速爆发动作；允许训练中轻度可控不适（≤3/10），核心红线是“次晨 24 小时痛感不得比平时更糟”。',
      alternatives: [
        '中角度（约 60° 屈膝）腿屈伸机等长保持或西班牙深蹲（Spanish Squat，弹力带兜膝后垂直躯干等长保持）',
        '慢速腿举与可控浅中幅高箱深蹲',
        '后链臀腿与上肢训练照常保持'
      ],
      rehab: [
        {
          stage: '阶段一 · 等长镇痛（高敏感期）',
          focus: '60° 屈膝腿屈伸机中重阻等长保持或西班牙深蹲等长保持（每组 30–45 秒，4–5 组，组间休 2 分钟），帮助减轻急性痛感并维持股四头肌募集。',
          criteria: '日常上下楼及等长练习痛感平稳（≤2–3/10），次晨无加重。'
        },
        {
          stage: '阶段二 · 慢速重阻重建（HSR，每周 2–3 次）',
          focus: '慢速（3 秒下、3 秒上）腿举、高脚杯/杠铃深蹲及斜板单腿离心蹲（逐步从双腿过渡至单腿），隔天安排，给肌腱 48 小时胶原适应窗口。',
          criteria: '双侧股四头肌力量接近对称，大中负荷慢蹲次晨反应平稳。'
        },
        {
          stage: '阶段三 · 重建储能—释放与回归专项',
          focus: '由双脚低跳、弓步跳逐步过渡至单脚落地、急停变向与球类对抗，每周仅安排 2 次储能冲击并严格监控次晨反应。',
          criteria: '高冲击动作后 24 小时髌骨下极无明显僵痛反弹。'
        }
      ],
      returnToTrain: '髌腱胶原重塑周期较长（常需 12 周以上系统渐进加载）。完全静养虽能暂时不痛，但一恢复跳跃往往立刻复发，务必走完“等长 → 慢速重阻 → 储能跳”三阶阶梯。',
      redFlags: '起跳或深蹲中突发断裂感与弹响、髌骨明显向上移位、无法主动伸直小腿（急诊排查髌腱断裂），或青少年胫骨结节处明显隆起骨痛（排查 Osgood-Schlatter 胫骨结节骨骺炎）。'
    },
    refs: [
      { label: 'JOSPT · Patellar Tendinopathy Load Management (Malliaras/Cook, PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/26390269/' },
      { label: 'Cleveland Clinic · Patellar Tendonitis', url: 'https://my.clevelandclinic.org/health/diseases/patellar-tendonitis-jumpers-knee' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/26390269/',
    videoIds: ['extend', 'slide']
  },
  {
    id: 'qt_tend',
    areas: ['knee', 'quad'],
    subRegions: ['髌骨上方（股四头肌腱）'],
    name: '股四头肌腱病',
    en: 'Quadriceps Tendinopathy',
    also: '股四头肌腱炎 髌骨上缘痛 深蹲膝上痛',
    spot: '髌骨正上缘肌腱止点处',
    lifts: '深蹲 腿举 哈克深蹲 奥举 跳跃',
    phases: ['下放/离心底部', '推起/发力启动'],
    alert: false,
    severity: 'manage',
    clues: '全深度深蹲、前蹲、哈克深蹲或大重量腿举底部启动时，髌骨正上方边缘出现精准局限酸痛，热身后稍缓但练后及次晨屈膝发紧。',
    care: '先避开极深屈膝底部反弹与高容量冲刺跳跃，遵循与髌腱病相似的等长与慢速重阻阶梯康复；若突发断裂感与伸膝不能，立即急诊。',
    detail: {
      what: '股四头肌腱病（Quadriceps Tendinopathy）是股四头肌总肌腱在附着于髌骨上缘处发生的负荷过载性肌腱病，在高频进行全深度前蹲、高杠深蹲与奥林匹克举重的人群中尤其常见。',
      anatomy: '四束股四头肌汇聚成宽厚的多层股四头肌腱，附着于髌骨上极，在膝关节深屈（>90°–110°）时承受极高拉张与绕滑车压缩应力。',
      whyGym: '全深度深蹲底部快速“弹底”借力、高频大重量哈克深蹲/腿举与短期内下肢总容量突增。',
      symptoms: '患者能明确单指点出髌骨正上方边缘压痛，深蹲越深、启动越快痛感越明显，次晨起蹲或上台阶发紧酸痛。',
      triggers: '深幅前蹲/高杠深蹲、哈克深蹲、大重量腿举、跳箱与排球起跳。',
      differentials: [
        { id: 'pat', note: '髌腱病在髌骨正下缘，股四头肌腱病在髌骨正上缘，两者位置隔着髌骨一上一下。' },
        { id: 'qt', note: '股四头肌腱撕裂为急性外伤或重负荷突断，伴膝上方明显凹陷和主动伸膝丧失。' }
      ],
      selfCheck: '观察痛点是否精准位于髌骨正上缘，并记录深蹲至平行与深蹲至全底的痛感分界角度。',
      trainingMod: '暂停深蹲底部弹震与极限屈膝角度的哈克深蹲/腿举；先将蹲深控制在无痛或微痛的平行以上高箱深度，并放慢离心节奏（取消弹底）。',
      alternatives: [
        '中角度（60°）腿屈伸等长保持或温和靠墙静蹲',
        '高箱慢速受控深蹲与臀主导罗马尼亚硬拉',
        '慢速重阻中幅腿举（不折到最底）'
      ],
      rehab: [
        {
          stage: '阶段一 · 降激惹与等长控制',
          focus: '60° 屈膝温和等长腿屈伸保持（30–45 秒 × 4 组），配合臀中肌与核心稳定练习，严控次晨反应不加重。',
          criteria: '日常上下楼及中角度蹲坐无明显上缘痛。'
        },
        {
          stage: '阶段二 · 慢速重阻渐进（HSR）',
          focus: '慢速受控中幅腿举、分腿蹲与高箱深蹲（3 秒下、3 秒上，每周 2–3 次），逐步增加重量并循序加深屈膝角度。',
          criteria: '中等重量受控全幅深蹲次晨无压痛反弹。'
        }
      ],
      returnToTrain: '待全幅慢速受控深蹲连续 2–3 周平稳无次晨加重后，再谨慎恢复爆发力训练、底部停顿蹲或高容量腿日。',
      redFlags: '屈膝承重时突发断裂声、膝上方迅速肿胀或摸到凹陷、无法主动伸直小腿，请立即急诊排查股四头肌腱断裂。'
    },
    refs: [
      { label: 'JOSPT · Lower Limb Tendinopathy Load Management Principles (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/26390269/' },
      { label: 'NHS · Tendonitis Overview & Care', url: 'https://www.nhs.uk/conditions/tendonitis/' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/26390269/',
    videoIds: ['extend', 'slide']
  },
  {
    id: 'kbu',
    areas: ['knee'],
    subRegions: ['髌骨周围或后方'],
    name: '髌前滑囊炎',
    en: 'Prepatellar Bursitis',
    also: '膝前软包 跪姿膝盖肿 髌骨表面积液',
    spot: '膝盖骨（髌骨）正前方皮下表面',
    lifts: '跪姿 碰撞 摔伤 骑行',
    phases: ['跪压膝盖或屈膝皮肤绷紧时'],
    alert: false,
    severity: 'manage',
    clues: '长时间跪地训练、摔倒磕碰膝盖骨正面后，髌骨正前方皮肤下鼓起柔软囊性肿包，通常不涉及膝关节深处积液，但若皮肤有擦伤破口需高度警惕细菌感染。',
    care: '立即停止跪姿压迫，切勿揉搓或自行放液；若表面红肿发烫、压痛剧烈、有伤口渗液或伴发烧，需当日就医排除化脓性滑囊炎。',
    detail: {
      what: '髌前滑囊炎（Prepatellar Bursitis）是位于髌骨正前方皮下浅层滑囊因直接磕碰、反复跪压摩擦或细菌感染引发的渗出肿胀。',
      anatomy: '髌前皮下滑囊位于髌骨骨面与表皮之间，位于膝关节腔之外。',
      whyGym: '在硬地上反复做跪姿健腹轮、跪姿绳索卷腹、摔跤/柔术跪摔或磕碰硬物。',
      symptoms: '髌骨正面出现柔软隆起，屈膝时因皮肤绷紧而觉发胀，一般行走承重无深部不稳感；感染性滑囊炎则呈明显红、肿、热、剧痛。',
      triggers: '硬地跪姿训练（健腹轮、跪姿卷腹）、摔倒磕碰膝前。',
      differentials: [
        { id: 'men', note: '半月板或韧带损伤引起的是整个膝关节深处积液（浮髌），而非单纯髌骨正面皮下孤立软包。' },
        { id: 'pf', note: '髌股疼痛无明显表浅可见软肿包。' }
      ],
      selfCheck: '检查肿包表面有无擦伤破皮、皮肤是否发红发烫以及体温是否正常；切勿热敷揉按或针刺。',
      trainingMod: '全面避免跪地压迫膝盖与极度屈膝绷紧肿包；无菌性轻度积液期间可保留站姿与仰卧无压迫训练。',
      alternatives: [
        '用死虫式、平板支撑或悬垂类核心动作替代跪姿健腹轮与跪姿卷腹'
      ],
      rehab: [
        {
          stage: '无菌保护与观察',
          focus: '去除跪压刺激，轻度无菌积液多在 2–4 周逐步吸收；若持续增大影响屈膝或反复发作，建议至骨科门诊规范评估。',
          criteria: '肿胀消退后，未来进行跪姿训练务必垫厚软垫。'
        }
      ],
      returnToTrain: '待软包基本消退、屈膝无发胀痛后即可恢复常规动作，并长期在跪姿动作下使用加厚护膝或软垫。',
      redFlags: '红肿发烫、迅速胀痛、皮肤擦伤周围出现红线或渗液、伴发热寒战，需当日就医排查化脓性感染。'
    },
    refs: [
      { label: 'Cleveland Clinic · Prepatellar Bursitis', url: 'https://my.clevelandclinic.org/health/diseases/22189-prepatellar-bursitis' },
      { label: 'AAOS OrthoInfo · Prepatellar (Kneecap) Bursitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/prepatellar-kneecap-bursitis/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/22189-prepatellar-bursitis',
    videoIds: []
  },
  {
    id: 'men',
    areas: ['knee'],
    subRegions: ['膝内外侧关节缝'],
    name: '半月板损伤',
    en: 'Meniscus Tear',
    also: '膝盖卡住 关节缝痛 半月板撕裂',
    spot: '膝关节内侧或外侧关节间隙（关节缝）',
    lifts: '深蹲 转身 球类 变向 鸭子步',
    phases: ['下放/离心底部', '屈膝承重并扭转膝盖时'],
    alert: false,
    severity: 'assess',
    clues: '脚掌踩稳时身体旋转扭伤膝盖后，关节内或外侧缝隙疼痛，常在数小时至次日逐渐肿胀；部分撕裂可伴关节卡顿或无法完全伸直。单纯无痛弹响不等同于撕裂。',
    care: '立即停止深蹲到底及一切屈膝扭转动作；若膝关节突然无法正常屈伸（交锁）、明显肿胀或无法承重站立，请尽快至运动医学科就医。',
    detail: {
      what: '半月板是位于股骨与胫骨之间的两块“C”形纤维软骨垫（内侧和外侧），承担减震、分散压力与稳定关节的作用。急性创伤性撕裂多源于屈膝旋转外力，而 35–40 岁以上人群也可能出现无明显外伤的退变性撕裂。',
      anatomy: '内侧与外侧半月板位于膝关节间隙；外缘血供较好（红区）具一定愈合潜力，内缘血供极少（白区）。',
      whyGym: '球类急停转身扭膝、深蹲底部左右晃动或单腿扭转、极深屈膝负重起身旋转（如鸭子步）。',
      symptoms: '精准的关节间隙压痛（沿膝内侧或外侧水平缝）、屈膝到底挤压痛、延迟出现的关节肿胀（常在伤后数小时至次日渐肿）；若撕裂碎片翻折入关节中央（桶柄状撕裂），会导致膝关节突然卡死伸不直（真性交锁）。',
      triggers: '屈膝扭转急停、全深度负重深蹲、盘腿深屈膝与单腿变向。',
      differentials: [
        { id: 'acl', note: '前交叉韧带撕裂常在落地急停瞬间伴清脆响声、极快（1–2 小时内）严重肿胀与显著不稳打软感，且常与半月板撕裂合并发生。' },
        { id: 'mcl', note: '内侧副韧带扭伤痛点更偏膝内侧表浅侧方，多由外侧撞击使膝向内折引起。' },
        { id: 'pes', note: '鹅足滑囊炎痛点在关节缝下方约 4–5 厘米的内侧胫骨面，而非关节缝本身。' }
      ],
      selfCheck: '重点观察双膝能否完全轻松伸直平贴床面、有无明显关节肿胀，以及记录是否发生真性机械卡死；切勿自行做强力屈膝扭转研磨测试（McMurray / Thessaly 自行暴力测试易加重撕裂）。',
      trainingMod: '急性期及未明确是否合并韧带/可缝合撕裂前，暂停深蹲底部、所有屈膝扭转与跑跳变向；注意依据 JOSPT 2018 指南，许多稳定型退变性半月板损伤首选结构化运动康复，效果与关节镜修整相当甚至更利于远期保护关节。',
      alternatives: [
        '无痛仰卧滑跟、坐姿无负重伸膝与直腿抬高（维持股四头肌不萎缩）',
        '无膝扭转与深屈的臀桥、髋外展与上肢训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 消肿、完全伸膝与专科评估',
          focus: '若出现真性交锁（伸不直）、急性外伤伴明显积液或年轻运动人群急性撕裂，尽快至运动医学科行体格检查及 MRI，评估是否具备缝合保半月板指征。保守路径首要目标是消肿与恢复完全无痛伸膝。',
          criteria: '肿胀消退，双膝伸直对称且日常步行无卡顿。'
        },
        {
          stage: '阶段二 · 股四头肌与臀肌渐进强化',
          focus: '坐姿伸膝、可控浅幅箱式深蹲（避开疼痛深屈角）、腿举中浅幅、单腿平衡与臀中肌强化。',
          criteria: '中负荷浅中幅下肢训练无关节缝刺痛及次日肿胀。'
        },
        {
          stage: '阶段三 · 逐步恢复跑步与功能动作',
          focus: '在直线慢跑、受控变向无肿痛后，循序回归专项运动。',
          criteria: '连续数周运动后关节无反复积液或卡顿。'
        }
      ],
      returnToTrain: '保守康复一般需 6–12 周；若行半月板缝合术，则需严格遵循 4–6 个月保护与阶梯回归周期以保护缝合区愈合。',
      redFlags: '膝关节突然真性锁死无法伸直或弯曲、伤后迅速明显大肿、无法承重行走或频繁打软腿不稳，请立即至运动医学科就诊。'
    },
    refs: [
      { label: 'JOSPT 2018 半月板与软骨损伤临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/29385940/' },
      { label: 'Cleveland Clinic · Torn Meniscus', url: 'https://my.clevelandclinic.org/health/diseases/17219-torn-meniscus' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/29385940/',
    videoIds: ['slide', 'extend']
  },
  {
    id: 'acl',
    areas: ['knee'],
    subRegions: ['膝内外侧关节缝', '髌骨周围或后方'],
    name: '前交叉韧带损伤（ACL 损伤）',
    en: 'Anterior Cruciate Ligament (ACL) Tear',
    also: '前叉断裂 ACL撕裂 落地响声 打软腿',
    spot: '膝关节深处弥漫痛，伤后迅速明显肿胀',
    lifts: '变向 跳跃 球类 滑雪 急停',
    phases: ['起跳落地或急停变向瞬间'],
    alert: true,
    severity: 'urgent',
    clues: '非接触性急停变向或起跳单腿落地膝盖内扣瞬间，膝关节深处发出清晰“啪”的一声，数小时内迅速明显肿大，站立或迈步时有膝盖“错动要垮掉”的不稳感。',
    care: '立即停止运动并保护患肢，切勿用单腿跳或急停测试稳定性，应当日前往运动医学科或骨科就诊，必要时行 MRI 明确是否合并半月板或软骨损伤。',
    detail: {
      what: '前交叉韧带（ACL）是膝关节中央防止胫骨相对股骨过度前移和旋转失稳的核心稳定韧带。超过七成的运动 ACL 撕裂发生在无身体碰撞的急停、变向或单腿落地瞬间。',
      anatomy: '起自股骨外侧髁内面、止于胫骨髁间嵴前方，常与内侧副韧带（MCL）及半月板共同受累。',
      whyGym: '篮球/足球/羽毛球急停变向、跳箱单腿落地失控伴动态膝外翻、滑雪板卡雪扭转。',
      symptoms: '典型三联征：受伤瞬间深部弹响感、伤后 2–4 小时内因关节积血迅速明显肿胀，以及承重转身时的错动不稳感（Giving Way）。',
      triggers: '非接触急停变向、单腿落地失衡、对抗碰撞扭膝。',
      differentials: [
        { id: 'men', note: '孤立半月板损伤肿胀往往出现较慢（次日为主），且通常不伴典型急停瞬间清脆断响与显著前后向错动。' },
        { id: 'valg', note: '髌骨脱位多可见或感觉到膝盖骨明显向外侧滑出移位。' }
      ],
      selfCheck: '避免一切负重扭转或跳跃测试；可先冷敷、抬高患肢并借助拐杖或护具减少步态错动，尽快面诊。',
      trainingMod: '确诊前暂停一切跑跳、深蹲及负重变向；确诊后无论采取保守神经肌肉康复还是前叉重建手术，早期核心目标均是“消肿、恢复完全伸膝、唤醒股四头肌（预康复）”。',
      alternatives: [
        '在专科评估与物理治疗师指导下，早期采用踝泵、温和滑跟与直腿股四头肌等长激活'
      ],
      rehab: [
        {
          stage: '专科评估与个体化路径',
          focus: '由运动医学专科医生结合 MRI、关节松弛度与患者未来运动需求（如是否回归高对抗变向球类），共同制定高质量康复或重建手术 + 系统术后康复计划。',
          criteria: '重返变向球类运动通常需严格通过时间与客观肌力/跳测对称性标准（重建术后常为 9–12 个月以上）。'
        }
      ],
      returnToTrain: 'ACL 康复是一场按客观指标推进的系统工程：先恢复全伸膝与无肿痛步态，再逐步重建肌力对称（肢体对称指数 LSI ≥90%）与落地控制，切忌过早仓促复出。',
      redFlags: '落地或扭伤后膝内响声、迅速明显肿胀、无法负重、反复错动打软腿或膝盖锁死伸不直，应当日或尽快至运动医学科就诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · ACL Tear', url: 'https://my.clevelandclinic.org/health/diseases/16576-acl-tear' },
      { label: 'AAOS OrthoInfo · Anterior Cruciate Ligament Injuries', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/anterior-cruciate-ligament-acl-injuries/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/16576-acl-tear',
    videoIds: []
  },
  {
    id: 'mcl',
    areas: ['knee'],
    subRegions: ['膝内外侧关节缝'],
    name: '内侧副韧带损伤（MCL 损伤）',
    en: 'Medial Collateral Ligament (MCL) Injury',
    also: 'MCL扭伤 膝内侧韧带拉伤',
    spot: '膝关节正内侧缘（沿骨面上下延伸）',
    lifts: '球类 滑雪 变向 蛙泳 深蹲',
    phases: ['外侧撞击或膝内扣外翻瞬间'],
    alert: true,
    severity: 'assess',
    clues: '膝外侧受外力撞击迫使膝盖向内折（外翻应力）或滑雪急转后，膝内侧立刻疼痛、压痛，部分伴内侧松动发虚感。',
    care: '立即停止对抗与侧向挤压负荷，尽快由医生或运动医学科检查侧向稳定性及是否合并 ACL 或半月板损伤。',
    detail: {
      what: '内侧副韧带（MCL）位于膝关节内侧，负责抵抗外翻（膝盖向内弯折）外力。由于其位于关节囊外且血供丰富，大多数孤立的 I–II 度（甚至部分 III 度）MCL 损伤通过规范支具保护和渐进康复即可良好愈合。',
      anatomy: '起自股骨内上髁，向下宽阔附着于胫骨内侧近端，深层与内侧半月板边缘相连。',
      whyGym: '球类侧方冲撞、滑雪卡刃膝内折、柔术腿锁扭转，或极罕见于深蹲失控强迫膝内扣。',
      symptoms: '膝内侧清晰压痛，行走起步或膝盖轻微内扣时牵扯痛明显；II–III 度撕裂站立承重时觉内侧“撑不住、往里晃”。',
      triggers: '外侧撞击膝内折、侧向急停变向、蛙泳大力蹬夹腿。',
      differentials: [
        { id: 'men', note: '内侧半月板痛点严格局限于水平关节缝，且屈膝扭转更敏感，常与重度 MCL 损伤并存。' },
        { id: 'pes', note: '鹅足滑囊炎多为跑步慢性劳损，无急性膝内折外伤史。' }
      ],
      selfCheck: '避免侧向用力掰膝测试松紧；若伴随迅速明显大肿或错动感，务必排查合并前交叉韧带撕裂。',
      trainingMod: '急性期避免侧向变向、蛙泳蹬腿与引发内扣的深蹲；孤立轻中度损伤在医生评估分级后，常需佩戴铰链护膝限制侧向摆动并及早开始无痛屈伸与直腿股四头肌训练。',
      alternatives: [
        '明确分级后，在专业指导下从固定自行车（无痛低阻）、温和直腿伸膝与臀肌强化逐步过渡'
      ],
      rehab: [
        {
          stage: '分级保护与消肿',
          focus: 'I 度多需 1–3 周保护，II 度常配合铰链护膝保护 4–6 周，同时保持无外翻应力的股四头肌与臀中肌激活。',
          criteria: '内侧压痛消退、侧向稳定且无痛完成对称深蹲与直线慢跑。'
        }
      ],
      returnToTrain: 'I 度通常 2–4 周、II 度通常 4–8 周可逐步回归正常训练与对抗运动；合并 ACL 或 III 度不稳者需严格按专科方案推进。',
      redFlags: '伤后迅速明显大肿、完全不能承重、膝关节显著侧向晃动不稳或伴随卡锁伸不直，应当日或尽快就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · MCL Tear', url: 'https://my.clevelandclinic.org/health/diseases/21979-mcl-tear' },
      { label: 'AAOS OrthoInfo · Collateral Ligament Injuries', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/collateral-ligament-injuries/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21979-mcl-tear',
    videoIds: []
  },
  {
    id: 'it',
    areas: ['knee', 'quad', 'hip'],
    subRegions: ['膝外侧偏上', '大腿外侧'],
    name: '髂胫束综合征（ITBS）',
    en: 'Iliotibial Band Syndrome (ITBS)',
    also: 'ITBS 跑者膝外侧痛 膝外侧痛',
    spot: '膝关节外侧偏上方（股骨外上髁附近）',
    lifts: '跑步 骑行 下坡 徒步 深蹲',
    phases: ['推起/发力启动', '跑步至固定里程或下坡时'],
    alert: false,
    severity: 'manage',
    clues: '跑步或骑行达到一定距离（如 3–5 公里）后膝外侧偏上出现规律性锐痛或灼痛，尤其下坡与下楼梯时明显，停下休息后常较快缓解，但下次跑到类似里程再次出现。',
    care: '先缩减单次跑步距离至痛感出现之前并避开下坡，避免用泡沫轴直接猛压膝外侧痛点，重点通过髋外展肌与步态负荷管理改善。',
    detail: {
      what: '髂胫束综合征（ITBS）并非简单的“筋太紧磨骨头”，现代生物力学研究表明，其本质是髂胫束远端在膝屈曲约 20°–30° 时反复向内压迫股骨外上髁下方高度敏感的脂肪垫与结缔组织引起的压缩性疼痛。',
      anatomy: '髂胫束起自臀大肌与阔筋膜张肌，沿大腿外侧向下跨过股骨外上髁止于胫骨外侧 Gerdy 结节。',
      whyGym: '跑步里程/下坡跑量短期激增、跑步步频偏低伴双脚交叉步态（髋内收过大）、自行车坐垫过高或锁片角度不当，以及臀中肌耐力不足导致单腿支撑掉胯。',
      symptoms: '具有高度可预测的里程规律：开始跑时完全正常，到某个距离突然出现膝外侧锐痛甚至难以继续弯曲膝盖，停跑步行后很快减轻；通常无关节积液和交锁。',
      triggers: '长跑、下坡跑、长距离骑行、长时间单腿下蹲伴膝内扣。',
      differentials: [
        { id: 'men', note: '外侧半月板损伤痛点更偏下方水平关节缝，且常伴旋转痛或关节肿胀。' },
        { id: 'gtp', note: '臀肌腱病痛在髋最外侧骨突，ITBS 痛在膝外侧偏上。' }
      ],
      selfCheck: '记录每次起痛的准确公里数和坡度，并检查跑鞋磨损及跑步时是否易出现双膝靠拢内扣；切勿用硬泡沫轴反复狠滚膝外侧骨突痛点（只会增加压缩激惹）。',
      trainingMod: '短期内避开下坡跑与触发痛感的距离阈值（例如 4 公里起痛，则暂控制在 2–3 公里内无痛慢跑或平地间歇走跑）；骑行略微调低坐垫 5–10 毫米避免腿过度伸直；将力量训练重心放在臀中肌与下肢稳定控制。',
      alternatives: [
        '平地无痛短距跑、游泳或温和可控幅度深蹲/罗马尼亚硬拉',
        '站姿髋外展、侧卧抬腿、单腿控盆上台阶（Step-up）'
      ],
      rehab: [
        {
          stage: '阶段一 · 停止外侧压缩激惹与臀肌强化',
          focus: '避开下坡与诱痛里程，停止泡沫轴死压膝外侧，每日/隔日进行站姿髋外展、双腿臀桥与温和下肢稳定练习。',
          criteria: '日常下楼梯完全无膝外侧刺痛。'
        },
        {
          stage: '阶段二 · 负重单腿控制与步态微调',
          focus: '渐进强化侧步走、保加利亚分腿蹲、单腿硬拉；回归跑步时尝试将步频温和提高 5%–8% 并略微加宽落脚间距（避免交叉步），显著降低膝外侧压缩。',
          criteria: '连续 3 次平地跑无外侧锐痛，随后逐周增加 10%–15% 里程。'
        }
      ],
      returnToTrain: '多数 ITBS 经 4–8 周跑量控制、步态微调与臀肌力量重建即可顺利恢复长跑；下坡与长距离越野应最后逐步加回。',
      redFlags: '外伤后突发膝外侧疼痛、明显关节肿胀积液、膝盖卡顿伸不直，或伴随小腿外侧麻木/足背勾脚无力（警惕腓总神经受累），请及时就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Iliotibial Band Syndrome', url: 'https://my.clevelandclinic.org/health/diseases/21967-iliotibial-band-syndrome' },
      { label: 'JOSPT · Management of Iliotibial Band Syndrome in Runners', url: 'https://pubmed.ncbi.nlm.nih.gov/21289451/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21967-iliotibial-band-syndrome',
    videoIds: ['m4', 'm5']
  },
  {
    id: 'pes',
    areas: ['knee', 'ham'],
    subRegions: ['膝内外侧关节缝'],
    name: '鹅足肌腱病与鹅足滑囊炎',
    en: 'Pes Anserine Tendinopathy / Bursitis',
    also: '鹅足滑囊炎 膝内侧下方痛 膝内下压痛',
    spot: '膝关节内侧关节缝下方约 4–5 厘米的胫骨内侧面',
    lifts: '跑步 深蹲 箭步蹲 腿弯举 蛙泳',
    phases: ['推起/发力启动', '上下楼梯或从椅子起身时'],
    alert: false,
    severity: 'manage',
    clues: '跑步增量、蛙泳或大重量腿弯举后，膝盖内侧偏下方（明显低于膝关节缝）出现局限按压痛，上楼梯、从座椅起身或夜晚侧卧双膝相碰时明显。',
    care: '先缩减诱发疼痛的跑量、蛙泳蹬腿和深屈膝内扣负荷，夜晚侧睡可在双膝间夹软枕减少直接压迫；若局部红热剧痛或持续定点骨痛，应排查应力性骨折或关节病变。',
    detail: {
      what: '“鹅足”是指缝匠肌、股薄肌与半腱肌三条肌肉的远端肌腱汇合呈鹅掌状共同附着于胫骨近端内侧面。该处肌腱及深面鹅足滑囊因反复摩擦或牵拉过载引发局部压痛与炎症，常被误认为内侧半月板或韧带损伤。',
      anatomy: '位于膝关节内侧关节线下方约 4–5 厘米处的胫骨前内侧面，由缝匠肌、股薄肌与半腱肌共同肌腱及深面滑囊组成。',
      whyGym: '跑步量突增伴动态膝内扣或足过度旋前、蛙泳高频蹬夹腿、大重量腿弯举以及相扑深蹲内收肌群疲劳。',
      symptoms: '典型位置是膝内侧靠下（小腿最上端内侧）而非关节正缝，指压痛点清晰，上下楼梯、久坐起身或夜晚两膝相贴压迫时酸痛加重。',
      triggers: '长跑、蛙泳、大重量坐姿/俯卧腿弯举及宽距深蹲伴膝内扣。',
      differentials: [
        { id: 'men', note: '内侧半月板痛点精准在上方水平关节缝，且常伴扭伤卡顿或关节肿胀。' },
        { id: 'mcl', note: '内侧副韧带损伤多有明确急性外伤外翻史。' },
        { id: 'bone', note: '胫骨近端内侧骨应力损伤位置相近，若夜间静息骨痛或单脚微承重剧痛需优先拍片/MRI 排查。' }
      ],
      selfCheck: '对比痛点是位于膝盖弯折的正缝隙，还是在缝隙下方约两三指宽的小腿骨内侧面；夜间侧卧可在双膝间放枕头减轻压痛。',
      trainingMod: '短期降低跑步和蛙泳量，暂停引发内侧拉扯的腿弯举与膝内扣深蹲；优先通过臀中肌与股四头肌强化改善膝关节力线。',
      alternatives: [
        '温和仰卧滑跟、坐姿无负重伸膝、站姿髋外展与双腿臀桥'
      ],
      rehab: [
        {
          stage: '阶段一 · 减轻局部摩擦与激惹',
          focus: '暂停诱发跑泳动作，避免直接按摩搓揉痛点，侧睡双膝垫软枕；行无痛等长股四头肌激活与臀外展稳定。',
          criteria: '上下楼及轻触膝内下方压痛显著减弱。'
        },
        {
          stage: '阶段二 · 下肢力线与腘绳肌渐进负荷',
          focus: '逐步加入可控浅蹲、单腿控膝上下台阶及温和双腿臀桥滑腿，纠正下蹲与落地膝内扣。',
          criteria: '连续 2 周力量训练与平地慢跑次晨无内下压痛反弹。'
        }
      ],
      returnToTrain: '多数单纯鹅足肌腱/滑囊激惹在 3–6 周负荷调整与下肢稳定强化后可平稳回归跑步与常规腿部训练。',
      redFlags: '局部明显红热肿胀伴发热、外伤后不能负重，或持续进展的静息与夜间骨痛（排查胫骨近端应力骨折），请及时就医。'
    },
    refs: [
      { label: 'NCBI StatPearls · Pes Anserinus Bursitis', url: 'https://www.ncbi.nlm.nih.gov/books/NBK532941/' },
      { label: 'AAOS OrthoInfo · Pes Anserine Knee Tendon Bursitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/pes-anserine-knee-tendon-bursitis/' }
    ],
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK532941/',
    videoIds: ['slide', 'm4']
  },
  {
    id: 'qt',
    areas: ['knee', 'quad'],
    subRegions: ['髌骨上方（股四头肌腱）'],
    name: '股四头肌腱撕裂',
    en: 'Quadriceps Tendon Tear',
    also: '伸膝装置断裂 股四头肌腱断裂',
    spot: '髌骨正上方，常伴迅速肿胀或可触及凹陷',
    lifts: '深蹲 跳跃 腿举 摔倒急刹',
    phases: ['下放/离心底部', '推起/发力启动'],
    alert: true,
    severity: 'urgent',
    clues: '屈膝承重、起跳落地或滑倒急刹瞬间，膝盖上方突发撕裂感或清脆响声，随即迅速肿胀、髌骨上方可能摸到空虚凹陷，且无法主动将小腿伸直或直腿抬高。',
    care: '立即停止负重并制动伸直患膝，当日前往急诊或骨科评估；切勿再做腿屈伸或尝试单腿站立验证，完全断裂通常需尽早手术修复。',
    detail: {
      what: '股四头肌腱撕裂是下肢“伸膝装置”中断的严重急性损伤，常见于 40 岁以上力量训练者或合并肌腱退变者在强离心屈膝瞬间发生的断裂。',
      anatomy: '累及股四头肌总肌腱在髌骨上极附着处或其上方 1–2 厘米段。',
      whyGym: '大重量深蹲底部失控急刹、滑倒单腿强撑防摔、重负荷跳跃落地；局部反复激素注射或部分全身代谢病可增加风险。',
      symptoms: '突发撕裂痛、无法独立承重行走（一迈步膝盖直接打软跪倒）、肿胀迅速出现，最关键体征是无法主动伸直小腿或在伸直位抬起整条腿（伸膝滞后/丧失）。',
      triggers: '大重量深蹲、跳跃落地急刹、滑倒强力制动。',
      differentials: [
        { id: 'qt_tend', note: '股四头肌腱病为慢性劳损，无急性断裂响声、凹陷及主动伸膝功能丧失。' },
        { id: 'pat', note: '髌腱断裂痛点和凹陷在髌骨下方且髌骨常异常上移。' }
      ],
      selfCheck: '不要尝试反复弯膝或站立负重；尽早制动患膝并由他人陪同前往急诊行体格检查及超声/MRI。',
      trainingMod: '完全停止患肢负重，尽快完成骨科专科诊治。',
      alternatives: [
        '完全撕裂需尽早手术修补，随后按骨科与物理治疗师制定的支具锁定与渐进屈曲方案康复'
      ],
      rehab: [
        {
          stage: '早期手术与系统康复',
          focus: '完全断裂早期修补（通常伤后 1–2 周内）功能预后远优于陈旧性重建；术后经历 6 周以上支具渐进解锁及数月股四头肌力量重建。',
          criteria: '严格按骨科复查与力量对称性标准分阶段回归。'
        }
      ],
      returnToTrain: '完全断裂修补后恢复常规深蹲和跑跳通常需要 6–9 个月以上系统康复。',
      redFlags: '突发断裂声、髌骨上方凹陷、无法主动伸直小腿或不能承重站立，立即急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Quadriceps Tendon Tear', url: 'https://my.clevelandclinic.org/health/diseases/quadriceps-tendon-tear' },
      { label: 'AAOS OrthoInfo · Quadriceps Tendon Tear', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/quadriceps-tendon-tear/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/quadriceps-tendon-tear',
    videoIds: []
  },
  {
    id: 'valg',
    areas: ['knee'],
    subRegions: ['髌骨周围或后方'],
    name: '髌骨不稳与急性脱位',
    en: 'Patellar Instability & Dislocation',
    also: '髌骨半脱位 膝盖骨错位 髌骨外脱',
    spot: '膝盖前方，髌骨向外侧滑脱或内侧支持带撕裂压痛',
    lifts: '变向 跑步 球类 舞蹈 跳跃',
    phases: ['屈膝伴扭转膝内扣瞬间'],
    alert: true,
    severity: 'urgent',
    clues: '脚步固定扭转身体或碰撞时，感觉膝盖骨明显向外侧滑脱移位（常可自行弹回原位），随后膝关节迅速肿痛、内侧边缘压痛，日后屈膝转身常有恐惧发虚感。',
    care: '疑似脱位未回位时立即急诊，切勿强行自行复位；即使已自行弹回，也应尽快至运动医学科摄片及查 MRI 排查骨软骨骨折片与内侧髌股韧带（MPFL）损伤。',
    detail: {
      what: '髌骨不稳指髌骨在屈伸膝时部分滑出（半脱位）或完全脱出股骨滑车沟（多向外侧脱位）。初次急性脱位几乎必然伴随内侧髌股韧带（MPFL）撕裂，且部分病例在复位瞬间可能刮落关节内软骨骨片。',
      anatomy: '涉及髌骨、股骨滑车沟形态、内侧髌股韧带（MPFL）及股内侧斜肌（VMO）动态稳定结构。',
      whyGym: '球类急停扭转时膝盖外翻内扣、舞蹈旋转失衡或直接侧向撞击膝盖骨内侧缘。',
      symptoms: '脱位瞬间膝前外形明显偏斜、剧痛不能伸膝；自行回位后膝内侧压痛、关节积血肿胀，且再次侧推或扭转时出现明显脱位恐惧感。',
      triggers: '急停变向扭转、跳跃落地膝外翻、对抗撞击。',
      differentials: [
        { id: 'acl', note: 'ACL 撕裂同为急性扭伤积血，但患者多描述关节深处错动而非膝盖骨滑向侧面。' },
        { id: 'pf', note: '髌股疼痛综合征为慢性劳损，无膝盖骨滑脱移位史。' }
      ],
      selfCheck: '避免试图用手向外推动髌骨测试松紧；妥善制动患膝尽快就医拍片，明确无关节内游离骨软骨块。',
      trainingMod: '急性脱位后需按运动医学科指引短期护具制动并消肿，待排除需手术固定的软骨骨折后进入臀肌、股四头肌与下肢力线稳定康复。',
      alternatives: [
        '专科评估后，在治疗师指导下从无痛直腿抬高、臀中肌外展与可控浅蹲重建动态稳定'
      ],
      rehab: [
        {
          stage: '排除游离软骨片与系统稳定康复',
          focus: '首次单纯无软骨碎片的脱位多首选规范保守康复（短期稳定护具 + 重点强化臀外展外旋肌、股四头肌与落地防内扣控制）；反复习惯性脱位者需由运动医学科评估 MPFL 重建等手术方案。',
          criteria: '无肿痛、肌力对称且单腿落地与变向无外滑恐惧感。'
        }
      ],
      returnToTrain: '初次脱位保守康复常需 8–12 周以上逐步回归跑跳与对抗；防止动态膝内扣是降低复发率的核心。',
      redFlags: '髌骨仍卡在外侧未回位、伤后迅速严重肿胀、膝盖卡锁伸不直或反复多次滑脱，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Patellar Instability', url: 'https://my.clevelandclinic.org/health/diseases/21571-patellar-instability' },
      { label: 'AAOS OrthoInfo · Unstable Kneecap', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/unstable-kneecap/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21571-patellar-instability',
    videoIds: []
  },
  {
    id: 'bp',
    areas: ['knee', 'calf'],
    subRegions: ['膝后方（腘窝）', '小腿肚上段（腓肠肌）'],
    name: '腘窝囊肿（贝克囊肿）',
    en: 'Baker’s Cyst (Popliteal Cyst)',
    also: '贝克囊肿 膝后鼓包 腘窝发胀',
    spot: '膝盖正后方凹陷处（腘窝）',
    lifts: '深蹲 骑行 跑步 跪坐',
    phases: ['下放/离心底部', '深屈膝或久站时'],
    alert: false,
    severity: 'manage',
    clues: '膝盖后方摸到饱满发紧的柔软鼓包，完全蹲到底或完全伸直膝盖时后方憋胀受限；在成人中，它常常是膝关节内部积液（如半月板磨损或滑膜炎）的“继发出口”。',
    care: '切勿用力挤压揉散；若小腿后侧突然单侧肿胀、发热剧痛或小腿变粗发红，须当日紧急就医排查囊肿破裂与深静脉血栓（DVT）。',
    detail: {
      what: '腘窝囊肿（Baker’s Cyst）是膝关节滑液通过后方关节囊的单向瓣膜通道积聚在腓肠肌内侧头与半膜肌滑囊中形成的良性液性囊肿。它本身往往是“结果”而非独立“病因”——根源多在于膝关节内部刺激引起的关节液分泌增多。',
      anatomy: '位于膝后内侧半膜肌腱与腓肠肌内侧头之间的交通滑囊。',
      whyGym: '跑步或大重量深蹲刺激既往半月板退变、软骨磨损或轻度关节滑膜炎后，关节腔滑液增多，向后鼓出形成明显紧胀包块。',
      symptoms: '站立伸膝时膝后可见或触及弹性圆包，深蹲折叠膝盖时发紧顶胀；多数进展温和。若囊肿突然破裂，滑液顺筋膜向下渗入小腿，会引起小腿突发肿痛，表现极像深静脉血栓。',
      triggers: '深蹲到底、长时间屈膝跪坐、过量跑跳引发膝关节积液。',
      differentials: [
        { id: 'dvt', note: '腘窝囊肿破裂与深静脉血栓（DVT）在外观和症状上几乎无法仅靠肉眼区分，单侧小腿突发肿痛必须当日行超声排查血栓。' },
        { id: 'men', note: '成人腘窝囊肿常伴发内侧半月板撕裂或骨关节炎，评估时通常需要检查膝关节内部状况。' }
      ],
      selfCheck: '观察囊肿大小是否随训练量增减，同时留意膝关节本身是否有肿胀或关节缝痛；切勿暴力按压或用筋膜枪猛击腘窝（此处紧邻腘动静脉与胫神经）。',
      trainingMod: '避免强行深蹲压迫腘窝与过量冲击诱发关节积液；优先通过针对膝关节负荷管理与股四头肌/臀肌强化减少关节渗出，许多囊肿会随原发刺激消退而自然缩小。',
      alternatives: [
        '浅中幅高箱深蹲、温和固定自行车、臀桥与坐姿伸膝'
      ],
      rehab: [
        {
          stage: '排查关节内诱因与温和减负',
          focus: '若囊肿持续变大或伴关节缝痛、交锁，建议至骨科/运动医学科查超声或 MRI 明确关节内诱因，治疗以处理原发膝关节问题为主。',
          criteria: '关节积液回落、膝后憋胀缓解后再逐步恢复深屈膝动作。'
        }
      ],
      returnToTrain: '当膝后不再发紧顶胀且常规中幅训练次日无肿胀反弹时，可平稳逐步加深屈膝角度。',
      redFlags: '小腿突然单侧肿胀变粗、发红发烫、疼痛加剧（必须当日急诊查血管超声排除深静脉血栓），或腘窝包块伴搏动感、足部麻木发凉，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Baker’s Cyst', url: 'https://my.clevelandclinic.org/health/diseases/15183-bakers-cyst' },
      { label: 'NHS · Baker’s Cyst', url: 'https://www.nhs.uk/conditions/bakers-cyst/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/15183-bakers-cyst',
    videoIds: ['slide', 'extend']
  },
  {
    id: 'bone',
    areas: ['shin', 'foot', 'hip', 'quad'],
    subRegions: ['局限骨点压痛', '足背或足弓内侧', '腹股沟深处（髋前深层）'],
    name: '骨应力损伤与应力性骨折',
    en: 'Bone Stress Injury & Stress Fracture',
    also: '疲劳性骨折 胫骨应力骨折 跖骨骨折 股骨颈应力骨折',
    spot: '胫骨、足背跖骨、跟骨或深部腹股沟/股骨颈',
    lifts: '跑步 跳绳 跳跃 徒步 军训',
    phases: ['推起/发力启动', '负重落地、步行或夜间静息时'],
    alert: true,
    severity: 'urgent',
    clues: '短期跑跳量猛增（或叠加能量摄入不足、睡眠欠佳）后，出现局限定点骨痛且痛感在每次运动中越来越早出现，逐步进展到日常走路甚至夜间静息也隐痛；注意股骨颈等高危部位从体表摸不到压痛。',
    care: '立即停止一切跑跳冲击，严禁单脚跳试痛；若怀疑髋部/腹股沟深处或足舟骨、第五跖骨基底部骨应力损伤，应避免继续承重并当日就医评估（MRI 是早期金标准）。',
    detail: {
      what: '骨应力损伤（Bone Stress Injury，BSI）是骨骼承受反复冲击负荷的速度超过骨重建修复速度所形成的连续谱——从早期骨髓水肿（应力反应）逐步进展至肉眼可见骨折线（应力性骨折）。早期 X 线常呈阴性，不能仅凭早期拍片正常就放松警惕。',
      anatomy: '最常见于胫骨、跖骨（足背）、腓骨、跟骨；而股骨颈（髋深处）、胫骨前侧皮质、足舟骨与第五跖骨近端属于愈合困难或有移位风险的“高危部位”。',
      whyGym: '跑步/跳绳里程突然大幅跃升、硬地高频跳操、长期减脂热量与钙/维生素 D 摄入不足（运动相对能量不足 RED-S），均会显著提高骨应力损伤风险。',
      symptoms: '早期表现为跑步后半程出现非常局限的一点骨痛；若未停跑，痛点会不断提前至起跑即痛、日常步行痛甚至夜间静息抽痛。股骨颈应力损伤往往仅表现为顽固的腹股沟或大腿深部负重痛。',
      triggers: '高频跑步、跳绳、军训齐步/跑步、负重徒步与跳箱。',
      differentials: [
        { id: 'shin', note: '胫骨内侧应力综合征痛区沿骨缘呈 5 厘米以上的弥散长条带；应力性骨折多呈硬币大小的剧烈定点压痛，且更易进展到步行和静息痛。' },
        { id: 'fai', note: '跑者若出现随跑量增加的腹股沟负重痛（尤其走平路也隐痛），必须先排除高危的股骨颈应力骨折，切勿当作普通髋撞击或拉伤硬撑。' }
      ],
      selfCheck: '高度警惕“跑步痛点越来越早出现 + 演变为走路痛/夜痛 + 单点压痛”；切勿自行反复单脚跳验证“跳一下疼不疼”，以免把不全骨折跳成完全移位骨折。',
      trainingMod: '疑似骨应力损伤时全面停止跑跳与下肢冲击承重，高危部位（髋/腹股沟、足舟骨等）应尽快减少负重就医；可保留不牵扯患骨的上肢坐姿训练。',
      alternatives: [
        '在骨科/运动医学科明确部位与分级后，通常需 4–8 周以上无冲击保护期（如水中慢跑、无痛低阻功率车视分级而定）'
      ],
      rehab: [
        {
          stage: '精准影像分级与充分休骨',
          focus: 'MRI 可精准区分低级别骨反应与骨折线并指导休整周期；同时排查并纠正能量摄入不足、维生素 D/钙缺乏及跑量管理问题。',
          criteria: '连续数周日常快走完全无痛、局部骨压痛消失且经专科复查允许后，再执行极缓慢的“走跑交替”回归计划。'
        }
      ],
      returnToTrain: '低危部位骨应力损伤一般需 6–12 周无冲击休养加阶梯走跑回归；高危部位（股骨颈等）需严格由骨科医生把关每一步承重恢复。',
      redFlags: '跑者出现不明原因腹股沟或大腿深部负重痛、步行跛行、持续夜间静息骨痛，或疼痛迅速加重无法单腿站立，请立即就医并避免继续承重。'
    },
    refs: [
      { label: 'Cleveland Clinic · Stress Fractures', url: 'https://my.clevelandclinic.org/health/diseases/15841-stress-fractures' },
      { label: 'JOSPT · Bone Stress Injuries in Runners: Clinical Commentary (Warden et al.)', url: 'https://pubmed.ncbi.nlm.nih.gov/25103133/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/15841-stress-fractures',
    videoIds: []
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = conditionsKnee;
}
