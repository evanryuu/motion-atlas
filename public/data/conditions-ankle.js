// 小腿、脚踝、足部与全身运动反应（共 17 条）
// 本内容仅作运动医学科普与鉴别线索参考，不替代临床查体与诊断。

const conditionsAnkle = [
  {
    id: 'shin',
    areas: ['shin'],
    subRegions: ['胫骨内侧缘一段'],
    name: '胫骨内侧应力综合征（MTSS）',
    en: 'Medial Tibial Stress Syndrome (Shin Splints)',
    also: '胫痛 胫骨骨膜炎 shin splints 跑步小腿内侧痛',
    spot: '小腿内侧下三分之二沿胫骨边缘一段较长区域（常 >5 厘米）',
    lifts: '跑步 跳绳 跳跃 徒步',
    phases: ['推起/发力启动', '跑步落地缓冲或热身初期'],
    alert: false,
    severity: 'manage',
    clues: '跑量或跳绳频率骤增后，小腿内侧沿胫骨骨缘出现一条较长、偏弥散的酸痛带；早期常在起跑前几分钟痛、热身后减轻，但练后发酸；若痛点缩成极局限一点则需警惕应力性骨折。',
    care: '先缩减或暂停诱发疼痛的跑跳冲击，通过比目鱼肌与小腿耐力训练增强减震缓冲能力；若步行也痛或存在硬币大小的定点剧痛，尽快评估排查应力性骨折。',
    detail: {
      what: '胫骨内侧应力综合征（MTSS，俗称“胫痛 / Shin Splints”）是胫骨内侧皮质及骨膜在反复跑跳弯曲应力下出现的骨重塑超载反应，处于骨应力损伤谱的早期良性阶段。',
      anatomy: '主要累及胫骨远端三分之二后内侧缘骨皮质、骨膜及附着其上的比目鱼肌与趾长屈肌筋膜止点。',
      whyGym: '新手或休跑后回归期跑量跳升过快、突然改用缓冲极差或高落差改变的跑鞋、高频硬地跳绳，以及比目鱼肌与臀肌抗疲劳缓冲能力薄弱。',
      symptoms: '沿胫骨内侧缘连续 5 厘米以上的条带状压痛与酸痛；初期活动开后减轻，若忽视负荷控制会进展为全程疼痛甚至发展为胫骨应力性骨折。',
      triggers: '高频跑步、硬地跳绳、连续跳操与大幅提速。',
      differentials: [
        { id: 'bone', note: '胫骨应力性骨折痛点极其局限（通常 <2–3 厘米），按压尖锐剧痛且常在步行与夜间静息时隐痛。' },
        { id: 'comp', note: '慢性劳力性骨筋膜室综合征主要表现为运动至固定时长后小腿前外侧极度发紧胀硬甚至足背麻木，停跑 15–30 分钟迅速缓解。' }
      ],
      selfCheck: '轻摸对比痛区是“一整段条带酸痛”还是“一个硬币大小的针刺骨点痛”，并留意日常走路是否完全无痛；不要用单脚跳硬测骨痛。',
      trainingMod: '暂停诱痛的跳绳与连续高频跑步 2–4 周，用无冲击有氧（功率车、椭圆机、游泳）维持心肺；同时将重点转向增强小腿（尤其屈膝比目鱼肌）和足内在肌的负荷吸收能力。',
      alternatives: [
        '游泳、固定功率车与椭圆机维持有氧体能',
        '坐姿提踵（屈膝针对比目鱼肌）与站姿慢速提踵',
        '坐姿抬前脚掌、踝泵与温和臀中肌稳定训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 降冲击与小腿/足部耐力重建',
          focus: '暂停痛性跑跳，开展坐姿提踵、直膝双腿提踵与坐姿抬前脚掌，逐步增加负重，提升小腿吸能能力。',
          criteria: '日常快走完全无痛，胫骨内侧按压痛明显减退。'
        },
        {
          stage: '阶段二 · 走跑交替与跑姿微调',
          focus: '在塑胶跑道或较软平地启动隔日“走跑交替”（如跑 2 分钟走 1 分钟），适度提高步频 5%–7% 减少跨大步落地冲击。',
          criteria: '跑后与次晨胫骨内侧无痛感反弹，每周增幅不超过 10%。'
        }
      ],
      returnToTrain: '待日常快走无痛、单腿提踵耐力左右对称，且连续 2–3 周渐进走跑次晨反应平稳后，逐步恢复正常跑量与跳绳。',
      redFlags: '硬币大小的局限剧烈骨压痛、日常步行痛、夜间静息痛或局部明显肿胀隆起，应尽快就医排查胫骨应力性骨折。'
    },
    refs: [
      { label: 'Cleveland Clinic · Shin Splints', url: 'https://my.clevelandclinic.org/health/diseases/17467-shin-splints' },
      { label: 'NHS Inform · Calf and Ankle Exercises', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-calf-and-ankle-problems/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/17467-shin-splints',
    videoIds: ['pump', 'toe', 'heel']
  },
  {
    id: 'calf',
    areas: ['calf'],
    subRegions: ['小腿肚上段（腓肠肌）', '小腿深层偏下（比目鱼肌）'],
    name: '小腿肌肉拉伤（腓肠肌 / 比目鱼肌）',
    en: 'Calf Muscle Strain (Gastrocnemius / Soleus)',
    also: '网球腿 腓肠肌拉伤 比目鱼肌拉伤 小腿肚拉伤',
    spot: '小腿后侧偏上内侧肌腹（腓肠肌）或偏下深层（比目鱼肌）',
    lifts: '冲刺 跳跃 提踵 羽毛球 网球 跑步',
    phases: ['推起/发力启动', '骤然蹬地起跳瞬间'],
    alert: false,
    severity: 'manage',
    clues: '突然蹬地启动、起跳或提踵时小腿肚突感刺痛或像被抽打（腓肠肌拉伤常突发，比目鱼肌拉伤多在长跑中渐进发紧痛），随后踮脚蹬地疼痛，严重者可见瘀青。',
    care: '立即停止跑跳；若伤处靠近跟腱上方、感“被踢一脚”伴蹬地完全乏力，需当日排查跟腱断裂；若单侧小腿突发肿胀发热发红无明确拉伤史，须紧急排查深静脉血栓。',
    detail: {
      what: '小腿后侧拉伤主要分两类：腓肠肌内侧头拉伤（俗称“网球腿”，多在膝伸直骤然蹬地时急性突发）与比目鱼肌拉伤（多位于小腿偏下深层，常在长跑疲劳后逐渐加剧）。',
      anatomy: '浅层腓肠肌跨越膝踝双关节，深层比目鱼肌仅跨踝关节（屈膝发力时为主导），向下共同汇入跟腱。',
      whyGym: '球类突然箭步上网蹬地、热身不足冲刺、长跑配速骤升以及大重量站姿提踵底部过度下压失控。',
      symptoms: '腓肠肌拉伤表现为骤发锐痛与踮脚困难，走路常不敢将脚跟离地；比目鱼肌拉伤表现为小腿深层闷紧，屈膝提踵或慢跑后段加重。',
      triggers: '冲刺加速、网球/羽毛球急停启动、跳绳及大重量提踵。',
      differentials: [
        { id: 'rupt', note: '跟腱断裂痛点偏更下方的跟腱本体，常伴清脆弹响、无法单脚提踵及跟腱处凹陷。' },
        { id: 'dvt', note: '深静脉血栓（DVT）常无明确瞬间拉伤动作，表现为单侧小腿弥漫肿胀、发紧发热、压痛，严禁按摩，须当日查超声排除。' }
      ],
      selfCheck: '明确回忆是否有清晰的瞬间蹬地拉伤动作，对比双侧小腿肿胀、皮温与肤色；急性期切勿强力踩台阶猛拉小腿或深层按摩。',
      trainingMod: '急性前 3–5 天可短期垫轻度鞋跟增高垫减轻走路牵拉，保持无明显跛行的短距步行；暂停跑跳与爆发提踵。',
      alternatives: [
        '急性痛稳定后，先从无痛踝泵、坐姿双腿温和提踵与上肢训练过渡'
      ],
      rehab: [
        {
          stage: '阶段一 · 保护与无痛屈伸恢复（第 1 周）',
          focus: '温和踝泵、平地无跛行短走与极轻力度双腿坐姿等长提踵，避免强力拉长小腿。',
          criteria: '日常正常步态平地行走无痛，肿胀减轻。'
        },
        {
          stage: '阶段二 · 直膝与屈膝双路径力量重建（第 2–4 周）',
          focus: '同时训练直膝提踵（针对腓肠肌）与坐姿屈膝提踵（针对比目鱼肌），从双腿平稳进阶到单腿慢速控制并逐步增加负重。',
          criteria: '单腿提踵次数与高度接近健侧，无小腿拉扯痛。'
        },
        {
          stage: '阶段三 · 弹跳缓冲与回归跑跳',
          focus: '原地小跳 → 匀速慢跑 → 阶梯加速跑，待高速蹬地无次晨发僵后再回归球类对抗。',
          criteria: '高强度跑跳次晨小腿反应平稳。'
        }
      ],
      returnToTrain: '轻度拉伤通常 2–3 周，中度腓肠肌或比目鱼肌拉伤常需 4–8 周完成双路径力量重建，否则复发率较高。',
      redFlags: '像被人从背后踢了一脚伴跟腱区凹陷与蹬地无力（排查跟腱断裂）；或单侧小腿无外伤突发肿胀发热变色（紧急排查深静脉血栓，切勿按摩）。'
    },
    refs: [
      { label: 'Cleveland Clinic · Pulled Calf Muscle', url: 'https://my.clevelandclinic.org/health/diseases/21558-pulled-calf-muscle' },
      { label: 'NHS Inform · Calf Strain Recovery', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-calf-and-ankle-problems/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21558-pulled-calf-muscle',
    videoIds: ['pump', 'heel']
  },
  {
    id: 'comp',
    areas: ['shin', 'calf', 'forearm'],
    subRegions: ['小腿前外侧肌腹', '前臂背侧（伸腕肌群）'],
    name: '骨筋膜室综合征（急性急症 / 慢性劳力性）',
    en: 'Compartment Syndrome (Acute & Chronic Exertional)',
    also: '骨筋膜室 小腿发硬胀痛 前臂泵感异常',
    spot: '小腿前外侧或前臂整个肌室极度紧胀发硬',
    lifts: '跑步 攀岩 碰撞 摔伤',
    phases: ['运动至固定时长后或严重外伤撞击后'],
    alert: true,
    severity: 'urgent',
    clues: '分两种截然不同的情况：① 外伤撞击或骨折后出现与伤情不成比例的持续剧痛、肢体绷硬如木板、麻木，属于危及肢体的外科急症；② 每次跑步或攀岩固定时间后出现规律性紧胀发硬甚至脚掌麻木，停下 15–30 分钟即消退，提示慢性劳力性骨筋膜室综合征（CECS）。',
    care: '外伤后剧痛不断加剧、肌室异常紧绷、远端麻木发凉或被动牵拉脚趾/手指剧痛，立即急诊；反复运动诱发的规律性紧胀麻木亦应暂停诱发训练并至运动医学科评估。',
    detail: {
      what: '肌肉群被坚韧而几乎无弹性的筋膜分隔在一个个“筋膜室”内。当室内出血水肿（急性）或运动充血膨胀超过筋膜容积（慢性劳力性）导致室内压飙升时，会压迫血管与神经引起缺血剧痛。',
      anatomy: '最常发生于小腿前室、外侧室及前臂屈肌室。',
      whyGym: '急性多源于严重骨折、重物砸伤或剧烈钝挫伤；慢性劳力性多见于长跑者（尤其习惯脚跟重重着地伴胫前肌过劳）及高强度攀岩/越野摩托选手。',
      symptoms: '急性表现为难以忍受的递增剧痛、局部肿硬、感觉麻木及远端肌力下降；慢性表现为精准可复现的“时间开关”——跑 10–15 分钟小腿极度发硬发胀、脚尖勾不起来（一过性足下垂）或足背发麻，停跑休息半小时内完全恢复如常。',
      triggers: '急性：严重外伤碰撞；慢性：长距离跑步、爬坡快走、高频攀岩。',
      differentials: [
        { id: 'shin', note: '胫骨内侧应力综合征痛在骨缘且停跑后压痛仍在，不引起足背发麻或一过性足下垂。' },
        { id: 'dvt', note: '深静脉血栓多为单侧静息持续肿痛，并非跑步 15 分钟出现、停跑 20 分钟完全消失。' }
      ],
      selfCheck: '区分是否具有严重外伤背景（急症优先）；慢性跑者需记录症状出现的时间点、是否伴随脚背麻木或脚掌啪嗒拍地（足背屈无力）。',
      trainingMod: '慢性疑似者在确诊前暂停诱发麻胀的跑步里程，可先采用无症状游泳、功率车维持体能；在专科排查血管压迫（如腘动脉陷迫综合征）后，部分跑者通过物理治疗师指导的跑姿转换（由重脚跟落地改为轻中前掌、提高步频）可显著缓解。',
      alternatives: [
        '慢性评估期间以游泳、固定功率车等无紧胀症状活动替代长跑'
      ],
      rehab: [
        {
          stage: '急性 vs 慢性分流处理',
          focus: '急性骨筋膜室综合征需争分夺秒急诊外科减压；慢性劳力性 CECS 需至运动医学科排查血管/神经原因并评估保守跑姿干预或微创筋膜切开方案。',
          criteria: '经专科明确管理并消除运动中神经缺血症状后再逐步恢复。'
        }
      ],
      returnToTrain: '慢性型在步态调整或专科处理后，需按严格无紧胀麻木阈值循序恢复跑量。',
      redFlags: '外伤后剧痛持续攀升、止痛无效、肢体绷硬、被动扳动脚趾/手指引发剧烈深痛、远端皮肤发凉发麻，请立即急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Compartment Syndrome', url: 'https://my.clevelandclinic.org/health/diseases/15315-compartment-syndrome' },
      { label: 'AAOS OrthoInfo · Compartment Syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/compartment-syndrome/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/15315-compartment-syndrome',
    videoIds: []
  },
  {
    id: 'dvt',
    areas: ['calf', 'ham'],
    subRegions: ['小腿肚上段（腓肠肌）', '小腿深层偏下（比目鱼肌）'],
    name: '深静脉血栓（DVT · 优先排除急症）',
    en: 'Deep Vein Thrombosis (DVT)',
    also: 'DVT 下肢血栓 小腿单侧肿胀发热',
    spot: '单侧小腿或大腿弥漫肿胀、沉重胀痛',
    lifts: '久坐 长途旅行 术后 制动 脱水',
    phases: ['日常动作或静息'],
    alert: true,
    severity: 'urgent',
    clues: '单侧小腿（偶尔大腿）无明确瞬间拉伤却新发肿胀变粗、胀痛、皮温升高、发红或浅表静脉曲张，尤其近期有长途飞行/乘车、手术、下肢制动、口服含雌激素药物或重度脱水史；切忌当成普通肌肉酸痛去按摩！',
    care: '绝对不要按摩、推拿、热敷或继续运动跟练（按摩可能导致血栓脱落引发致命肺栓塞），应当日立即就医行下肢静脉超声；若同时伴胸痛、气短、咯血或晕厥，立即呼叫急救。',
    detail: {
      what: '深静脉血栓（Deep Vein Thrombosis，简称 DVT）是下肢深静脉内形成血凝块堵塞血流的心血管急症。它在运动人群中虽不算最高频，却因表现极像“小腿肌肉拉伤或酸痛”且后果可能致命（血栓脱落导致肺栓塞），必须作为核心红旗牢记。',
      anatomy: '最常发生于小腿深静脉、腘静脉及股静脉。',
      whyGym: '马拉松/铁人三项选手长途乘机参赛叠加赛后脱水、下肢受伤打石膏制动期间、术后久卧，或存在隐匿凝血功能异常，均可诱发血栓。',
      symptoms: '典型表现为单侧小腿明显比对侧更粗、紧绷胀痛、皮肤偏热发红，站立行走加重；部分早期患者仅感一侧小腿莫名发紧酸胀，容易被误用筋膜枪或泡沫轴大力按压。',
      triggers: '长途久坐旅行、外伤制动、术后卧床、脱水等全身/局部血流淤滞状态。',
      differentials: [
        { id: 'calf', note: '小腿拉伤通常有明确的蹬地起跳瞬间刺痛；DVT 往往起病隐匿且单侧全周径肿胀发热更突出。' },
        { id: 'bp', note: '腘窝囊肿破裂可高度模仿 DVT，必须通过下肢静脉彩超客观鉴别。' }
      ],
      selfCheck: '对比双侧小腿最粗处围度、皮温与颜色，回顾近期有无长途旅行/制动史；严禁按压、揉搓或筋膜枪击打！',
      trainingMod: '高度疑似时立即停止一切运动，尽快前往医院急诊或血管外科行下肢深静脉超声与 D-二聚体排查。',
      alternatives: [
        '一旦确诊 DVT，需严格遵医嘱规范抗凝治疗，恢复运动的时间与强度须由血管外科/心内科医生明确许可'
      ],
      rehab: [
        {
          stage: '规范抗凝与安全回归',
          focus: '绝大多数确诊患者在启动规范抗凝并经医生确认稳定后，会在数周内逐步从温和步行重启活动，但抗凝期间需特别避开高碰撞出血风险运动。',
          criteria: '经主治医生评估血栓稳定并给出个体化复训许可。'
        }
      ],
      returnToTrain: '完全遵循主治血管外科或内科医生的抗凝疗程与复查意见。',
      redFlags: '单侧小腿突发肿胀发热胀痛（当日就医查超声）；若合并突发胸痛、呼吸困难、心跳骤快、咯血或晕厥（高度警惕肺栓塞），立即呼叫急救。'
    },
    refs: [
      { label: 'Cleveland Clinic · Deep Vein Thrombosis (DVT)', url: 'https://my.clevelandclinic.org/health/diseases/16911-deep-vein-thrombosis-dvt' },
      { label: 'NHS · Deep Vein Thrombosis', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/16911-deep-vein-thrombosis-dvt',
    videoIds: []
  },
  {
    id: 'ach',
    areas: ['ankle', 'calf'],
    subRegions: ['足跟后方（跟腱）', '跟腱上方移行处'],
    name: '跟腱病（中段 / 止点型）',
    en: 'Achilles Tendinopathy (Midportion / Insertional)',
    also: '跟腱炎 跟腱增厚 足跟后方痛',
    spot: '脚跟后上方 2–6 厘米处（中段型）或紧贴跟骨后缘（止点型）',
    lifts: '跑步 跳跃 跳绳 提踵 冲刺',
    phases: ['推起/发力启动', '训练后或次晨'],
    alert: false,
    severity: 'manage',
    clues: '早晨下床头几步跟腱明显发僵酸痛，跑步或提踵初期痛、活动开后常暂时变轻，但训练结束后及次晨再度发僵，局部可触及压痛甚至轻度纺锤样增厚。',
    care: '先暂减冲刺、跳绳与快速弹跳；若痛点紧贴脚跟骨头连接处（止点型），做提踵时切勿把脚跟压到台阶平面以下（平地提踵即可），避免反复压缩肌腱止点。',
    detail: {
      what: '跟腱病（Achilles Tendinopathy）是人体最粗壮肌腱——跟腱在反复跑跳储能负荷下出现的负荷耐受下降与胶原微结构重塑。临床必须明确区分“中段型（距跟骨止点 2–6 cm）”与“止点型（紧贴跟骨后缘）”，因为两者的训练幅度要求不同。',
      anatomy: '腓肠肌与比目鱼肌向下汇聚形成跟腱，附着于跟骨后结节，深面有跟骨后滑囊。',
      whyGym: '跑步里程/速度骤增、高频跳绳或双摇、突然换用零落差/极薄底跑鞋，以及小腿肌群力量储备不足。',
      symptoms: '极具代表性的“晨僵现象”（起床起步前 10–20 分钟最僵痛）与“热身效应”（跑前几百米痛，热开后减轻，停跑冷却后加重）。',
      triggers: '冲刺跑、跳绳、跳箱、上坡跑、大负荷提踵及长时间穿平底硬鞋久走。',
      differentials: [
        { id: 'rupt', note: '跟腱断裂是突发如遭踢击的剧烈事件，伴明确蹬地丧失；跟腱病多呈数周渐进劳损。' },
        { id: 'plant', note: '足底筋膜病痛点在脚跟底面偏内侧，跟腱病痛在脚跟正后方。' }
      ],
      selfCheck: '辨认痛点是位于跟骨上方 2–6 厘米肌腱中段（捏起压痛），还是紧贴脚跟骨正后缘；每日早晨记录下床前几步的僵痛时长与评分，作为次日负荷反馈标尺。',
      trainingMod: '依据 JOSPT 2024 最新跟腱病临床指南：高负荷机械加载（渐进慢速重阻提踵）是核心一线干预，无需彻底卧床静养！先停用高储能跳跃、冲刺和跳绳；止点型跟腱病严格在平地做提踵（脚跟不低于水平面），且平时尽量穿带适度跟差（8–12mm）的缓震运动鞋、暂停大幅勾脚踩台阶拉筋。',
      alternatives: [
        '平地双腿慢速提踵 → 单腿平地提踵（同时练直膝与坐姿屈膝提踵）',
        '游泳、低阻功率车（脚掌偏中足踩踏，减少脚尖用力）',
        '臀腿与上肢力量训练照常保持'
      ],
      rehab: [
        {
          stage: '阶段一 · 等长镇痛与基础提踵启动',
          focus: '双腿平地提踵至舒适高度等长保持（30–45 秒 × 4 组），随后过渡到平地双腿慢速提踵（3 秒上、3 秒下，3 组 × 12–15 次，痛感 ≤3/10 且次晨晨僵不加重）。',
          criteria: '日常步行平稳，晨僵时间明显缩短。'
        },
        {
          stage: '阶段二 · 渐进重阻单腿提踵（直膝 + 屈膝）',
          focus: '单腿慢速提踵并逐步背负哑铃/史密斯机加重量，同时安排坐姿屈膝提踵强化比目鱼肌（每周 3 次，隔天训练）；中段型在无痛后可逐步进入温和过台阶幅，止点型继续维持平地范围。',
          criteria: '单腿负重提踵接近健侧力量，连续 2 周次晨无僵痛反弹。'
        },
        {
          stage: '阶段三 · 弹跳储能与走跑回归',
          focus: '双脚低频原地弹跳 → 单脚轻跳 → 隔日平地走跑交替 → 逐步恢复速度与跳绳。',
          criteria: '高弹性负荷后 24 小时跟腱晨僵无恶化。'
        }
      ],
      returnToTrain: '跟腱结构重塑通常需要 12 周以上规律渐进加载。切勿看到不痛就跳过重阻阶段直接猛跳绳，按“慢速重阻 → 低冲击弹跳 → 常规跑跳”稳步回归。',
      redFlags: '运动中突发如被踢打的弹响与剧痛、蹬地完全无力（立即急诊排查跟腱断裂）；或局部明显红热肿胀伴全身发热，请及时就医。'
    },
    refs: [
      { label: 'JOSPT 2024 跟腱中段肌腱病临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/39611662/' },
      { label: 'Cleveland Clinic · Achilles Tendinitis', url: 'https://my.clevelandclinic.org/health/diseases/21553-achilles-tendinitis' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/39611662/',
    videoIds: ['pump', 'heel']
  },
  {
    id: 'rupt',
    areas: ['ankle', 'calf'],
    subRegions: ['足跟后方（跟腱）'],
    name: '跟腱断裂',
    en: 'Achilles Tendon Rupture',
    also: '跟腱撕裂 断跟腱 被踢一脚感',
    spot: '脚跟正上方 3–6 厘米跟腱本体',
    lifts: '羽毛球 篮球 冲刺 跳跃 启动',
    phases: ['推起/发力启动'],
    alert: true,
    severity: 'urgent',
    clues: '急停启动、起跳或跨步瞬间，感觉脚后跟上方被人重重踢了一脚或听到响亮“啪”声，随即蹬地发力明显丧失；请注意：因为其他屈趾肌还在，伤后勉强走几步绝不能排除跟腱断裂！',
    care: '立即停止负重，保持脚尖自然下垂（切勿勾脚拉伸或尝试单脚踮脚验证），当日尽快前往急诊或骨科评估。',
    detail: {
      what: '跟腱断裂指连接小腿三头肌与跟骨的总肌腱发生完全撕裂，在 30–50 岁球类运动爱好者（羽毛球、篮球、足球）中尤为高发，且约有两成早期容易被误诊为“普通崴脚”。',
      anatomy: '多发生于跟骨止点上方 3–6 厘米血供相对薄弱的乏血管区。',
      whyGym: '缺乏热身时的爆发性后脚蹬地启动、高强跳跃落地瞬间或长期存在隐匿跟腱退变叠加突发超限负荷。',
      symptoms: '极富特征的“像被人从身后拿球拍狠抽或踢了一脚”的感觉，脚跟上方可触及明显塌陷凹槽，脚踝迅速肿胀瘀青，完全无法单脚提踵踮脚。',
      triggers: '羽毛球上网启动、篮球突破起跳、短跑起跑。',
      differentials: [
        { id: 'calf', note: '腓肠肌拉伤痛点偏更上方小腿肚肌腹，且跟腱连续性完整、挤压小腿肚时脚掌仍会自然向下跖屈（Thompson 征阴性）。' },
        { id: 'ank', note: '外侧踝扭伤痛点在外踝骨周围且有脚向内翻过程。' }
      ],
      selfCheck: '绝对不要勾脚拉筋，也不要试图用伤脚踮脚测试；立即制动并让脚尖保持自然放松向下位置，由他人协助前往医院。',
      trainingMod: '全面停止患肢承重，尽快由骨科/运动医学科医师查体（Thompson 挤压试验）并配合超声确诊。',
      alternatives: [
        '早期确诊后，无论采取微创/开放手术缝合，还是规范功能性跟腱靴（早期跖屈位固定加阶段性调角）保守方案，均可获得良好预后，关键是及时规范启动'
      ],
      rehab: [
        {
          stage: '规范固定与长期阶梯康复',
          focus: '遵循骨科与物理治疗师制定的跟腱靴角度递减、渐进负重、保护期防过度背伸拉长及后期单腿提踵与弹跳重建计划。',
          criteria: '通常需 6–9 个月以上方可逐步重返球类急停跑跳。'
        }
      ],
      returnToTrain: '切忌在伤后前 3 个月自行过早强行勾脚拉长跟腱（会导致跟腱愈合过长、永久丢失爆发弹跳力）。严格按阶段随访回归。',
      redFlags: '突发脚跟上方如被踢击感伴弹响、凹陷或蹬地无力，请当日急诊或骨科就诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Achilles Tendon Rupture', url: 'https://my.clevelandclinic.org/health/diseases/21703-achilles-tendon-rupture' },
      { label: 'AAOS OrthoInfo · Achilles Tendon Rupture', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/achilles-tendon-rupture-tear/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21703-achilles-tendon-rupture',
    videoIds: []
  },
  {
    id: 'ank',
    areas: ['ankle'],
    subRegions: ['外踝周围与后方'],
    name: '外侧踝关节扭伤（崴脚）',
    en: 'Lateral Ankle Sprain',
    also: '崴脚 距腓前韧带扭伤 踝扭伤',
    spot: '外踝（脚踝外侧骨突）前下方与周围',
    lifts: '跑步 落地 球类 跳跃 越野',
    phases: ['落地踩歪内翻瞬间'],
    alert: true,
    severity: 'assess',
    clues: '落地踩歪或脚底向内翻后外踝迅速肿痛、瘀青，轻重差别极大；切勿把所有崴脚都当成“养几天就好”，忽略骨折排查与后期本体感觉康复是反复习惯性崴脚的主因。',
    care: '立即停止跑跳；依据渥太华踝关节准则，若伤后无法独立迈出 4 步，或内外踝后缘骨面、足外侧第五跖骨基底部、足舟骨存在明显骨压痛，应当日摄片排除骨折。',
    detail: {
      what: '外侧踝关节扭伤是最常见的急性运动损伤，脚底被迫向内翻（内翻位）时最先拉伤或撕裂外侧的距腓前韧带（ATFL），较重时依次波及跟腓韧带（CFL）。',
      anatomy: '涉及外踝下方的距腓前韧带（ATFL）、跟腓韧带（CFL）及周围外侧关节囊。',
      whyGym: '篮球/足球落地踩人脚面、越野跑路面不平踩空、跳箱落地重心偏斜。',
      symptoms: '外踝前下方迅速肿胀、按压剧痛，1–2 天内足外缘常出现紫青瘀斑；严重韧带撕裂者承重困难或日后走不平路总觉得“脚踝发虚要再崴”。',
      triggers: '落地踩歪脚内翻、急停变向失衡。',
      differentials: [
        { id: 'ank2', note: '高位踝扭伤痛点更靠上位于小腿下端胫腓骨之间，多伴外旋伤机制，恢复期显著长于普通崴脚。' },
        { id: 'per', note: '腓骨肌腱损伤常在崴脚时伴发，痛点沿外踝正后方向足外侧延伸。' }
      ],
      selfCheck: '按国际通用“渥太华准则”初步留意：能否忍痛独立承重走 4 步、骨头后缘及足中段外侧骨突是否有尖锐骨压痛；符合任一项均建议拍片确认无骨折。',
      trainingMod: '依据 JOSPT 2021 外侧踝扭伤指南：排除骨折后，轻中度扭伤在最初保护消肿（弹性绷带/护踝、抬高患肢、早期温和无痛踝泵）后，应尽早启动功能性渐进承重、本体感觉平衡训练和腓骨肌强化，而非盲目长期完全不动或戴软护踝硬打对抗。',
      alternatives: [
        '排除骨折且肿胀稳定后，从无痛踝泵、坐姿温和画字母、平地承重过渡至单脚闭眼平衡与弹力带外翻强化'
      ],
      rehab: [
        {
          stage: '阶段一 · 排除骨折、消肿与保护活动（第 1 周）',
          focus: '若肿痛剧烈或步行困难先拍 X 线；确认无骨折后使用半硬质护踝保护行走，尽早做无痛范围内的踝泵与温和背屈恢复。',
          criteria: '肿胀显著回落，可穿半硬护踝无明显跛行平地步行。'
        },
        {
          stage: '阶段二 · 恢复背屈角度、腓骨肌力与平衡控制（第 2–4 周）',
          focus: '重点恢复脚踝向前弯曲角度（防止遗留踝前方撞击）、弹力带抗阻外翻/跖屈强化、以及平地单脚站立 → 软垫平衡训练重建本体感觉。',
          criteria: '双侧脚踝背屈深度接近，平地单脚稳站 30 秒以上无晃动痛。'
        },
        {
          stage: '阶段三 · 敏捷、跳跃落地与回归运动',
          focus: '直线慢跑 → 双脚小跳 → 侧向滑步与单脚可控落地，重返高风险球类初期建议持续佩戴功能性防内翻护踝数月以显著降低二次崴脚率。',
          criteria: '侧向变向与单脚落地稳定无发虚感。'
        }
      ],
      returnToTrain: 'I 度轻度扭伤通常 2–3 周，II 度常需 4–6 周以上系统平衡康复；跳过平衡与背屈康复是演变为“习惯性崴脚（慢性踝不稳）”的最主要原因。',
      redFlags: '无法承重走 4 步、明显外观畸形、脚踝骨突或足外缘中段尖锐骨压痛、足部发麻发凉，请当日就医拍片。'
    },
    refs: [
      { label: 'JOSPT 2021 外侧踝关节扭伤临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/33789434/' },
      { label: 'Cleveland Clinic · Sprained Ankle', url: 'https://my.clevelandclinic.org/health/diseases/22048-sprained-ankle' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/33789434/',
    videoIds: ['pump', 'heel']
  },
  {
    id: 'ank2',
    areas: ['ankle', 'shin'],
    subRegions: ['踝关节正前方（屈踝夹痛）', '外踝周围与后方'],
    name: '高位踝关节扭伤（下胫腓联合损伤）',
    en: 'High Ankle Sprain (Syndesmotic Injury)',
    also: '下胫腓联合损伤 脚踝上方扭伤',
    spot: '脚踝正前方偏上方、小腿下端胫骨与腓骨之间',
    lifts: '球类 变向 转身 滑雪',
    phases: ['脚踩稳而身体向外扭转瞬间'],
    alert: true,
    severity: 'urgent',
    clues: '脚掌踩稳地面时小腿被迫强烈外旋或过度勾脚受伤后，痛点明显高于普通崴脚（位于脚踝上方两根小腿骨之间），虽然外观肿胀有时看起来不如普通崴脚夸张，但承重蹬地和上楼梯极其困难。',
    care: '立即停止跑跳并减少负重，尽快前往骨科或运动医学科评估下胫腓稳定性；切勿自行扭脚或大力挤压小腿测试，重度分离不稳可能需要固定或手术。',
    detail: {
      what: '高位踝关节扭伤（High Ankle Sprain）损伤的是连接小腿胫骨与腓骨远端的下胫腓联合韧带（Syndesmosis）。因为承重时两根骨头会被距骨向外顶开，其愈合难度和康复周期通常明显长于普通外侧崴脚。',
      anatomy: '累及下胫腓前韧带（AITFL）、骨间膜及下胫腓后韧带。',
      whyGym: '足球、篮球、橄榄球或滑雪中，脚掌固定在地面同时身体向内旋转（相对造成足外旋）叠加极度背屈。',
      symptoms: '脚踝正前方上方压痛并常沿小腿前外侧向上延伸，站立向前屈膝推脚踝或踮脚蹬地瞬间疼痛剧烈，往往恢复极慢。',
      triggers: '足固定外旋扭伤、剧烈背屈冲撞。',
      differentials: [
        { id: 'ank', note: '普通外侧踝扭伤痛点局限在外踝骨周围下方，多为脚底向内翻引起；高位扭伤痛点明显偏高位于胫腓骨间隙。' }
      ],
      selfCheck: '回忆扭伤机制是否为外旋或过度背屈，留意痛点是否高于外踝骨突；避免自行大力挤压小腿或扭脚测试。',
      trainingMod: '确诊稳定性前立即暂停一切下肢承重冲击训练，保护患肢尽快至骨科/运动医学科行负重位 X 线或 MRI 检查，排除腓骨高位骨折（Maisonneuve 骨折）及下胫腓分离。',
      alternatives: [
        '明确分级后，稳定型常需行走靴保护 2–6 周再渐进康复，不稳定分离型需由专科评估固定手术'
      ],
      rehab: [
        {
          stage: '稳定性评估与阶段保护',
          focus: '遵循骨科医生制定的制动与负重递增周期，切忌当作普通轻度崴脚在 1–2 周内硬行复跑。',
          criteria: '经专科评估稳定、无痛承重与单腿提踵对称后再阶梯回归跑跳。'
        }
      ],
      returnToTrain: '单纯稳定型高位踝扭伤回归运动通常需要 6–12 周；重度或术后常需 3–4 个月以上。',
      redFlags: '完全无法承重、小腿近端外侧同步骨压痛（需排查高位腓骨骨折）、脚踝严重不稳或畸形，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · High Ankle Sprain', url: 'https://my.clevelandclinic.org/health/diseases/22249-high-ankle-sprains' },
      { label: 'JOSPT · Ankle Stability Clinical Practice Guidelines (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/33789434/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/22249-high-ankle-sprains',
    videoIds: []
  },
  {
    id: 'ank_imp',
    areas: ['ankle'],
    subRegions: ['踝关节正前方（屈踝夹痛）'],
    name: '踝关节前方撞击综合征',
    en: 'Anterior Ankle Impingement Syndrome',
    also: '深蹲脚踝前侧夹痛 踝背屈受限 踝前顶痛',
    spot: '脚踝正前方弯折褶皱深处',
    lifts: '深蹲 箭步蹲 跑步 跳跃 下楼',
    phases: ['下放/离心底部', '膝盖向前推过脚尖屈踝到底时'],
    alert: false,
    severity: 'manage',
    clues: '深蹲底部或跪姿膝盖向前推时，脚踝正前方折痕深处感觉像被东西“顶住、夹住”而弯不下去（而非小腿后侧拉紧感），既往常有一次或多次未彻底康复的崴脚史。',
    care: '先不要靠大重量硬压膝盖强行拉伸踝背屈（骨性或滑膜夹挤越硬压越痛）；深蹲期可暂垫高脚跟缓解前侧挤压，并采用温和距骨后滑辅助活动或至运动医学科排查骨赘。',
    detail: {
      what: '踝关节前方撞击综合征（Anterior Ankle Impingement）指在踝关节背屈（膝盖前移）末端，胫骨下端前缘与距骨颈之间的软组织瘢痕/增生滑膜或骨性增生（骨赘）发生反复挤压导致的踝前深处夹痛与活动受限。',
      anatomy: '涉及胫距关节前方关节囊、前下胫腓韧带瘢痕及胫骨远端前缘与距骨颈骨面。',
      whyGym: '最常见于既往崴脚后未完全恢复距骨正常后滑力学，在深蹲、前蹲、弓步或冲刺急停中反复高负荷屈踝，导致前侧软组织反复夹挤增厚。',
      symptoms: '非常典型的区分线索是“蹲到底时感觉受限在脚踝正前方顶痛”，而不是后侧小腿肚紧绷；上陡坡或深蹲到底时前侧刺痛，穿带跟举重鞋或脚跟垫片后立刻轻松许多。',
      triggers: '深蹲到底、前蹲、弓步膝前推、下坡急刹及踢球背屈撞击。',
      differentials: [
        { id: 'ank2', note: '高位踝扭伤为急性外旋伤后痛，且痛点更偏小腿下端胫腓间隙。' },
        { id: 'tib', note: '胫后肌腱痛在内踝后下方，而非正前方折痕。' }
      ],
      selfCheck: '做一个温和的靠墙弓步膝触墙测试（Knee-to-Wall）：注意感受阻碍膝盖继续前移的究竟是“脚踝正前方夹痛顶住”还是“后侧小腿拉紧”；若为前方夹痛，切勿用力硬压。',
      trainingMod: '力量训练时不必硬扛前侧顶痛：深蹲穿举重鞋或在脚跟下方垫 1–2 厘米稳固斜板/杠铃片，即可立即避开前侧撞击末端并保持良好蹲深；同步避开诱发踝前顶痛的陡上坡冲刺。',
      alternatives: [
        '脚跟垫高（举重鞋或斜板）深蹲与高脚杯深蹲',
        '站姿/跪姿低位弹力带向后下方辅助牵拉距骨（Banded Ankle Mobilization，注意弹力带务必低套在内外踝下方距骨颈处而非胫骨上，且全程以无前侧刺痛为前提）',
        '小腿力量与足底稳定训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 避开挤压与温和恢复距骨滑动',
          focus: '训练中使用举重鞋/跟垫避开前侧夹挤，日常在无痛前提下尝试温和的低位弹力带距骨后滑活动与小腿离心放松，观察前侧压迫感是否减退。',
          criteria: '日常上下楼及跟垫深蹲完全无踝前刺痛。'
        },
        {
          stage: '阶段二 · 强化踝周稳定与评估骨性因素',
          focus: '强化腓骨肌、胫骨前肌与单脚平衡控制（减少距骨在负重下的异常前移）；若调整负荷与温和松动 6–8 周仍存在清晰“硬性骨挡感”，建议至运动医学科摄侧位 X 线排查前方骨赘。',
          criteria: '无痛背屈角度逐步改善，恢复常规运动。'
        }
      ],
      returnToTrain: '软组织型前方撞击经数周避撞击、跟垫过渡和踝周稳定强化多能显著好转；明确较大骨赘造成顽固机械阻挡者可与足踝专科医生讨论保守管理或微创清理指征。',
      redFlags: '急性扭伤后无法承重、踝前明显红肿发热、关节交锁卡住或持续进展的静息骨痛，请及时就医。'
    },
    refs: [
      { label: 'NCBI StatPearls · Anterior Ankle Impingement', url: 'https://www.ncbi.nlm.nih.gov/books/NBK562195/' },
      { label: 'NHS Inform · Calf and Ankle Exercises & Self-Care', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-calf-and-ankle-problems/' }
    ],
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK562195/',
    videoIds: ['pump', 'toe']
  },
  {
    id: 'per',
    areas: ['ankle', 'foot'],
    subRegions: ['外踝周围与后方'],
    name: '腓骨肌腱病',
    en: 'Peroneal Tendinopathy',
    also: '腓骨长短肌腱炎 外踝后侧痛 脚外侧痛',
    spot: '外踝正后方沟槽并常沿足外缘延伸',
    lifts: '跑步 越野 跳跃 跳绳 侧向移动',
    phases: ['推起/发力启动', '不平路面蹬地或外翻脚踝时'],
    alert: false,
    severity: 'manage',
    clues: '反复跑步、越野斜坡跑或既往崴脚后，外踝正后方至足外侧出现酸痛、压痛或发紧感；部分人勾脚外翻时感觉肌腱在外踝后方弹跳滑动。',
    care: '先避开倾斜路面、越野侧坡和侧向急停跳，循序强化小腿与足外翻肌力；若反复出现外踝后方肌腱明显“跳出来弹动”或频繁崴脚不稳，建议面诊评估腓骨肌支持带。',
    detail: {
      what: '腓骨长肌与腓骨短肌肌腱绕过外踝后方沟槽下行至足外侧及足底，是防止脚踝向内翻的核心动态护盾。反复侧向冲击或外侧踝扭伤后代偿超载，极易引起这两条肌腱过载疼痛。',
      anatomy: '腓骨长、短肌腱位于外踝后方的腓骨肌沟内，由腓骨上支持带固定防止脱位。',
      whyGym: '越野跑横切斜坡、固定方向绕弯道跑步、高弓足人群长跑增量，以及反复崴脚后腓骨肌长期超负荷代偿维持稳定。',
      symptoms: '外踝正后方及略下方沿肌腱走行的局部压痛，晨起发僵，向外推脚抗阻（外翻）或单脚站立平衡时痛感加重。',
      triggers: '越野跑、侧向敏捷跳、跳绳、长期在单侧倾斜路面跑步。',
      differentials: [
        { id: 'ank', note: '急性外侧踝扭伤痛点多在外踝前下方韧带处，且有明确崴脚瞬间；但两者常先后或同时存在。' },
        { id: 'bone', note: '足外缘中段（第五跖骨基底部）定点骨痛需警惕应力性骨折或撕脱骨折。' }
      ],
      selfCheck: '观察痛点是否严格沿外踝后方沟槽延伸，并留意脚踝绕圈时肌腱是否有明显越过骨突“跳动弹响”（肌腱半脱位线索）。',
      trainingMod: '暂避斜坡、单向绕圈跑与侧向跳跃，改在平整地面控制跑量；若为高弓足或鞋外侧严重磨损，及时更换支撑平稳的跑鞋。',
      alternatives: [
        '平地双腿提踵（脚踝保持垂直不向外撇）、弹力带温和外翻控制与单脚平地平衡'
      ],
      rehab: [
        {
          stage: '阶段一 · 降侧向激惹与等长稳定',
          focus: '平地无痛踝泵、温和弹力带足外翻等长保持（30 秒 × 3–4 组），减轻肌腱激惹。',
          criteria: '平地正常步态步行与轻度外翻无外踝后侧痛。'
        },
        {
          stage: '阶段二 · 慢速重阻提踵与平衡重建',
          focus: '慢速双腿至单腿提踵（两内踝间可轻夹网球引导发力中立不外撇）、弹力带慢速外翻离心控制及单脚平衡练习。',
          criteria: '单脚提踵与平地慢跑次晨无外踝后方压痛。'
        }
      ],
      returnToTrain: '待平地慢跑和单腿提踵连续 2–3 周稳定无痛后，再逐步恢复侧向移动与越野路面。',
      redFlags: '外踝后方明显肌腱反复脱出弹响（需排查腓骨上支持带撕裂）、足外缘骨突定点剧痛不能承重，或保守数周无改善，请至足踝专科评估。'
    },
    refs: [
      { label: 'Cleveland Clinic · Peroneal Tendonitis', url: 'https://my.clevelandclinic.org/health/diseases/22003-peroneal-tendonitis' },
      { label: 'AAOS OrthoInfo · Peroneal Tendon Tears & Tendonitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/peroneal-tendon-tears/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/22003-peroneal-tendonitis',
    videoIds: ['pump', 'heel']
  },
  {
    id: 'tib',
    areas: ['ankle', 'foot'],
    subRegions: ['内踝后下方', '足背或足弓内侧'],
    name: '胫后肌腱病（内踝与足弓支撑肌腱过载）',
    en: 'Posterior Tibial Tendinopathy (PTTD)',
    also: '后胫骨肌腱炎 内踝后侧痛 成人获得性扁平足早期',
    spot: '内踝正后下方并沿足内侧延伸至足弓舟骨结节',
    lifts: '跑步 提踵 徒步 久站 跳绳',
    phases: ['推起/发力启动', '长距离步行、跑步或单脚踮脚时'],
    alert: false,
    severity: 'assess',
    clues: '内踝后下方至足弓内侧缘酸痛、压痛甚至轻度肿胀，走久、跑步或单脚提踵时明显；部分长期未重视者可能逐渐察觉患侧足弓变低或单脚踮脚费力。',
    care: '先缩减长距离负重步行与跑步，穿具备稳定足弓承托的鞋履，切勿忽视单侧新发足弓塌陷或步态外撇，出现形态改变时应尽快至足踝骨科/康复科评估。',
    detail: {
      what: '胫后肌腱绕过内踝后方止于足舟骨等足底内侧骨骼，是维持人体内侧纵弓的最关键动态悬吊结构。长期负荷过载引发胫后肌腱病，若长期进展可能演变为成人获得性扁平足（进展性足塌陷畸形）。',
      anatomy: '起自小腿深后层，经内踝后方屈肌支持带下方止于足舟骨结节与楔骨足底面。',
      whyGym: '跑步或徒步总量突增、穿过度软塌无足弓支撑的平底鞋长时间负重，以及足内在肌与臀中肌控制不足导致每一步足弓过度内塌旋前。',
      symptoms: '沿内踝后下方至足弓内侧一条线压痛，长时间站立或步行后越来越痛；进展期常见单脚提踵明显乏力甚至无法完成，从背后看可见患侧脚跟外翻或“多趾征”。',
      triggers: '长跑、长距离负重徒步、高频跳绳与赤足硬地久站。',
      differentials: [
        { id: 'plant', note: '足底筋膜病痛点在脚跟底面，晨起第一步最剧；胫后肌腱病沿内踝后下方走，常随站走时间累加越走越痛。' },
        { id: 'bone', note: '足舟骨应力骨折可表现为足背内侧深处定点痛，需警惕。' }
      ],
      selfCheck: '自然站立对比双侧足弓高度是否对称，并轻柔观察坐姿和站姿双腿提踵时内踝后下方是否刺痛；若单脚已明显踮不起来，请及时面诊。',
      trainingMod: '短期内大幅减少长距离跑步与徒步，日常避免赤足在硬地板久走，选择中底稳定、具备温和足弓承托的支撑跑鞋或定制矫形鞋垫；保留无足弓塌陷刺激的坐姿及低冲击训练。',
      alternatives: [
        '游泳、固定功率车维持有氧体能',
        '坐姿温和提踵、轻阻弹力带足内翻控制与“缩足练习（Short Foot）”强化足内在肌',
        '站姿髋外展强化臀中肌（从上游减少下肢内旋塌足）'
      ],
      rehab: [
        {
          stage: '阶段一 · 卸载足弓与基础内翻/足底激活',
          focus: '穿戴稳定支撑鞋垫减轻肌腱拉伸压力，开展温和缩足练习、弹力带受控足内翻（3 秒离心）与坐姿双腿提踵。',
          criteria: '日常平地步行无内踝后下方肿痛。'
        },
        {
          stage: '阶段二 · 渐进提踵（双腿夹球 → 单腿）与步态回归',
          focus: '双腿内踝轻夹软球做慢速直膝/屈膝提踵（引导胫后肌协同工作），循序过渡至单腿提踵与短距平地走跑。',
          criteria: '双侧单脚提踵高度与稳定性接近，跑后次晨无内踝压痛。'
        }
      ],
      returnToTrain: '早期 I 期胫后肌腱病经支撑鞋垫配合 8–12 周系统慢速抗阻康复多能良好改善；若已伴明显足弓塌陷或持续肿痛，应及早由足踝专科制定护具与康复计划。',
      redFlags: '单侧新发明显足弓塌陷、完全无法完成单脚提踵、内踝后方持续肿胀发热，或步行明显跛行，请尽快至足踝骨科或运动医学科评估。'
    },
    refs: [
      { label: 'Cleveland Clinic · Posterior Tibial Tendon Dysfunction', url: 'https://my.clevelandclinic.org/health/diseases/posterior-tibial-tendonitis-posterior-tibial-tendon-dysfunction' },
      { label: 'AAOS OrthoInfo · Posterior Tibial Tendon Dysfunction', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/posterior-tibial-tendon-dysfunction/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/posterior-tibial-tendonitis-posterior-tibial-tendon-dysfunction',
    videoIds: ['pump', 'heel']
  },
  {
    id: 'plant',
    areas: ['foot'],
    subRegions: ['脚跟底面偏内侧'],
    name: '足底筋膜病（足底筋膜炎）',
    en: 'Plantar Fasciopathy (Plantar Fasciitis)',
    also: '足底筋膜炎 足跟痛 晨起第一步脚跟痛',
    spot: '脚跟正底面偏内侧缘',
    lifts: '跑步 徒步 跳绳 久站 跳跃',
    phases: ['训练后或次晨', '晨起下床第一步或久坐起身起步时'],
    alert: false,
    severity: 'manage',
    clues: '早晨下床脚掌着地的第一步、或久坐办公起身后头几步，脚跟底面偏内侧出现尖锐刺痛或踩针感，走动几分钟后常略微缓解，但长时间站走或跑步后再度加重。',
    care: '先缩减刺激足跟的跑跳与赤足久站，下床前可在床上先温和活动脚踝与大脚趾，并循序进行高负荷足底筋膜抗阻训练；若挤压脚跟两侧骨头剧痛或夜间静息痛，需排查跟骨应力性骨折。',
    detail: {
      what: '足底筋膜病（Plantar Fasciopathy，习惯称足底筋膜炎）是连接跟骨底面与五根脚趾根部的致密结缔组织带在跟骨内侧起点处因反复拉伸与压缩超载引起的退变性疼痛，是成人足跟底面痛的最常见原因。',
      anatomy: '累及足底腱膜近端内侧束附着于跟骨内侧结节处，生物力学上通过跟腱与小腿三头肌紧密相连。',
      whyGym: '跑步/跳绳量骤增、长期赤足或穿薄底硬鞋长时间站立行走、体重近期增加，以及小腿僵紧或大脚趾背屈受限导致足底筋膜张力升高。',
      symptoms: '极具辨识度的“第一步痛”：睡了一觉或坐了半小时后，脚一沾地跟底刺痛如踩碎石，走几十步稍缓；傍晚久站后再度隐痛。',
      triggers: '晨起赤足踩硬地、跑步、跳绳、徒步与长时间硬地站立。',
      differentials: [
        { id: 'ach', note: '跟腱病痛在脚跟正后方，足底筋膜病痛在脚跟底面。' },
        { id: 'bone', note: '跟骨应力性骨折常表现为从左右两侧同时轻捏脚跟骨时剧烈深压痛（挤跟痛），且越走越痛、夜间静息亦痛。' }
      ],
      selfCheck: '确认最痛时刻是否为“晨起/久坐后第一步”，并留意平时在家是否习惯光脚踩硬地板；避免用极硬的按摩球死命猛踩跟骨骨面痛点。',
      trainingMod: '依据 JOSPT 2023 最新足跟痛临床指南：日常立即停掉赤足走硬地（家中改穿软硬适中、足跟微有缓冲和足弓承托的拖鞋），训练暂减跳绳与高跑量，采用针对足底筋膜的渐进重阻提踵（Rathleff 方案：卷毛巾垫于脚趾下方的慢速提踵）与温和足底筋膜牵伸。',
      alternatives: [
        '游泳、固定功率车（用足跟偏中足踩踏减少前掌压迫）',
        '脚趾下方垫卷毛巾的慢速重阻提踵（Rathleff Protocol，隔日 3 组 × 10–12 次）',
        '坐姿温和拉伸大脚趾背屈与小腿肌群（尤其起床下地前先做 30 秒）'
      ],
      rehab: [
        {
          stage: '阶段一 · 保护晨起第一步与基础舒缓',
          focus: '床边常备缓冲拖鞋，下床前先坐床沿轻做踝泵和温和扳动大脚趾舒展足底筋膜；必要时使用足弓贴扎（Low-Dye Taping）或温和足弓鞋垫减压。',
          criteria: '晨起第一步刺痛明显下降，日常短走舒适。'
        },
        {
          stage: '阶段二 · 高负荷渐进重阻重塑（Rathleff 方案）',
          focus: '赤脚将卷起的毛巾垫在五根脚趾下（让脚趾微上翘启动绞盘机制），进行极慢速提踵（3 秒上、停 2 秒、3 秒下），隔天练习，逐步从双腿过渡至单腿并背包渐进负重。',
          criteria: '单腿慢速提踵无明显跟底刺痛，次晨第一步痛基本消失。'
        },
        {
          stage: '阶段三 · 阶梯走跑回归',
          focus: '穿缓冲良好的跑鞋从短距平地走跑交替恢复，每周跑量增幅不超过 10%。',
          criteria: '跑后次晨起步无跟底刺痛反弹。'
        }
      ],
      returnToTrain: '足底筋膜病属于典型慢热型组织修复（通常需 8–16 周耐心管理）。坚持高负荷慢速提踵与足部保护，绝大多数人无需打封闭或手术即可稳步痊愈。',
      redFlags: '从两侧轻捏跟骨剧痛或夜间静息痛（排查跟骨应力骨折）、脚底麻木烧灼感沿足弓放射（排查跗管神经卡压），或伴双侧足跟肿痛与明显晨僵腰痛（排查脊柱关节炎附着点炎），请及时就医。'
    },
    refs: [
      { label: 'JOSPT 2023 足跟痛—足底筋膜炎临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/38037331/' },
      { label: 'Cleveland Clinic · Plantar Fasciitis', url: 'https://my.clevelandclinic.org/health/diseases/14709-plantar-fasciitis' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/38037331/',
    videoIds: ['toe', 'heel']
  },
  {
    id: 'met',
    areas: ['foot'],
    subRegions: ['前脚掌跖骨头下方'],
    name: '跖痛症（前脚掌承重痛）',
    en: 'Metatarsalgia',
    also: '前足痛 踩石子感 前脚掌灼痛',
    spot: '前脚掌第 2–4 跖骨头正下方肉垫处',
    lifts: '跑步 跳绳 提踵 箭步蹲 硬地跳跃',
    phases: ['推起/发力启动', '前脚掌蹬地推进或穿硬窄鞋久走时'],
    alert: false,
    severity: 'manage',
    clues: '前脚掌落地推进时出现酸痛、灼痛或像“袜子里藏了一颗小石子”的异物感，赤足踩硬地、穿窄头硬底鞋或高频前掌跑跳时尤为明显。',
    care: '先缩减前掌高冲击跳绳与跑步，检查跑鞋前掌是否过窄或缓冲已老化；若出现精准单根跖骨背侧压痛肿胀或脚趾麻木刺痛，应面诊排查跖骨应力骨折与莫顿神经瘤。',
    detail: {
      what: '跖痛症（Metatarsalgia）是对前脚掌跖骨头下方承重区疼痛的统称，背后可能涉及局部力学压力过大、跖板轻度劳损、趾间神经刺激（莫顿神经瘤）或早期跖骨骨应力反应。',
      anatomy: '主要累及前脚掌第 2 至第 4 跖骨头、下方脂肪垫、关节囊跖板及穿行其间的趾总神经。',
      whyGym: '突然改用前掌跑法、高频跳绳/双摇、穿鞋头偏窄挤压前足的鞋子、前掌缓冲耗尽的旧跑鞋，以及大重量提踵或箭步蹲后脚前掌过度受压。',
      symptoms: '前脚掌球部钝痛、灼烧感或“踩石子/袜子折皱感”，踮脚推进瞬间加重；若伴第 3、4 脚趾之间针刺或过电麻木，高度提示趾间神经受挤（莫顿神经瘤）。',
      triggers: '跳绳、前掌跑、大重量站姿提踵、过窄尖头鞋与薄底硬鞋久走。',
      differentials: [
        { id: 'bone', note: '跖骨应力性骨折通常表现为足背单根骨头精准压痛与足背轻度肿胀，单脚负重或静息隐痛更突出。' },
        { id: 'turf', note: '草地趾精准位于大脚趾（第一跖趾关节）根部，常有大脚趾猛然向上掰伤史。' }
      ],
      selfCheck: '检查常穿鞋履鞋头宽度是否挤压脚趾，并留意痛点是否伴脚趾间麻木或足背单一骨点压痛。',
      trainingMod: '暂时停用跳绳与高频前掌跑，更换鞋头宽敞、前掌缓冲良好的运动鞋，必要时在物理治疗师或足科指导下使用置于跖骨头“略后方”的硅胶跖骨垫分散压力；力量训练中将后脚折趾箭步蹲暂换为双脚平踏动作。',
      alternatives: [
        '双脚平踏的高箱深蹲、罗马尼亚硬拉、臀桥与坐姿轻缓足部活动'
      ],
      rehab: [
        {
          stage: '阶段一 · 前足减压与鞋具优化',
          focus: '换宽楦缓震鞋、避免赤足走硬地，每日做温和五指舒展与足内在肌激活（不引发前掌刺痛）。',
          criteria: '日常穿鞋步行前脚掌无“踩石子”或灼痛感。'
        },
        {
          stage: '阶段二 · 渐进负荷与小腿协调',
          focus: '逐步恢复平地提踵与短距平地慢跑，确保足趾自然舒展抓地而非蜷曲死抠鞋底。',
          criteria: '常规运动次日无前掌肿胀或灼痛。'
        }
      ],
      returnToTrain: '待日常快走与中低负荷下肢训练连续 2 周完全无痛后，循序加回短时跳绳与跑步。',
      redFlags: '足背局部肿胀与单根跖骨精准压痛（排查应力性骨折）、脚趾持续麻木发白，或大脚趾根部突发红肿热剧痛（排查痛风），请及时就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Metatarsalgia', url: 'https://my.clevelandclinic.org/health/articles/15890-metatarsalgia' },
      { label: 'NHS · Pain in the Ball of the Foot', url: 'https://www.nhs.uk/conditions/foot-pain/pain-in-the-ball-of-the-foot/' }
    ],
    url: 'https://my.clevelandclinic.org/health/articles/15890-metatarsalgia',
    videoIds: ['toe', 'heel']
  },
  {
    id: 'turf',
    areas: ['foot'],
    subRegions: ['大脚趾根部底面'],
    name: '大脚趾跖趾关节扭伤（草地趾）',
    en: 'Turf Toe (First MTP Joint Sprain)',
    also: '草地趾 大脚趾扭伤 第一跖趾关节痛',
    spot: '大脚趾根部正底面（跖板与籽骨区）',
    lifts: '冲刺 箭步蹲 分腿蹲 球类 搏击',
    phases: ['推起/发力启动', '大脚趾被迫大幅向上背伸瞬间'],
    alert: false,
    severity: 'assess',
    clues: '冲刺起跑、蹬地推进或大重量箭步蹲后脚撑地时，大脚趾被迫猛然向上掰过度背伸后，大脚趾根部底面肿痛，随后每走一步后脚蹬离地面时明显刺痛。',
    care: '立即停止冲刺、箭步蹲与跪姿折脚趾动作，日常穿硬底鞋限制大脚趾过度弯曲；若局部明显肿胀瘀青、完全不敢蹬地或怀疑伴籽骨骨折，应及时就医拍片。',
    detail: {
      what: '草地趾（Turf Toe）是大脚趾根部（第一跖趾关节）底面跖板、关节囊与侧副韧带因强迫过度背伸发生的扭伤或撕裂，因常发生于人造草坪高抓地力球鞋急停启动而得名。',
      anatomy: '累及第一跖趾关节底面的纤维软骨跖板、屈踇短肌腱及两块籽骨。',
      whyGym: '穿极软底鞋全力冲刺起跑、赤足做大重量后撤箭步蹲/保加利亚分腿蹲后脚过度折趾，或踢蹬硬物挫伤大脚趾。',
      symptoms: '大脚趾根部底面精准压痛与轻中度肿胀，向上扳动大脚趾或走路蹬地推进瞬间痛感剧烈。',
      triggers: '冲刺加速、箭步蹲后脚折趾、穿极软鞋打球急停。',
      differentials: [
        { id: 'gout', note: '痛风急性发作多无任何扭伤动作，常在深夜骤然红、肿、发烫、剧痛连被子都不敢碰。' },
        { id: 'met', note: '跖痛症多集中在第 2–4 跖骨头下方，而非大脚趾根部。' }
      ],
      selfCheck: '回忆是否有明确大脚趾向上折伤瞬间，并观察肿胀瘀青程度；不要反复用手把大脚趾往回硬掰测试。',
      trainingMod: '短期内停用冲刺、跳绳、箭步蹲与平板支撑折趾姿势；日常穿前掌刚性较好的硬底鞋（或加放碳纤维硬质鞋垫）显著减少步行时大脚趾背伸牵扯。',
      alternatives: [
        '平脚踩实的箱式深蹲、腿举、坐姿腿屈伸/弯举与上肢训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 限制过度背伸与保护愈合',
          focus: '轻度扭伤通常需要硬底鞋保护或防背伸贴扎 1–3 周；中重度（伴明显肿胀瘀青与完全不能蹬地）建议先至足踝骨科拍片排除籽骨骨折或跖板完全撕裂。',
          criteria: '正常穿鞋步行蹬地无大脚趾底面刺痛。'
        },
        {
          stage: '阶段二 · 温和恢复屈伸与足底抓力',
          focus: '坐姿无痛小幅主动屈伸大脚趾、温和毛巾抓趾及平地双腿过渡至单腿提踵，逐步恢复跑步与启动蹬地。',
          criteria: '双侧大脚趾推蹬力量对称，冲刺启动无痛。'
        }
      ],
      returnToTrain: 'I 度轻伤多在 2–3 周恢复；II 度部分撕裂常需 4–6 周以上，过早赤足冲刺极易迁延为慢性关节僵痛。',
      redFlags: '明显瘀青大肿、大脚趾关节明显错位不稳或完全不能承重蹬地，请及时就医拍片。'
    },
    refs: [
      { label: 'Cleveland Clinic · Turf Toe', url: 'https://my.clevelandclinic.org/health/diseases/17590-turf-toe' },
      { label: 'AAOS OrthoInfo · Turf Toe', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/turf-toe/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/17590-turf-toe',
    videoIds: ['toe']
  },
  {
    id: 'gout',
    areas: ['foot', 'ankle', 'knee'],
    subRegions: ['大脚趾根部底面', '踝关节正前方（屈踝夹痛）', '髌骨周围或后方'],
    name: '痛风急性发作与急性关节炎（含感染排查）',
    en: 'Acute Gout & Inflammatory / Septic Arthritis Screen',
    also: '关节红肿热痛 痛风 化脓性关节炎 假性痛风',
    spot: '最常突发于大脚趾根部，也可累及脚踝、足背或膝关节',
    lifts: '静息 夜间 脱水后 高强度训练次日',
    phases: ['日常动作或静息'],
    alert: true,
    severity: 'urgent',
    clues: '并无明显外伤扭伤，单个关节（尤其大脚趾根部、脚踝或膝盖）在数小时内（常在深夜）突然剧烈疼痛、显著红肿、皮温发烫，轻微碰触甚至盖被子都难以忍受。',
    care: '应当日就医明确病因并规范抗炎治疗；特别提醒：即便既往有痛风史，只要伴随发烧、寒战、全身乏力或附近皮肤有破口，必须立即急诊优先排除危及关节的化脓性（感染性）关节炎！',
    detail: {
      what: '急性痛风是血尿酸升高析出的尿酸盐结晶在关节内触发的猛烈急性炎症反应；但单个关节突发红、肿、热、剧痛还可能是化脓性细菌感染、假性痛风或其他炎性关节炎，必须由临床医生鉴别处理。',
      anatomy: '最经典受累部位是第一跖趾关节（大脚趾根），其次为中足、踝关节与膝关节。',
      whyGym: '高强度训练后大量出汗脱水、剧烈减脂导致短期内血尿酸剧烈波动、叠加饮酒或高嘌呤饮食，常在夜间诱发痛风急性发作。',
      symptoms: '起病极急（往往 12–24 小时达痛感顶峰），受累关节明显发红、肿胀发亮、摸起来发烫、静息剧痛。',
      triggers: '夜间静息突发、重度脱水、饮酒、剧烈代谢波动。',
      differentials: [
        { id: 'turf', note: '草地趾一定有明确的大脚趾向上折伤过程，而痛风多无任何外伤却在夜间突发剧烈红热肿痛。' }
      ],
      selfCheck: '立即测量体温并观察关节表面是否明显发红发烫、有无皮肤破损；切勿热敷、泡热水澡或用力揉搓红肿关节。',
      trainingMod: '急性发作期完全暂停受累肢体负重训练，适当抬高患肢、保持充足饮水，尽早就医规范用药控制炎症。',
      alternatives: [
        '待急性红肿热痛完全消退后再循序恢复运动，并配合内科/风湿免疫科进行长期尿酸与代谢管理'
      ],
      rehab: [
        {
          stage: '急性消炎与长期预防',
          focus: '由医生明确排除感染后规范使用急性抗炎药物；日常坚持规律补水、循序减脂（避免极端断食脱水）并在医生评估下规范控尿酸。',
          criteria: '关节红热肿痛完全消退后再逐步重启低冲击运动。'
        }
      ],
      returnToTrain: '待急性发作完全平息（通常 1–2 周）且日常行走无压痛后，再平稳恢复力量与有氧训练。',
      redFlags: '单关节突发红肿热剧痛伴发烧（≥38℃）、寒战、心跳加快、全身明显不适，或关节附近有伤口/近期关节腔穿刺史，请立即急诊排查化脓性关节炎。'
    },
    refs: [
      { label: 'NHS · Gout Symptoms & Treatment', url: 'https://www.nhs.uk/conditions/gout/' },
      { label: 'Cleveland Clinic · Gout', url: 'https://my.clevelandclinic.org/health/diseases/4755-gout' }
    ],
    url: 'https://www.nhs.uk/conditions/gout/',
    videoIds: []
  },
  {
    id: 'doms',
    areas: ['all'],
    subRegions: ['刚训练过的目标肌群'],
    name: '延迟性肌肉酸痛（DOMS）',
    en: 'Delayed Onset Muscle Soreness (DOMS)',
    also: 'DOMS 训练后酸痛 练腿第二天酸',
    spot: '刚训练过的双侧对称目标肌腹（而非单个关节深处）',
    lifts: '深蹲 硬拉 卧推 跑步 离心训练',
    phases: ['训练后或次晨'],
    alert: false,
    severity: 'manage',
    clues: '尝试全新动作、久休复训或加大离心负荷后，通常在 12–24 小时后开始出现弥漫性肌肉酸胀、按压发紧与轻度僵硬，多在 24–72 小时达峰，随后 3–5 天内自然逐步消退。',
    care: '属于正常的良性肌肉适应反应，无需过度焦虑；适度轻负荷有氧、温和活动、充足睡眠与蛋白质补充更有助于舒缓；但若伴异常剧痛、肢体剧烈硬肿、极度无力或深茶色尿，须立即急诊排除横纹肌溶解。',
    detail: {
      what: '延迟性肌肉酸痛（DOMS）是不习惯的运动（尤其是离心拉长负荷）引起肌纤维超微结构轻微重塑与局部炎症适应的良性生理过程。需要澄清的是：没有 DOMS 不代表训练无效，过度追求“每次练完都走不动路”反而不利于长期进步。',
      anatomy: '主要表现为双侧对称训练肌群的肌腹弥漫性酸胀，不局限于某一个关节缝或骨突尖锐痛。',
      whyGym: '长时间停训后首次回归立刻上大重量、突然引入新离心动作（如保加利亚分腿蹲、罗马尼亚硬拉、北欧挺）或一次性陡增训练总组数。',
      symptoms: '训练当下往往并无锐痛，隔天早晨才逐渐觉得酸紧，轻度活动热身后感觉略松快，数日内稳步好转。',
      triggers: '新动作、久休复训、高容量离心训练、下坡长跑。',
      differentials: [
        { id: 'rhab', note: '横纹肌溶解表现为远超正常酸痛的极端剧痛、肌群异常肿硬、显著无力，部分患者尿液呈浓茶或可乐色（但尿色正常也不能完全排除），属于内科急症。' },
        { id: 'ham', note: '肌肉拉伤多在训练瞬间单侧突发锐痛，而 DOMS 延迟出现且通常双侧对称。' }
      ],
      selfCheck: '核对三点是否符合良性 DOMS：延迟出现、双侧肌腹对称、尿色清亮且 72 小时后呈明显好转趋势。',
      trainingMod: '酸痛明显期可安排错峰训练其他未疲劳肌群，或对酸痛部位做极轻强度的主动恢复（散步、低阻骑行、轻度动态活动），保证睡眠与足量饮水、蛋白质摄入。',
      alternatives: [
        '低强度步行、温和低阻功率车与错峰分化训练'
      ],
      rehab: [
        {
          stage: '预防与科学渐进',
          focus: '久休复训或引入新动作的第一周，主动把总组数与强度降至常规的 50%–60%（利用“重复 bout 效应”让肌肉温和建立适应），能大幅减少不必要的剧烈酸痛。',
          criteria: '酸痛在 3–5 天内平稳消退，正常继续下一周期训练。'
        }
      ],
      returnToTrain: '轻度酸痛期间即可进行中低强度训练，待肌力与关节灵活度基本恢复即可正常推进计划。',
      redFlags: '远超常规的剧烈肌痛与持续肿胀发硬、关节几乎无法屈伸、恶心呕吐、尿量明显减少或尿液呈深茶色/酱油色，请立即前往急诊排查横纹肌溶解。'
    },
    refs: [
      { label: 'Cleveland Clinic · Delayed Onset Muscle Soreness (DOMS)', url: 'https://my.clevelandclinic.org/health/symptoms/delayed-onset-muscle-soreness' },
      { label: 'NHS · How to Recover After Exercise', url: 'https://www.nhs.uk/live-well/exercise/' }
    ],
    url: 'https://my.clevelandclinic.org/health/symptoms/delayed-onset-muscle-soreness',
    videoIds: []
  },
  {
    id: 'rhab',
    areas: ['all'],
    subRegions: ['高强度训练过的肌群'],
    name: '运动性横纹肌溶解（优先排除急症）',
    en: 'Exertional Rhabdomyolysis',
    also: '横纹肌溶解 酱油尿 茶色尿 动感单车肌溶',
    spot: '刚刚经历超高负荷训练的大肌群（最常为双侧大腿或双臂）',
    lifts: '动感单车 深蹲 高容量训练 引体向上 突击体能',
    phases: ['训练后或次晨'],
    alert: true,
    severity: 'urgent',
    clues: '久未运动却突然经历极高容量或极高强度训练（如新手首节高强度动感单车、上百个深蹲/波比跳/离心引体）后，出现远超正常酸痛的剧烈肌痛、肢体明显肿胀绷硬、异常无力，部分人尿液变为浓茶或可乐色（但尿色暂时正常也不能排除）。',
    care: '立即停止运动，切勿抱侥幸心理只在家喝水硬扛；高度疑似时应当日立即前往急诊查血肌酸激酶（CK）与肾功能，并主动告知医生近期运动细节。',
    detail: {
      what: '运动性横纹肌溶解（Exertional Rhabdomyolysis）是骨骼肌细胞在极端超负荷运动（常叠加高温脱水）下发生急性崩解，大量肌红蛋白、钾离子等细胞内容物涌入血液，可能引发急性肾损伤与致命性电解质紊乱的内科急症。',
      anatomy: '可发生于任何承受超限重复离心的肌群，最常见于股四头肌（动感单车/百次深蹲）与肱二头肌（大负荷离心引体/弯举）。',
      whyGym: '几乎清一色源于“体能基础与单次训练量严重脱节”：例如长期久坐新手第一天就猛蹬 45 分钟高阻力动感单车、跟练极限网红百次深蹲挑战，或高温高湿环境下脱水硬撑。',
      symptoms: '经典三联征（不必同时齐备）：① 远超以往 DOMS 的剧烈持续肌痛与明显肿胀紧绷；② 显著肌无力（如完全蹲不下、手臂直不起来）；③ 尿液呈深黄、红茶或可乐色、尿量减少；有时伴恶心、乏力或低热。',
      triggers: '新手突击高强度动感单车、极限百次深蹲/波比跳、脱水高温高容量离心训练。',
      differentials: [
        { id: 'doms', note: '普通 DOMS 通常肿胀轻微、无深茶色尿、日常基本功能保留且 72 小时后明显减轻；若肿痛异常夸张且持续加重，务必查血 CK 客观鉴别。' }
      ],
      selfCheck: '观察尿液颜色与尿量、受累肌群是否出现肉眼可见的明显肿胀发硬与活动受限；切勿自行大量服用非甾体解热镇痛药（如布洛芬，在脱水与肌红蛋白升高时可能加重肾损伤！）。',
      trainingMod: '一旦怀疑立即停训并直接急诊抽血（肌酸激酶 CK、电解质、肾功能与尿常规），早期规范静脉补液是保护肾脏最有效措施。',
      alternatives: [
        '确诊后严格遵临床内科/急诊医嘱住院或随访治疗，待各项化验完全正常后按医学阶梯回归指引极缓慢重启轻度活动'
      ],
      rehab: [
        {
          stage: '医学治疗与安全复训',
          focus: '待血 CK 与肾功能完全恢复正常、肌痛肿胀彻底消退并经医生确认无潜在代谢肌病风险后，再从极低强度步行与低容量适应性训练分周重启，严守“循序渐进 + 充分补水”铁律。',
          criteria: '临床指标完全恢复正常并获主治医生复训许可。'
        }
      ],
      returnToTrain: '遵循专科医师复查结果，切勿在指标未完全回落前仓促重返高强度训练。',
      redFlags: '远超常规的剧烈肌肉肿痛与无力、尿液变深如茶色或酱油色、尿量显著减少、恶心呕吐或头晕乏力，立即急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Rhabdomyolysis', url: 'https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis' },
      { label: 'NCBI StatPearls · Exertional Rhabdomyolysis', url: 'https://www.ncbi.nlm.nih.gov/books/NBK448168/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis',
    videoIds: []
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = conditionsAnkle;
}
