// 头颈、上背、腰背、腹股沟与髋臀运动损伤（共 22 条）
// 本内容仅作运动医学科普与鉴别线索参考，不替代临床查体与诊断。

const conditionsTrunk = [
  {
    id: 'head',
    areas: ['head'],
    subRegions: ['后枕部与太阳穴', '前额与双侧搏动痛'],
    name: '运动性头痛',
    en: 'Exercise-Induced Headache (Primary / Secondary Exertion Headache)',
    also: '用力性头痛 举重头痛 瓦尔萨尔瓦头痛',
    spot: '双侧头部、后枕部或太阳穴搏动性胀痛',
    lifts: '深蹲 硬拉 腿举 卧推 跑步',
    phases: ['推起/发力启动', '训练后或次晨'],
    alert: true,
    severity: 'urgent',
    clues: '在大重量憋气发力（如深蹲、硬拉、腿举）过程中或刚结束时突发双侧搏动性或炸裂感头痛；首次发作不能直接归为良性，需先排除脑血管等继发原因。',
    care: '立即停止训练；如呈“雷击样”突然爆发剧痛，或伴晕厥、颈强直、呕吐、视物重影、口齿不清，请立即呼叫急救；即便较轻，首次出现也建议当日就医评估。',
    detail: {
      what: '运动性头痛分为原发性（良性、多与剧烈用力时颅内静脉压一过性骤升和颈枕肌紧张有关）与继发性（背后存在脑血管畸形、动脉瘤、蛛网膜下腔出血或颈动脉夹层等严重病因）。两者仅靠主观感受无法在首次发作时自行区分。',
      anatomy: '涉及颅内痛敏血管、硬脑膜、颈枕过渡肌群（枕下肌群）及颅内压调节机制。',
      whyGym: '大重量深蹲、硬拉或腿举时过度用力憋气（过度瓦尔萨尔瓦呼吸）导致胸腹腔与颅内压瞬间飙升，叠加脱水、高温、过度疲劳或颈部后仰耸肩紧绷，常触发运动性头痛。',
      symptoms: '原发性多表现为双侧搏动性头痛，持续数分钟至数小时，随后数天再次用力可能复发；继发性常呈突发极重剧痛并伴神经系统异常表现。',
      triggers: '大重量腿举、深蹲、硬拉、高强度间歇冲刺。',
      differentials: [
        { id: 'neck2', note: '颈源性头痛多由单侧后颈向上牵涉至枕部或眼眶，呈钝痛且随颈部姿势变化，通常非用力瞬间炸裂样起病。' }
      ],
      selfCheck: '首次发生时请立即终止训练、静坐放松、补充水分并留意是否伴随任何视觉、语言、平衡或颈项僵硬异常。',
      trainingMod: '未完成医学排查前暂停高强度力量与憋气训练；经医生排除继发性病因后，需至少温和过渡 1–2 周，恢复时优先纠正过度闭气、充分热身与补水。',
      alternatives: [
        '排除继发原因后，前期从低强度有氧与轻重量匀速呼气发力训练逐步重启'
      ],
      rehab: [
        {
          stage: '医学排查优先',
          focus: '首次用力性头痛、40 岁以上新发或伴随任何神经伴随症状者，建议至神经内科或急诊完成必要评估。',
          criteria: '明确排除继发性病因后，调整发力呼吸节奏、降低单次憋气时间并做好颈肩放松。'
        }
      ],
      returnToTrain: '在医学确认良性且连续 1–2 周无头痛发作后，从 50%–60% 原负荷、严格配合呼吸（发力中段平稳呼气、避免长时间死憋气）循序回归。',
      redFlags: '数秒内达到顶峰的“雷击样”剧烈头痛、剧烈呕吐、意识模糊、视物重影、口角歪斜、单侧肢体无力或颈部僵硬不能低头，请立即呼叫急救。'
    },
    refs: [
      { label: 'Cleveland Clinic · Exertion Headaches', url: 'https://my.clevelandclinic.org/health/diseases/21959-exertion-headaches' },
      { label: 'NHS · Headaches Red Flags', url: 'https://www.nhs.uk/symptoms/headaches/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21959-exertion-headaches',
    videoIds: []
  },
  {
    id: 'neck2',
    areas: ['neck', 'back'],
    subRegions: ['后颈与颈肩交界', '颈侧斜方肌上束'],
    name: '颈部肌肉过载与劳损',
    en: 'Cervical Muscle Strain & Overload',
    also: '斜方肌紧张 落枕 颈部拉伤 扛杠颈痛',
    spot: '后颈、颈肩交界至斜方肌上部',
    lifts: '深蹲 推举 划船 硬拉 侧平举',
    phases: ['顶峰/末端角度', '训练后或次晨'],
    alert: false,
    severity: 'manage',
    clues: '硬拉/划船时习惯抬头看镜、过头推举耸肩代偿或深蹲扛杠位置偏高后，出现后颈至肩上方酸紧与转头受限，但通常无手臂放射麻木。',
    care: '避免杠铃直接压迫第 7 颈椎棘突及负重中强行仰头；若伴随头晕、视物异常、外伤或沿手臂放射的过电麻木，应停训并就医。',
    detail: {
      what: '颈部肌肉过载指斜方肌上部、肩胛提肌及颈后伸肌群因持续不良对线、耸肩代偿或直接压迫引发的急性痉挛或慢性酸紧，是健身人群中非常常见的良性颈部不适。',
      anatomy: '主要涉及上斜方肌、肩胛提肌、头夹肌及深层颈屈肌（常相对薄弱）。',
      whyGym: '常见技术诱因包括：硬拉启动时仰头看镜导致颈椎过度后伸、侧平举/划船代偿耸肩、卧推时习惯抬头离凳，以及高杠深蹲把杠铃直接放在颈椎骨突上而非斜方肌肌腹上。',
      symptoms: '局限于后颈及颈肩交界的发紧、酸痛或“卡住”样转头受限，常在训练结束冷却后或次日清晨最明显，局部温热与温和活动后多有缓解。',
      triggers: '抬头硬拉、耸肩划船与侧平举、卧推抬头、杠铃压颈深蹲。',
      differentials: [
        { id: 'nerve', note: '颈神经根受刺激除颈肩痛外，特征是沿手臂向下窜痛、针刺或手指麻木，甚至特定肌力下降。' },
        { id: 'trap', note: '上背肌劳损更偏两肩胛骨之间，颈部过载更靠枕骨至锁骨上方。' }
      ],
      selfCheck: '观察不适是否局限在颈肩局部且随着温和热身减轻，确认双手无麻木、无握力下降及无眩晕感。',
      trainingMod: '训练中保持“收下巴、目光随躯干角度自然移动”的中立颈椎姿势（硬拉看地面斜前方而非正前方镜子）；卧推全程后脑勺轻贴凳面；深蹲将杠铃稳放于收紧的斜方肌肉垫上，或暂改腿举/高脚杯深蹲。',
      alternatives: [
        '高脚杯深蹲、腿举替代背杠深蹲',
        '胸托划船（减少颈部代偿悬吊）',
        '坐姿轻收下巴与肩胛下沉控制练习'
      ],
      rehab: [
        {
          stage: '阶段一 · 缓解痉挛与温和活动',
          focus: '坐姿轻收下巴（深层颈屈肌激活）与无痛范围内缓慢左右转头，配合温热敷放松表层痉挛肌群，避免暴力甩头或强掰颈椎。',
          criteria: '日常转头基本对称顺畅，静息紧绷感消退。'
        },
        {
          stage: '阶段二 · 纠正颈肩发力习惯',
          focus: '结合肩胛后收下沉与中下斜方肌强化，在划船、推举中主动避免耸肩代偿。',
          criteria: '恢复常规拉推训练后次晨无颈部发僵。'
        }
      ],
      returnToTrain: '多数单纯肌肉过载在调整姿势与温和活动 3–7 天后明显缓解，次晨转头顺畅即可逐步恢复常规负荷。',
      redFlags: '车祸或摔伤等明确颈部外伤、伴随头晕恶心、走路不稳、沿手臂放射电击痛或手部麻木无力，或伴发烧剧烈头痛，请及时就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Neck Pain', url: 'https://my.clevelandclinic.org/health/diseases/21179-neck-pain' },
      { label: 'NHS Inform · Neck Exercises & Advice', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21179-neck-pain',
    videoIds: ['chin', 'blade']
  },
  {
    id: 'nerve',
    areas: ['neck', 'shoulder', 'arm', 'forearm', 'hand'],
    subRegions: ['沿肩臂放射的条索感', '后颈与颈肩交界'],
    name: '颈神经根受刺激（神经根型颈椎病）',
    en: 'Cervical Radiculopathy',
    also: '颈椎病 神经根压迫 手臂放射痛 颈椎间盘突出',
    spot: '颈肩向肩胛内侧、上臂、前臂乃至特定手指放射',
    lifts: '推举 深蹲 划船 卧推',
    phases: ['顶峰/末端角度', '日常动作或静息'],
    alert: true,
    severity: 'assess',
    clues: '锐痛、灼烧感或过电样麻刺沿颈肩向手臂和特定手指放射，有时颈部本身疼痛并不突出，反而表现为肩胛骨内侧深处酸痛或单侧推拉无力。',
    care: '立即停止轴向负重（如背杠深蹲、站姿过头推举）并尽快至脊柱外科或康复科评估；若出现进行性手臂无力、双手精细动作变笨或走路发飘不稳，需及时就医。',
    detail: {
      what: '颈神经根受刺激（Cervical Radiculopathy）是指颈椎间盘突出或椎间孔骨质增生对颈神经根造成机械压迫与化学炎症刺激，引起对应支配区域的放射痛、感觉异常或肌力减退。',
      anatomy: '最常见累及 C5–C6、C6–C7 颈椎节段及其穿出的 C6、C7 神经根，对应支配拇指/食指或中指感觉及二头肌/三头肌力量。',
      whyGym: '大重量轴向压缩（背杠深蹲、大重量过头推举）、颈椎在负重下突然侧屈或过伸（如借力推举仰头）以及长期伏案低头导致的颈椎间盘退变，均可诱发急性神经根激惹。',
      symptoms: '典型表现为单侧颈肩痛沿特定条带向手臂、手掌或个别手指放射，伴针刺、过电或麻木感；颈部向患侧后仰旋转时常诱发加重，而把手轻搭在头顶有时能短暂减轻牵拉痛。',
      triggers: '背杠深蹲、过头推举、大重量耸肩、硬拉抬头以及长时间低头看手机。',
      differentials: [
        { id: 'tos', note: '胸廓出口综合征常在高举手臂维持时诱发整臂沉重与尺侧麻木，而非颈部微动引发的单一皮节放射。' },
        { id: 'imp', note: '肩峰下疼痛通常局限于肩外侧至上臂中段，一般不过肘，更不引起手指麻木。' },
        { id: 'carp', note: '腕管综合征无颈部活动诱发特征，麻木局限于手掌前三指半。' }
      ],
      selfCheck: '清晰记录麻木精确到哪几根手指、哪种颈部姿势会加重或减轻症状，以及对比左右手推拉是否有明显单侧无力；切勿自行用力向患侧按压头顶或暴力牵引颈部。',
      trainingMod: '急性放射期全面暂停背杠深蹲、站姿推举、大重量硬拉及任何引发手臂串麻的动作；保持日常颈椎中立位（调整电脑屏幕高度、选合适高度枕头）。',
      alternatives: [
        '下肢训练改用固定器械（如坐姿腿屈伸、腿弯举、轻负荷腿举，确保头颈放松不顶靠）',
        '步行等温和低冲击有氧活动维持全身循环'
      ],
      rehab: [
        {
          stage: '评估与急性神经减压',
          focus: '建议面诊明确受累节段与肌力状态；多数无严重脊髓受压或进行性肌力丧失的神经根刺激经保守治疗（药物消炎、物理治疗师指导下的颈椎温和牵引与胸椎/肩胛稳定训练）可在数周至数月缓解。',
          criteria: '手臂放射痛与麻木逐渐向近端回缩（向心化趋势），夜间睡眠平稳。'
        },
        {
          stage: '姿势控制与渐进回归',
          focus: '强化深层颈屈肌与中下斜方肌，待放射症状完全消失后，先从无轴向压颈的器械和哑铃训练逐步恢复。',
          criteria: '日常与轻中负荷训练均无放射麻刺感。'
        }
      ],
      returnToTrain: '待放射痛和麻木基本消退、双侧肌力对称后，再经医生或治疗师评估逐步回归中等负荷自由重量，大重量背杠与过头举应最后谨慎测试。',
      redFlags: '走路踩棉花感或步态不稳、双手系扣子/拿筷子明显变笨拙（提示脊髓受压可能）、单侧手臂进行性肌力明显下降或肌肉萎缩，请立即前往脊柱外科或神经外科就诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Cervical Radiculopathy', url: 'https://my.clevelandclinic.org/health/diseases/22639-cervical-radiculopathy-pinched-nerve' },
      { label: 'AAOS OrthoInfo · Cervical Radiculopathy', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/22639-cervical-radiculopathy-pinched-nerve',
    videoIds: []
  },
  {
    id: 'trap',
    areas: ['back', 'neck'],
    subRegions: ['肩胛骨内侧缘之间', '胸椎中段'],
    name: '上背部肌肉劳损与胸椎源性酸痛',
    en: 'Upper Back Strain & Thoracic Myofascial Pain',
    also: '菱形肌酸痛 中斜方肌劳损 膏肓痛 胸椎僵硬',
    spot: '两肩胛骨之间或胸椎中段两侧',
    lifts: '划船 硬拉 引体向上 深蹲',
    phases: ['推起/发力启动', '训练后或次晨'],
    alert: false,
    severity: 'manage',
    clues: '背部拉举容量突增或久坐含胸后，两肩胛骨之间出现闷酸、紧绷或局部压痛，挺胸、旋转躯干或深吸气时感觉发紧；需留意该处也可能是颈椎或内脏牵涉痛的位置。',
    care: '先缩减诱发酸痛的大重量拉举，结合胸椎温和活动与肩胛控制练习；若突发撕裂样剧烈背痛或伴胸闷气短，请立即呼叫急救。',
    detail: {
      what: '上背部肌肉劳损通常涉及肩胛骨之间的菱形肌、中下斜方肌与胸段竖脊肌的疲劳性过载或筋膜激痛，常叠加胸椎僵硬与长期伏案圆肩背景。',
      anatomy: '主要涉及胸椎（T1–T12）、肋椎关节、菱形肌、中下斜方肌与竖脊肌胸段。',
      whyGym: '大重量硬拉中胸椎被迫圆背代偿、高频次划船与引体向上恢复不足，或胸椎灵活性差导致肩胛稳定肌持续处于拉长离心疲劳状态。',
      symptoms: '两肩胛骨内侧缘之间酸胀、发沉或点状紧痛，温和伸展与肩胛活动后常感到舒缓，通常无上肢麻木。',
      triggers: '大重量常规硬拉、俯身杠铃划船、高频引体向上及长时间圆肩久坐。',
      differentials: [
        { id: 'nerve', note: '颈椎 C5–C7 神经根刺激早期常表现为单侧肩胛内侧深处钻痛，随后可出现手臂放射麻木。' },
        { id: 'scap', note: '若伴随明显抬臂耸肩或肩胛下角翘起，需同步排查肩胛运动障碍。' }
      ],
      selfCheck: '观察疼痛是否随温和胸椎旋转、肩胛后收而改变，且不伴胸闷、呼吸困难或发热。',
      trainingMod: '短期内将俯身杠铃划船替换为胸托划船（减少下背与上背静力抗阻负荷），降低硬拉重量并确保启动前主动收紧背阔肌与稳定胸椎。',
      alternatives: [
        '胸托器械划船与坐姿中立握划船',
        '泡沫轴温和胸椎伸展与侧卧开书旋转（Open Book）',
        '轻阻弹力带面拉与肩胛后收练习'
      ],
      rehab: [
        {
          stage: '阶段一 · 恢复胸椎活动与缓解紧绷',
          focus: '每日进行温和胸椎旋转、猫牛式伸展及无痛肩胛后收控制，减少连续伏案静态负荷。',
          criteria: '深呼吸与日常转身时肩胛间紧痛明显减轻。'
        },
        {
          stage: '阶段二 · 强化耐力与姿态稳定',
          focus: '以中等次数（12–15 次）平稳完成胸托划船、俯身 Y/T 举，逐步恢复常规大重量背部拉举。',
          criteria: '拉举训练次日上背仅呈正常肌肉微酸，无刺痛卡紧。'
        }
      ],
      returnToTrain: '症状平复且中低负荷胸托划船连续 2 次无痛反弹后，即可循序恢复常规硬拉与俯身划船。',
      redFlags: '突然爆发的撕裂样剧烈背痛、伴随胸闷压榨感、呼吸困难、冷汗，或伴随持续夜间静息剧痛、发热、不明原因体重下降，请立即就医或呼叫急救。'
    },
    refs: [
      { label: 'Cleveland Clinic · Upper Back Pain', url: 'https://my.clevelandclinic.org/health/symptoms/22866-upper-back-pain' },
      { label: 'Berkshire NHS · Mid-Back Pain Self-Management', url: 'https://www.berkshirehealthcare.nhs.uk/advice/mid-back-pain' }
    ],
    url: 'https://my.clevelandclinic.org/health/symptoms/22866-upper-back-pain',
    videoIds: ['blade', 'raise']
  },
  {
    id: 'rib',
    areas: ['chest'],
    subRegions: ['胸骨旁与肋软骨区'],
    name: '肋软骨炎（胸壁软骨炎症）',
    en: 'Costochondritis',
    also: '胸骨旁痛 胸壁痛 肋骨连接处痛',
    spot: '胸骨边缘与肋软骨连接处（常在第 2–5 肋）',
    lifts: '双杠臂屈伸 卧推 飞鸟 俯卧撑',
    phases: ['下放/离心底部', '深呼吸或转身时'],
    alert: true,
    severity: 'urgent',
    clues: '深呼吸、咳嗽、转体或做双杠臂屈伸/卧推时胸骨旁出现局部锐痛或压痛；但必须明确：按压会痛并不能排除心肺急症。',
    care: '任何新发胸痛均应优先就医排除心脏和肺部问题；若伴胸闷压榨感、气短、冷汗、恶心或向手臂/下颌放射，请立即呼叫急救。',
    detail: {
      what: '肋软骨炎（Costochondritis）是指连接肋骨与胸骨的软骨关节出现无菌性炎症，属于良性胸壁肌肉骨骼疼痛。在健身人群中，深度双杠臂屈伸是极具代表性的机械诱因。',
      anatomy: '主要累及胸骨两侧第 2 至第 5 胸肋软骨关节，常无明显局部皮肤红肿。',
      whyGym: '大重量或极限深度的双杠臂屈伸、大行程哑铃飞鸟及卧推杠铃触胸撞击，会对胸骨与肋软骨连接处产生显著的剪切与牵拉应力。',
      symptoms: '胸骨边缘偏一侧或双侧局限压痛，咳嗽、深吸气、卧推撑起或双臂用力向内挤压胸前时疼痛加剧。',
      triggers: '深度负重双杠臂屈伸、哑铃飞鸟、大重量卧推、仰卧拉举（Pullover）。',
      differentials: [
        { id: 'pec', note: '胸大肌撕裂痛在胸外侧与腋前褶皱，伴急性撕裂感与瘀青；肋软骨炎紧贴胸骨正中边缘。' }
      ],
      selfCheck: '若为首次发作的胸痛，请勿自行按压确诊为“软骨炎”，应先完成医学排查以排除心肺病因。',
      trainingMod: '在医生明确诊断为单纯肋软骨炎后，暂停双杠臂屈伸、飞鸟与大重量卧推 2–4 周；日常避免强行含胸或用力扩胸牵拉胸骨。',
      alternatives: [
        '明确诊断后，先以完全不刺激胸壁的下肢与步行训练为主',
        '恢复推举时从极温和的弹力带或窄幅俯卧撑起步，长期避免双杠臂屈伸过度下沉'
      ],
      rehab: [
        {
          stage: '排除心肺病因与温和恢复',
          focus: '经临床确诊为良性肋软骨炎后，减少胸壁高剪切负荷，配合温和胸椎伸展与腹式呼吸，多数在数周内自限缓解。',
          criteria: '深呼吸、转体与轻度胸推完全无胸骨旁刺痛。'
        }
      ],
      returnToTrain: '待深呼吸、咳嗽与日常撑起连续 1–2 周完全无痛后，从轻负荷受控行程卧推逐步恢复，最后再谨慎评估是否需要重新引入双杠臂屈伸。',
      redFlags: '持续或加重的胸闷压榨感、胸痛放射至左臂/双臂/下颌/背部、伴呼吸困难、大汗、头晕恶心或晕厥，请立即呼叫急救。'
    },
    refs: [
      { label: 'NHS · Costochondritis', url: 'https://www.nhs.uk/conditions/costochondritis/' },
      { label: 'Cleveland Clinic · Costochondritis', url: 'https://my.clevelandclinic.org/health/diseases/22167-costochondritis' }
    ],
    url: 'https://www.nhs.uk/conditions/costochondritis/',
    videoIds: []
  },
  {
    id: 'disc',
    areas: ['low', 'glute', 'ham'],
    subRegions: ['腰椎正中深处', '沿臀腿向下放射'],
    name: '腰椎间盘突出与椎间盘源性腰痛',
    en: 'Lumbar Disc Herniation & Discogenic Low Back Pain',
    also: '腰突 椎间盘膨出 弯腰腰痛 屈曲不耐受',
    spot: '下腰正中深处，刺激神经根时可沿臀部向单侧下肢放射',
    lifts: '硬拉 深蹲 腿举 俯身划船 仰卧起坐',
    phases: ['下放/离心底部', '推起/发力启动', '久坐弯腰或晨起时'],
    alert: true,
    severity: 'assess',
    clues: '硬拉或深蹲底部腰椎弓背受力后出现下腰深处钝痛或锐痛，久坐、弯腰穿袜、咳嗽打喷嚏时加重；若刺激神经根则向下肢放射麻痛。',
    care: '急性期先暂停负重屈曲与大重量轴向负荷，尽量保持短时轻步行等舒适日常活动而非绝对卧床；如伴会阴麻木、大小便异常或足下垂无力，立即急诊。',
    detail: {
      what: '腰椎间盘由外层坚韧纤维环和中央髓核构成。反复高负荷脊柱屈曲可引起纤维环微裂（椎间盘源性腰痛），若髓核向外膨出或突出并压迫刺激神经根，则形成腰椎间盘突出症。需要强调的是，影像上的“膨出/突出”在无痛人群中也常见，且多数症状性突出可通过规范保守康复逐步吸收和缓解。',
      anatomy: '最常发生于承重最大的 L4–L5 与 L5–S1 椎间盘，邻近腰骶神经根与硬膜囊。',
      whyGym: '典型生物力学诱因是大重量硬拉启动时腰椎明显弯弓（脊柱屈曲叠加剪切力）、深蹲底部大幅“屁股眨眼”（骨盆后倾导致腰椎屈曲）、腿举下放过深让尾骨卷离靠垫，以及高疲劳期强冲极限重量。',
      symptoms: '常表现为典型“屈曲不耐受”：久坐（尤其低软沙发）、早晨起床第一小时弯腰洗脸、咳嗽打喷嚏时腰深处痛感加重，站立或温和步行反而略感轻松；若累及神经根，则出现沿臀后、大腿后外侧至小腿足部的电击样放射痛或麻木。',
      triggers: '弓背硬拉、大重量深蹲底部骨盆后倾、腿举下放过深、负重屈躯仰卧起坐及长时间弯腰搬重物。',
      differentials: [
        { id: 'facet', note: '腰椎小关节相关疼痛往往表现为“后伸不耐受”（久站、后仰、过头推举拱腰更痛，坐下微前倾反而略缓解）。' },
        { id: 'back', note: '单纯腰背肌拉伤痛感更偏脊柱两侧浅表肌肉，通常无咳嗽加重或向膝以下放射的神经症状。' },
        { id: 'piri', note: '深臀/梨状肌综合征痛点主要在臀部深处，腰椎本身活动往往无明显深部中线痛。' }
      ],
      selfCheck: '观察哪种日常体位让你明显更舒服（如短时平稳步行、俯卧垫枕放松），以及是否出现向小腿足部延伸的麻木或单脚勾脚/踮脚无力。切勿强行做大幅弯腰摸脚尖测试。',
      trainingMod: '急性期遵循 JOSPT 2021 低背痛指南原则：避免绝对长期卧床，维持无痛短时步行；暂停大重量常规硬拉、背杠深蹲、腿举过深下放与卷腹类动作；日常系鞋带或搬物采用髋铰链（屈髋屈膝而非弯腰）。',
      alternatives: [
        '核心抗旋转与抗屈曲稳定：麦吉尔三项（改进卷腹、侧桥、鸟狗式，均保持脊柱中立）',
        '无脊柱轴向压缩的下肢替代：保加利亚分腿蹲（轻量）、单腿臀桥、坐姿腿屈伸/弯举',
        '后期回归铰链模式时优先选用高位六角杠硬拉（Trap Bar Deadlift）'
      ],
      rehab: [
        {
          stage: '阶段一 · 症状平静与日常体位管理',
          focus: '短时高频温和步行（每次 10–15 分钟）、避免连续久坐超过 30–40 分钟；若向腿部放射痛在温和俯卧撑起（腰椎轻度伸展）时向腰部回缩且无加重，可在物理治疗师指导下采用。',
          criteria: '日常步行与短时静坐平稳，下肢放射痛消退或显著减轻。'
        },
        {
          stage: '阶段二 · 脊柱中立耐力与髋铰链重塑',
          focus: '鸟狗式、死虫式、侧平板支撑、低幅双腿臀桥与徒手木棍辅助髋铰链（保持背、臀、头三点对齐），重建腹内压支撑（Bracing）而非塌腰或弓背。',
          criteria: '无痛完成基础核心稳定与徒手铰链动作，次晨腰背无发紧反弹。'
        },
        {
          stage: '阶段三 · 渐进轴向负荷回归',
          focus: '从高脚杯深蹲、高位六角杠硬拉起步，录像核对底部骨盆不后倾，每周仅微调重量或组数中的一项。',
          criteria: '中等负荷深蹲与拉举后 24 小时腰部无深处酸胀或放射感。'
        }
      ],
      returnToTrain: '无神经根损害的轻中度发作多在 4–8 周内逐步恢复基础力量训练；伴坐骨神经痛者常需 6–12 周或更长耐心恢复，恢复大重量常规硬拉和深蹲前务必确保技术中立稳定。',
      redFlags: '会阴/鞍区麻木、大小便失禁或排尿困难（马尾综合征急症）、双下肢或单足突发明显无力（如足下垂抬不起脚尖），或伴发烧、夜间持续剧痛不缓解，请立即急诊。'
    },
    refs: [
      { label: 'JOSPT 2021 急慢性腰痛临床实践指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/34719942/' },
      { label: 'AAOS OrthoInfo · Herniated Disk in the Lower Back', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/herniated-disk-in-the-lower-back/' }
    ],
    url: 'https://pubmed.ncbi.nlm.nih.gov/34719942/',
    videoIds: ['slide', 'm5']
  },
  {
    id: 'facet',
    areas: ['low'],
    subRegions: ['腰椎正中深处', '脊柱两侧肌肉区', '腰骶交界与臀上方'],
    name: '腰椎小关节相关疼痛',
    en: 'Lumbar Facet Joint Pain (Zygapophysial Joint Pain)',
    also: '小关节综合征 关节突关节痛 后仰腰痛',
    spot: '下腰脊柱旁一侧或双侧深处，有时牵涉至臀上方或大腿后上',
    lifts: '推举 硬拉 卧推 臀推 深蹲',
    phases: ['顶峰/末端角度', '久站或腰部后仰时'],
    alert: false,
    severity: 'manage',
    clues: '站姿过头推举拱腰、硬拉顶峰过度顶髋反弓、大拱桥卧推或久站后，下腰偏单侧或双侧深处出现卡压钝痛，微微前倾坐下反而略轻松。',
    care: '先避开腰椎过度后伸与大重量顶峰反弓，强化核心抗伸展能力；若伴随下肢过电放射痛或青少年反复后仰腰痛，建议面诊评估。',
    detail: {
      what: '腰椎小关节（又称关节突关节）位于每节椎骨后外侧，负责引导脊柱屈伸并限制过度后仰与旋转。当腰椎反复承受大幅后伸压迫时，小关节囊与软骨面可能出现负荷过载与炎症刺激。',
      anatomy: '涉及下腰椎（主要为 L4–L5、L5–S1）后方左右成对的关节突关节囊及分布其上的脊神经后内侧支。',
      whyGym: '胸椎伸展受限或肩上举不足者在做站姿过头推举时极易用塌腰代偿；此外，硬拉锁定阶段刻意过度向后顶腰、大拱桥力量举卧推及臀推顶峰用腰椎代替髋关节伸展，均会让小关节承受剧烈后方压缩。',
      symptoms: '典型呈“后伸不耐受”：久站、慢走下坡、向后仰腰并侧转时下腰一侧或双侧深处刺痛或卡紧，而弯腰轻坐或仰卧屈膝时症状往往减轻；牵涉痛通常不过膝关节。',
      triggers: '站姿杠铃过头推举（塌腰代偿）、硬拉顶峰过度后仰锁定、大拱腰卧推、山羊挺身过度反弓。',
      differentials: [
        { id: 'disc', note: '椎间盘问题多在弯腰久坐时加重，而小关节疼痛多在后仰久站时加重。' },
        { id: 'pars', note: '青少年及高频后伸运动员若单侧下腰后仰剧痛持续不退，需优先排查腰椎峡部应力性损伤（峡部裂）。' },
        { id: 'si', note: '骶髂关节痛位置更低，集中在骨盆后上棘下方偏单侧臀上方。' }
      ],
      selfCheck: '观察仰卧双膝微屈（减少腰椎前凸）是否明显舒适，并复盘推举或硬拉视频中是否存在明显顶腰反弓。避免反复强行后仰扭转试痛。',
      trainingMod: '推举类动作改用有靠背的微上斜坐姿或单膝跪姿地雷管推举，主动收紧肋骨与臀肌（骨盆微后倾至中立）；硬拉与臀推锁定时以“夹紧臀部、躯干直立”为终点，绝不向后折腰。',
      alternatives: [
        '单膝跪姿地雷管推举（显著降低腰椎代偿反弓）',
        '死虫式（Dead Bug）与仰卧微后倾骨盆核心控制',
        '平板卧推双脚垫高（或轻度微拱即可，避免极限折腰）',
        '小幅双腿臀桥（保持肋骨下沉不顶腰）'
      ],
      rehab: [
        {
          stage: '阶段一 · 减轻后方压缩与核心中立',
          focus: '仰卧屈膝滑跟、温和猫牛式屈曲放松及死虫式建立“肋骨下沉—骨盆中立”的抗伸展控制。',
          criteria: '久站 20–30 分钟下腰深处无明显发紧卡痛。'
        },
        {
          stage: '阶段二 · 改善胸椎/髋屈肌灵活性并强化臀核心',
          focus: '改善胸椎伸展与髋屈肌紧张（减少迫使腰椎反弓的上游因素），渐进强化臀桥、平板支撑与推拉中立位控制。',
          criteria: '坐姿与站姿中低负荷推举全程保持腰椎中立无痛。'
        }
      ],
      returnToTrain: '待久站和核心抗伸展练习无痛后，先从坐姿有靠背推举逐步过渡回站姿过头推举，并持续监控动作顶峰不反弓。',
      redFlags: '青少年运动员持续后仰腰痛（排查峡部应力骨折）、伴随下肢麻木无力、夜间持续静息痛或大小便异常，应及时就医。'
    },
    refs: [
      { label: 'NCBI StatPearls · Lumbar Facet Arthropathy', url: 'https://www.ncbi.nlm.nih.gov/books/NBK538228/' },
      { label: 'JOSPT 2021 急慢性腰痛临床指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/34719942/' }
    ],
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK538228/',
    videoIds: ['slide', 'm5']
  },
  {
    id: 'back',
    areas: ['low', 'back'],
    subRegions: ['脊柱两侧肌肉区', '腰椎正中深处'],
    name: '急性腰背肌肉拉伤或软组织扭伤',
    en: 'Acute Lumbar Strain / Sprain',
    also: '闪腰 竖脊肌拉伤 腰肌劳损 急性下背痛',
    spot: '下腰部脊柱两侧肌肉区，较局限',
    lifts: '硬拉 深蹲 划船 搬重物',
    phases: ['推起/发力启动', '训练后或次晨'],
    alert: false,
    severity: 'manage',
    clues: '搬重物、硬拉走神或疲劳状态下突然腰部一紧并出现局部酸痛与肌肉保护性痉挛，翻身或起身瞬间明显，但通常不向膝盖以下放射麻木。',
    care: '急性期先暂停大重量负重，但尽量维持温和的短距离步行与舒适日常活动；若伴下肢放射麻痛、无力或持续数日无任何缓解，应及时就医。',
    detail: {
      what: '急性腰背拉伤指腰部竖脊肌、多裂肌或腰方肌纤维以及局部韧带在瞬时超载或协调失误下发生的急性微拉伤与保护性肌痉挛。临床上绝大多数非特异性急性腰痛预后良好，常在 2–6 周内明显好转。',
      anatomy: '主要涉及腰段竖脊肌、多裂肌、腰方肌、胸腰筋膜及棘间韧带。',
      whyGym: '热身不足、组间注意力分散、硬拉最后一次竭力拉起时核心泄气，或单次训练总容量骤增超出腰背耐力。',
      symptoms: '腰部脊柱旁一侧或双侧明显发紧、压痛和活动受限（如早起穿裤或起身瞬间抽痛），但通常局限于腰臀区域，无足部麻木或大小便改变。',
      triggers: '常规硬拉、俯身杠铃划船、深蹲疲劳组及弯腰单侧拎重物。',
      differentials: [
        { id: 'disc', note: '腰椎间盘突出更易在久坐弯腰与咳嗽时深部加重，并可能伴随向下肢的神经放射痛。' },
        { id: 'facet', note: '小关节痛常偏单侧深部且后仰卡痛突出。' }
      ],
      selfCheck: '确认双腿感觉与力量正常、无会阴区异常；尝试短距离缓慢行走 5 分钟，观察僵紧感是否略微松动。',
      trainingMod: '遵循“相对休息、尽早温和活动”原则：避免整天僵卧床上，改为每日多次短时散步；暂停大重量深蹲硬拉 1–2 周，可先在无痛前提下保留胸托上肢训练。',
      alternatives: [
        '仰卧屈膝滑跟与温和骨盆前后倾松动',
        '小幅双腿臀桥与鸟狗式（控制无痛）',
        '胸托器械划船与腿部固定器械轻负荷训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 急性缓解（第 1–5 天）',
          focus: '保持规律温和步行、仰卧滑跟及舒适体位热敷放松，减轻保护性肌痉挛。',
          criteria: '日常翻身、起身与步行基本平稳无抽痛。'
        },
        {
          stage: '阶段二 · 恢复脊柱耐力与铰链控制（第 1–3 周）',
          focus: '死虫式、侧桥、低幅臀桥与轻重量徒手/壶铃髋铰链，重新建立腹内压稳定。',
          criteria: '轻负荷铰链与下蹲动作流畅，次晨无僵硬加重。'
        },
        {
          stage: '阶段三 · 逐步回归原负荷',
          focus: '从原训练重量的 50%–60% 起步，连续 2–3 周稳步递增，做好热身与组间疲劳控制。',
          criteria: '恢复常规训练容量后腰部反应平稳。'
        }
      ],
      returnToTrain: '多数单纯急性腰背拉伤在 2–4 周内可平稳回到系统训练。切忌痛感刚退一半就急于冲大重量导致反复“闪腰”。',
      redFlags: '腰痛伴随会阴区麻木或大小便异常、下肢新发麻木或抬脚无力、高处跌落外伤史，或伴发热、夜间持续剧痛无法平躺缓解，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Back Strains and Sprains', url: 'https://my.clevelandclinic.org/health/diseases/10265-back-strains-and-sprains' },
      { label: 'JOSPT 2021 急慢性腰痛管理指南（PubMed）', url: 'https://pubmed.ncbi.nlm.nih.gov/34719942/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/10265-back-strains-and-sprains',
    videoIds: ['slide', 'm5']
  },
  {
    id: 'sci',
    areas: ['low', 'glute', 'ham', 'calf', 'foot'],
    subRegions: ['沿臀腿向下放射', '臀部深处正中'],
    name: '坐骨神经痛（腰骶神经根放射痛）',
    en: 'Sciatica (Lumbosacral Radicular Pain)',
    also: '坐骨神经放射痛 腿麻串痛 神经根痛',
    spot: '自臀部沿大腿后外侧向下放射至小腿或足底/足背',
    lifts: '硬拉 深蹲 腿举 罗马尼亚硬拉',
    phases: ['下放/离心底部', '久坐弯腰或伸直腿时'],
    alert: true,
    severity: 'assess',
    clues: '沿单侧臀部、大腿后侧直至小腿或脚面的烧灼痛、过电样放射痛，常伴麻木、针刺或足背勾脚/踮脚乏力；腰椎间盘突出是最常见原因之一。',
    care: '立即停止诱发下肢串痛的弯腰负重与猛力腿后侧拉伸，尽快面诊评估神经状态；若出现会阴麻木、大小便控制异常或双腿无力，立即急诊。',
    detail: {
      what: '坐骨神经痛（Sciatica）是一种症状描述而非独立诊断，指坐骨神经或其上位腰骶神经根（L4–S1）受到压迫或化学炎症刺激后，沿神经通路向下肢放射的疼痛与感觉运动异常。',
      anatomy: '主要涉及 L4、L5、S1 神经根汇聚形成的坐骨神经，经骨盆坐骨大孔穿过深臀肌群向下走行至大腿后侧及小腿足部。',
      whyGym: '大重量弯腰硬拉、深蹲底部腰椎失稳、过度猛力拉伸腘绳肌（直接牵拉高敏感神经），均可能诱发或放大坐骨神经激惹。',
      symptoms: '典型呈单侧条带状串痛、灼痛或过电感，往往超过膝关节直达小腿外侧、足背或足外缘；久坐、开车、弯腰、咳嗽时加重，切勿将其误认为“大腿后侧筋紧”而拼命压腿拉伸。',
      triggers: '硬拉、深蹲、腿举、直腿体前屈猛力拉筋及长时间久坐。',
      differentials: [
        { id: 'disc', note: '约九成典型坐骨神经痛源自腰椎间盘突出压迫神经根，两者常共同评估。' },
        { id: 'piri', note: '深臀/梨状肌综合征源于臀部深层非椎间盘压迫，腰椎本身症状往往较轻。' },
        { id: 'hight', note: '近端腘绳肌腱病痛点紧贴坐骨下缘，不会引起足底麻木、过电感或勾脚无力。' }
      ],
      selfCheck: '清晰记录疼痛最远到达小腿还是脚趾、是否伴随麻木，并轻柔测试能否自然用脚跟走两步、用脚尖站立一下以留意有无新发肌力下降（若已有明显不稳请勿强试）。',
      trainingMod: '急性放射期全面暂停硬拉、深蹲、腿举及直腿压腿拉伸；优先减少连续久坐，以温和短距离散步和舒适体位休息为主。',
      alternatives: [
        '在临床评估确认安全后，可从无腿部串痛的温和步行和仰卧中立位基础核心激活起步'
      ],
      rehab: [
        {
          stage: '评估与减轻神经敏感',
          focus: '面诊明确病因及神经功能基线；早期重点是让神经炎症回落，避免高张力神经牵拉，必要时结合医生处方镇痛与物理治疗。',
          criteria: '腿部放射痛逐渐向臀部/腰部回缩，麻木与夜间痛明显改善。'
        },
        {
          stage: '渐进核心与下肢负荷重建',
          focus: '待腿部串痛基本消退后，按腰椎间盘康复路径逐步恢复中立位核心稳定与轻负荷髋铰链。',
          criteria: '日常与轻中负荷训练无下肢放射痛复发。'
        }
      ],
      returnToTrain: '多数急性坐骨神经痛经保守管理在 6–12 周明显缓解；恢复下肢大重量训练需以腿部放射症状完全消失且肌力对称为前提。',
      redFlags: '会阴/生殖器周围麻木、排尿困难或大小便失禁、双下肢放射痛伴无力，或单侧脚尖突然抬不起来（足下垂），属于神经外科/骨科急症，请立即前往急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Sciatica', url: 'https://my.clevelandclinic.org/health/symptoms/12792-sciatica' },
      { label: 'NHS · Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' }
    ],
    url: 'https://my.clevelandclinic.org/health/symptoms/12792-sciatica',
    videoIds: []
  },
  {
    id: 'pars',
    areas: ['low'],
    subRegions: ['腰椎正中深处', '脊柱两侧肌肉区'],
    name: '腰椎峡部应力性损伤（峡部裂）',
    en: 'Lumbar Spondylolysis (Pars Stress Injury)',
    also: '峡部裂 脊椎弓解离 青少年后仰腰痛',
    spot: '下腰深处，多偏单侧或双侧脊柱旁',
    lifts: '推举 体操 球类 硬拉 深蹲',
    phases: ['顶峰/末端角度', '腰部反复后仰旋转时'],
    alert: true,
    severity: 'urgent',
    clues: '反复过头推举拱腰、后仰发力或旋转运动后出现持续下腰痛，后仰时痛感尤为突出，在青少年及年轻竞技运动员中尤为高发。',
    care: '立即停止后仰和轴向负重训练，切勿自行反复做单腿站立后仰测试，应尽快至骨科或运动医学科行专业影像评估以把握早期骨愈合窗口。',
    detail: {
      what: '腰椎峡部应力性损伤（Spondylolysis）是腰椎椎弓峡部（最常在 L5）因反复后伸与旋转剪切力引发的骨应力反应或应力性骨折。早期发现并充分制动休息具有较高的骨愈合机会。',
      anatomy: '累及腰椎上下关节突之间的骨性狭部（椎弓峡部，Pars Interarticularis），双侧完全断裂进展时可能演变为腰椎滑脱。',
      whyGym: '站姿大重量过头推举过度反弓腰椎、挺举/抓举接杠过伸、体操后弯、划船与投掷旋转等高频过伸负荷，尤其在骨骼尚未完全成熟的青少年训练者中风险最高。',
      symptoms: '下腰深处钝痛或锐痛，后仰、单腿站立后伸或久站时加剧，常伴腘绳肌反射性紧绷；普通 X 线早期可能漏诊，需由专科医生决定是否行 MRI 等精准检查。',
      triggers: '大重量过头推举拱腰、体操后仰动作、跳水/投掷/排球扣杀及硬拉顶峰过度反弓。',
      differentials: [
        { id: 'facet', note: '腰椎小关节痛与峡部损伤均表现为后伸痛，年轻运动人群若后伸腰痛持续超过 2 周，务必优先排除峡部骨应力损伤。' }
      ],
      selfCheck: '回忆疼痛是否高度集中于腰椎后伸动作；切勿自行做“单腿站立拼命后仰（Stork Test）”以免加重微骨折裂开。',
      trainingMod: '疑似期间全面停止所有腰椎后伸、跑跳冲击及大重量轴向负重，尽快完成专科诊断。',
      alternatives: [
        '明确评估并经专科医生同意后，再在物理治疗师指导下于无痛脊柱中立位开展温和核心稳定练习'
      ],
      rehab: [
        {
          stage: '早期骨保护窗口',
          focus: '若影像确诊急性骨应力反应或早期峡部裂，需严格遵专科医生医嘱进行数周至数月的相对制动/支具保护，争取骨性愈合。',
          criteria: '经专科复查确认疼痛消退及愈合进展稳定。'
        },
        {
          stage: '中立核心与渐进回归',
          focus: '强化抗伸展核心、髋部灵活性与臀肌力量，彻底纠正推举与爆发动作中的塌腰代偿。',
          criteria: '无痛完成阶梯式回归测试后重返专项运动。'
        }
      ],
      returnToTrain: '需严格以骨科/运动医学科随访评估为依据，通常需要数月系统休整与康复后方可重返高负荷过伸动作。',
      redFlags: '青少年或年轻运动员持续超过 2 周的后仰腰痛、伴随下肢放射麻痛、夜间静息痛或步态异常，请尽快就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Spondylolysis', url: 'https://my.clevelandclinic.org/health/diseases/10303-spondylolysis' },
      { label: 'AAOS OrthoInfo · Spondylolysis and Spondylolisthesis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/spondylolysis-and-spondylolisthesis/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/10303-spondylolysis',
    videoIds: []
  },
  {
    id: 'si',
    areas: ['low', 'glute'],
    subRegions: ['腰骶交界与臀上方', '骶髂关节偏单侧'],
    name: '骶髂关节相关疼痛',
    en: 'Sacroiliac (SI) Joint Pain',
    also: '骶髂关节功能障碍 骶髂关节炎 臀上方单侧痛',
    spot: '腰线以下、单侧骨盆后上方（髂后上棘附近）',
    lifts: '箭步蹲 跑步 单腿硬拉 深蹲',
    phases: ['推起/发力启动', '单腿承重、久站或上下楼时'],
    alert: false,
    severity: 'manage',
    clues: '疼痛常偏单侧位于腰带下方靠近臀部上缘的一点，在单腿支撑、上下楼梯、翻身、跨大步箭步蹲或久站重心偏向一侧时明显；需注意腰椎与髋关节也可向此处牵涉痛。',
    care: '先缩减诱发疼痛的大跨步单腿动作，改为对称双侧中立位控制；若伴超过 30 分钟的明显晨僵、下半夜痛醒或发热，建议面诊风湿免疫或骨科排查炎症性关节病。',
    detail: {
      what: '骶髂关节（Sacroiliac Joint）连接脊柱末端的骶骨与两侧骨盆髂骨，是上下肢力量传导的关键枢纽。其本身活动幅度极小，疼痛多源于韧带剪切过载、产后韧带松弛，或少数情况下属于脊柱关节炎（如强直性脊柱炎）的炎症表现。',
      anatomy: '由骶骨耳状面、髂骨关节面及周围极强韧的骶髂前后韧带、骨间韧带构成，受臀大肌、背阔肌与盆底肌协同稳定。',
      whyGym: '大跨步保加利亚分腿蹲、单腿硬拉骨盆旋转失稳、深蹲长期重心偏斜、长跑配速骤增，以及孕产期激素变化导致的骨盆环稳定下降。',
      symptoms: '患者常用单指指向骨盆后侧窝（髂后上棘下方），单腿穿裤子、上下车、上下楼及久站偏向患侧时痛感突出，有时牵涉至臀外侧或大腿后侧上方。',
      triggers: '大步距箭步蹲、单腿硬拉、大重量不对称负重与长距离跑步。',
      differentials: [
        { id: 'facet', note: '腰椎小关节痛位置通常略高于腰线，且腰椎后仰更敏感。' },
        { id: 'gtp', note: '臀肌腱病痛点偏髋最外侧骨突（大转子），侧睡压迫最明显。' },
        { id: 'piri', note: '深臀综合征痛点更居中深入臀肌腹，常伴坐硬凳压痛与腿后放射感。' }
      ],
      selfCheck: '观察双侧对称站立与单腿站立时痛感差异，并留意是否存在“下半夜痛醒、早晨僵硬超过 30–45 分钟且活动后明显好转”的炎性特征。',
      trainingMod: '短期内减少大步距前后劈叉类动作（箭步蹲、保加利亚分腿蹲）及大重量单腿硬拉；改用对称双腿支撑练习，并在训练中保持双侧足底受力均匀。',
      alternatives: [
        '对称站姿扶稳浅蹲、高脚杯深蹲（可控深度）',
        '双腿臀桥与弹力带膝外展臀桥',
        '死虫式、侧平板支撑与温和髋外展稳定练习'
      ],
      rehab: [
        {
          stage: '阶段一 · 减轻不对称剪切负荷',
          focus: '双腿对称臀桥、温和夹球内收等长激活与扶稳左右重心转移，恢复骨盆环的舒适承重。',
          criteria: '上下楼、翻身及单腿短暂支撑痛感明显减弱。'
        },
        {
          stage: '阶段二 · 臀肌与核心协同稳定',
          focus: '站姿髋外展、侧卧蚌式/抬腿、短步距稳定分腿蹲与核心抗旋转练习（Pallof Press）。',
          criteria: '中低负荷单双腿下肢训练次日无臀上方定点痛。'
        }
      ],
      returnToTrain: '待日常上下楼和对称力量训练连续 2 周稳定无痛后，从短步距、轻重量的分腿蹲和单腿硬拉循序恢复。',
      redFlags: '持续超过 3 个月的慢性炎性腰臀痛（45 岁以下起病、明显晨僵 >30 分钟、夜间下半夜痛醒、活动后反而减轻）需至风湿免疫科排查中轴型脊柱关节炎；若伴发热、外伤或下肢麻木无力，及时就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Sacroiliitis & SI Joint Pain', url: 'https://my.clevelandclinic.org/health/diseases/17736-sacroiliitis' },
      { label: 'NHS · Sacroiliac Joint Pain Advice', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/17736-sacroiliitis',
    videoIds: ['m1', 'm5']
  },
  {
    id: 'groin',
    areas: ['abdomen', 'hip'],
    subRegions: ['下腹与大腿根交界', '大腿内侧近根部'],
    name: '运动性腹股沟痛（核心肌群损伤）',
    en: 'Athletic Pubalgia (Sports Hernia / Core Muscle Injury)',
    also: '运动疝 核心肌群损伤 耻骨联合相关腹股沟痛',
    spot: '下腹边缘、耻骨联合附近与大腿根交界深处',
    lifts: '冲刺 球类 卷腹 悬垂举腿 硬拉',
    phases: ['推起/发力启动', '急转加速或收紧下腹时'],
    alert: true,
    severity: 'assess',
    clues: '急转、冲刺、射门或强力卷腹发力时下腹与腹股沟交界深处锐痛，往往摸不到包块；咳嗽或仰卧起坐起身时可被诱发，且常与内收肌或髋关节撞击并存。',
    care: '暂停爆发加速、变向与高强度腹部屈曲负重，建议至运动医学科或普外科联合排查腹股沟疝、内收肌腱病与髋关节内病变。',
    detail: {
      what: '运动性腹股沟痛（Athletic Pubalgia，俗称“运动疝”）并非真正的肠管疝出，而是腹直肌下端止点与长收肌起点在耻骨联合前方的共用腱膜受到长期对拉剪切而发生的慢性微撕裂与疼痛综合征。',
      anatomy: '核心位于耻骨联合前方的腹直肌—长收肌腱膜复合体及腹股沟后壁软组织，常与股骨髋臼撞击（FAI）伴发。',
      whyGym: '足球、冰球、短跑急停变向，或健身中大重量相扑硬拉、悬垂举腿与高频负重卷腹伴髋关节内旋受限，都会把过高扭力传导至耻骨联合。',
      symptoms: '深部单侧或双侧腹股沟/下腹痛，训练时热身初期痛、高强度加速或收腹时剧痛，休息后短暂缓解但一恢复冲刺立刻复发；通常体表无明显可回纳包块。',
      triggers: '冲刺变向、负重卷腹、悬垂举腿、宽距相扑硬拉与踢球。',
      differentials: [
        { id: 'hernia', note: '腹股沟疝常在站立、用力或咳嗽时出现可见可触的局部隆起包块，平躺后常缩小。' },
        { id: 'add', note: '单纯内收肌拉伤痛点偏大腿内侧肌腹或肌腱，腹部用力卷起一般不直接诱发下腹痛。' },
        { id: 'fai', note: '髋关节撞击多在深蹲屈髋时诱发髋深处夹痛，两者在临床上常需同步评估。' }
      ],
      selfCheck: '观察咳嗽或站立用力时腹股沟区是否出现任何鼓包；避免反复做大力仰卧起坐或夹腿对抗试痛。',
      trainingMod: '暂停冲刺、变向、大重量相扑硬拉、卷腹与悬垂举腿；面诊排除真性腹股沟疝及耻骨应力损伤后，再按核心与内收肌渐进康复路径推进。',
      alternatives: [
        '明确排除真性疝气后，在物理治疗师指导下从温和仰卧等长夹枕（无痛）与中立位死虫式起步'
      ],
      rehab: [
        {
          stage: '鉴别诊断与多学科评估',
          focus: '腹股沟区域解剖复杂（多哈共识将其分为内收肌相关、髂腰肌相关、腹股沟相关、耻骨相关及髋关节相关五大类），建议先面诊明确主导来源。',
          criteria: '排除真性腹股沟疝与骨应力骨折。'
        },
        {
          stage: '阶梯式核心与内收肌协同强化',
          focus: '从无痛双腿等长内收、低幅臀桥与中立核心稳定过渡到哥本哈根内收（由短力臂起步）与受控慢跑。',
          criteria: '日常与中负荷抗阻无下腹及耻骨拉扯痛。'
        }
      ],
      returnToTrain: '规范保守康复通常需要 6–12 周；若规范康复 3 个月以上仍无法恢复高强度运动，可与运动医学专科医生讨论进一步影像及微创修补评估。',
      redFlags: '腹股沟出现可见包块（尤其变硬、剧痛无法平躺回纳或伴呕吐）、突发不能负重或伴发热排尿异常，请立即就医或急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Sports Hernia (Athletic Pubalgia)', url: 'https://my.clevelandclinic.org/health/diseases/21873-sports-hernia' },
      { label: 'AAOS OrthoInfo · Sports Hernia', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sports-hernia-athletic-pubalgia/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/21873-sports-hernia',
    videoIds: []
  },
  {
    id: 'hernia',
    areas: ['abdomen', 'hip'],
    subRegions: ['腹股沟隆起区', '下腹与大腿根交界'],
    name: '腹股沟疝',
    en: 'Inguinal Hernia',
    also: '疝气 腹股沟鼓包 坠胀包块',
    spot: '腹股沟区局部隆起（有时延伸至阴囊或大阴唇上方）',
    lifts: '硬拉 深蹲 腿举 站姿推举',
    phases: ['推起/发力启动', '站立久行或咳嗽用力时'],
    alert: true,
    severity: 'urgent',
    clues: '腹股沟区出现隆起包块或坠胀感，在大重量屏气发力、咳嗽或久站时更明显，平躺放松后包块往往变小或暂时回纳消失。',
    care: '立即停止增加腹压的大重量负重训练，尽快预约普外科面诊；若包块突发剧痛、变硬不能回纳，或伴恶心呕吐发热，属于嵌顿疝急症，请立即急诊且切勿强行推回。',
    detail: {
      what: '腹股沟疝（Inguinal Hernia）是指腹腔内组织（如大网膜或部分肠管）通过腹股沟区腹壁薄弱点或缺损向外突出形成的真实结构性包块。成人腹股沟疝不会自行长好，运动康复无法关闭腹壁缺损。',
      anatomy: '发生于腹壁下端腹股沟管或直疝三角区域。',
      whyGym: '大重量深蹲、硬拉和腿举时的强力瓦尔萨尔瓦屏气会瞬间大幅拉高腹内压，容易让原本隐匿的腹壁薄弱处明显膨出。',
      symptoms: '腹股沟可见或可摸到柔软隆起，伴酸胀、下坠感；平卧时常消失，站立、咳嗽或发力憋气时再度鼓出。',
      triggers: '大重量硬拉、深蹲、腿举、屏气核心训练及重体力搬运。',
      differentials: [
        { id: 'groin', note: '运动性腹股沟痛（运动疝）一般没有可触及的软性膨出包块。' },
        { id: 'fai', note: '髋关节撞击深在髋关节内，体表绝无软性隆起包块。' }
      ],
      selfCheck: '观察站立或轻咳时局部是否鼓起、平躺是否消退；切勿在包块疼痛发硬时用力按压强行推回腹腔。',
      trainingMod: '面诊普外科前，全面暂停大重量深蹲、硬拉、腿举、卷腹及一切需强烈憋气拉高腹压的动作，仅保留轻松步行。',
      alternatives: [
        '遵普外科医生评估安排规范修补治疗；切勿试图靠“练腹肌”把疝气练回去'
      ],
      rehab: [
        {
          stage: '专科评估优先',
          focus: '绝大多数有症状的成人腹股沟疝需由普外科医生评估择期微创（腹腔镜）或开放无张力修补术，以避免未来发生肠管嵌顿绞窄风险。',
          criteria: '术后严格按外科医嘱在数周至数月内分阶段恢复步行、轻负荷与核心训练。'
        }
      ],
      returnToTrain: '术后通常需 4–6 周避开重体力提举，恢复大重量深蹲与硬拉一般需经外科复查确认愈合良好后（常在 8–12 周起）由轻重量逐步递增。',
      redFlags: '包块突然变硬、压痛剧烈、平躺无法回纳、表面皮肤发红发紫，或伴剧烈腹痛、恶心呕吐、停止排气排便，属于绞窄性/嵌顿性疝急症，请立即急诊。'
    },
    refs: [
      { label: 'Cleveland Clinic · Inguinal Hernia', url: 'https://my.clevelandclinic.org/health/diseases/16266-inguinal-hernia' },
      { label: 'NHS · Inguinal Hernia Repair', url: 'https://www.nhs.uk/conditions/inguinal-hernia-repair/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/16266-inguinal-hernia',
    videoIds: []
  },
  {
    id: 'fai',
    areas: ['hip'],
    subRegions: ['腹股沟深处（髋前深层）'],
    name: '股骨髋臼撞击综合征（FAI 综合征）',
    en: 'Femoroacetabular Impingement Syndrome (FAIS)',
    also: '髋撞击 髋关节撞击 深蹲髋前夹痛 哈克深蹲髋痛',
    spot: '腹股沟深处或呈“C 字形”环绕髋前外侧',
    lifts: '深蹲 腿举 骑行 箭步蹲 硬拉',
    phases: ['下放/离心底部', '坐低凳或深屈髋时'],
    alert: false,
    severity: 'assess',
    clues: '深蹲到底、腿举屈髋过大或久坐低矮座椅时，大腿根深处出现挤压、顶住或夹痛感，站起后常较快缓解；依据国际共识，仅凭症状或影像骨形态单一项不能确诊。',
    care: '立即避开引发深处夹痛的屈髋深度与窄站距，不要反复蹲底压髋测试；若持续影响训练或日常活动，建议预约运动医学科结合查体与影像综合评估。',
    detail: {
      what: '股骨髋臼撞击综合征（FAIS）是指股骨头颈与髋臼边缘在屈髋与旋转动作中过早发生异常骨性接触，从而刺激关节盂唇与软骨引起的一组运动相关性髋痛。根据 2016 年 BJSM Warwick 国际共识，确诊必须同时满足“典型症状 + 临床体征 + 影像学形态（凸轮型 Cam / 钳夹型 Pincer）”三要素，单纯拍片看到骨形态异常但无痛者并不算患病。',
      anatomy: '主要涉及股骨头颈交界区、髋臼前上缘、髋臼盂唇及邻近关节软骨。',
      whyGym: '强行追求统一窄站距、脚尖笔直朝前的“全深度深蹲”，或腿举机脚位过低、久坐深屈髋姿势，都会让存在先天解剖差异的髋关节在末端反复受到撞击挤压。',
      symptoms: '患者常用拇指和食指比成“C 字形”捏住髋前侧及外侧示意深部痛感；深蹲底部、穿袜子、久坐低凳起身或上下车时出现腹股沟深处闷痛、刺痛或夹住感。',
      triggers: '全深度窄距深蹲、低脚位腿举、哈克深蹲过深、低坐垫动感单车及大力抱膝压胸拉伸。',
      differentials: [
        { id: 'psoas', note: '髂腰肌相关疼痛多在主动抬腿屈髋（上楼梯、悬垂举腿）时偏前侧表浅肌腱区痛，而 FAI 更偏深屈髋被动挤压的腹股沟深处顶痛。' },
        { id: 'hlab', note: '髋臼盂唇损伤常与 FAI 共存，若频繁出现痛性机械卡顿或关节交锁感需重点排查盂唇。' },
        { id: 'gtp', note: '臀肌腱病痛点位于髋最外侧骨突（大转子），侧睡压迫最明显，不在腹股沟深处。' }
      ],
      selfCheck: '可尝试站立扶稳下微调站距与脚尖外展角度做小幅无痛浅蹲，感受舒适深度的边界；切勿自行做强力屈髋内收内旋（FADIR）或猛力抱膝压胸来测试撞击痛。',
      trainingMod: '训练调整的核心是“顺应自身髋臼解剖，避开夹痛末端”：适当加宽深蹲站距、脚尖自然外展 15°–30°、用箱式深蹲将深度限制在无痛区间（如大腿略高于水平或平行以上）；调高腿举脚位和单车坐垫高度；避免暴力开髋拉伸。',
      alternatives: [
        '高箱深蹲（Box Squat，以无痛高度为明确限位）',
        '站姿/跪姿髋铰链（如罗马尼亚硬拉、壶铃摇摆，屈髋角度较深蹲温和）',
        '双腿臀桥、臀推（控制在舒适髋屈范围内）',
        '扶稳站姿髋外展与弹力带侧步走（强化臀中肌稳定）'
      ],
      rehab: [
        {
          stage: '阶段一 · 症状平静与基础稳定（见站内髋部跟练）',
          focus: '避开夹痛深蹲与低凳，开展扶稳左右移重心、无痛扶稳浅蹲、站姿髋外展与小幅双腿臀桥，观察训练后次晨反应。',
          criteria: '日常走路与基础自测动作连续 2 次稳定无痛、次晨无加重。'
        },
        {
          stage: '阶段二 · 臀肌、深层外旋肌与核心渐进强化',
          focus: '依据个体化髋关节康复方案（PHT），系统强化臀中肌、臀大肌、躯干核心与单腿下肢力线控制，减少股骨在屈髋时向内塌陷旋转。',
          criteria: '中低负荷浅幅箱式深蹲、髋外展与臀桥稳定无腹股沟顶痛。'
        },
        {
          stage: '阶段三 · 探索个体安全深度并逐步加负重',
          focus: '在自身舒适站距下先独立完成徒手目标深度，连续多次无痛后再缓慢引入轻负重（每次仅增加重量、深度或容量中的一项）。',
          criteria: '稳定维持个体无痛深度与负荷，次晨无深部酸胀。'
        }
      ],
      returnToTrain: '多数非重症 FAI 患者通过动作站距优化、避免末端撞击与 8–12 周臀核心强化即可良好恢复力量训练；不必执着于“所有人都必须屁股贴脚后跟深蹲”。若规范保守康复 3–6 个月仍严重受限，再携专业影像与运动医学科沟通。',
      redFlags: '摔伤后剧痛不能负重、髋关节突然无法正常屈伸（真性交锁）、髋部红热肿胀伴发热，或持续加重的夜间静息痛，请立即就医。'
    },
    refs: [
      { label: 'BJSM 2016 Warwick 髋关节撞击综合征国际共识', url: 'https://bjsm.bmj.com/content/50/19/1169' },
      { label: '个体化髋关节康复方案 PHT（PMC）', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5036255/' },
      { label: 'Cleveland Clinic · Hip Impingement (FAI)', url: 'https://my.clevelandclinic.org/health/diseases/hip-impingement-femoroacetabular-impingement' }
    ],
    url: 'https://bjsm.bmj.com/content/50/19/1169',
    videoIds: ['m1', 'm2', 'm4', 'm5']
  },
  {
    id: 'psoas',
    areas: ['hip', 'quad'],
    subRegions: ['大腿根前侧（屈髋肌区）'],
    name: '髂腰肌相关疼痛与肌腱病',
    en: 'Iliopsoas-Related Groin Pain & Tendinopathy',
    also: '髋屈肌痛 髂腰肌腱炎 抬腿髋前痛',
    spot: '大腿根正前侧偏表浅，可向上延伸至下腹外侧',
    lifts: '抬腿 悬垂举腿 跑步 深蹲 骑行',
    phases: ['推起/发力启动', '主动抬腿屈髋时'],
    alert: false,
    severity: 'manage',
    clues: '上下车抬腿、爬楼梯、悬垂举腿、跑步抬膝或穿裤子抬脚时，大腿根前侧酸紧或隐痛，有时伴随前侧肌腱滑过弹响。',
    care: '先缩减悬垂举腿、高频仰卧抬腿与爬坡冲刺，避免用猛力弓步压胯强行牵拉已受激的髂腰肌；若同时伴深蹲腹股沟深处卡痛，需兼顾排查髋关节内问题。',
    detail: {
      what: '髂腰肌相关疼痛（Iliopsoas-Related Pain）源于主要屈髋肌群——髂肌与腰大肌及其远端止点肌腱因反复主动屈髋负荷过载引起的疼痛与激惹。',
      anatomy: '腰大肌与髂肌汇聚穿过腹股沟韧带下方，跨过髋关节前方止于股骨小转子，深面紧邻髂耻滑囊与髋前关节囊。',
      whyGym: '高容量悬垂举腿、仰卧直腿抬高、冲刺加速、爬坡跑步，以及深蹲时因臀肌与核心参与不足导致髂腰肌过度代偿稳定骨盆。',
      symptoms: '大腿根前侧局限酸痛或压痛，在主动抗阻屈髋（如抬腿跨门槛、坐姿抬膝）时最突出；部分人屈伸髋时感前侧“咯噔”弹响（内侧弹响髋）。',
      triggers: '悬垂举腿、仰卧抬腿、爬坡跑/高抬腿、高频划船机与长时间屈髋骑行。',
      differentials: [
        { id: 'fai', note: 'FAI 痛点更深且主要由被动深屈髋挤压（坐低凳、深蹲底部）诱发；髂腰肌痛更突出表现为主动屈髋发力痛。两者有时并存。' },
        { id: 'flex', note: '急性髋屈肌拉伤常有冲刺或踢球瞬间的突发锐痛和明显抬腿无力。' }
      ],
      selfCheck: '观察疼痛是在“主动把膝盖抬起来”时更明显，还是仅在“被动蹲到底”时才出现；注意不要把紧绷感一味当成“太紧了需要拼命拉伸”。',
      trainingMod: '暂停悬垂举腿、仰卧举腿与大坡度冲刺 2–3 周；核心训练改为死虫式小幅控制或平板支撑；避免长时间猛力弓步极限拉胯（过度牵拉会加重受激肌腱压迫）。',
      alternatives: [
        '平板支撑、侧平板与受控死虫式替代悬垂举腿',
        '臀桥、罗马尼亚硬拉等后链强化（减轻前侧屈髋肌代偿）',
        '温和扶稳站姿髋外展与平稳平地步行'
      ],
      rehab: [
        {
          stage: '阶段一 · 减轻前侧激惹与臀核心协同',
          focus: '暂停痛性屈髋孤立动作，先以双腿臀桥、臀中肌外展与核心稳定练习平衡前后链张力。',
          criteria: '日常上楼梯、上车抬腿基本无前侧酸痛。'
        },
        {
          stage: '阶段二 · 等长与慢速屈髋肌腱耐受',
          focus: '仰卧或坐姿套轻弹力带进行无痛屈髋等长保持（20–30 秒），随后过渡到慢速可控的仰卧单腿屈髋提膝。',
          criteria: '中低阻主动屈髋顺畅，次晨无前侧僵痛。'
        },
        {
          stage: '阶段三 · 回归跑步与核心进阶',
          focus: '循序增加平地跑量与核心抗阻，最后再小容量重启抬腿类动作。',
          criteria: '常规训练次日髋前侧反应平稳。'
        }
      ],
      returnToTrain: '待日常抬腿和轻阻屈髋连续 2 周无痛后，先恢复平地慢跑和中等负荷下肢训练，再谨慎加回举腿与爬坡冲刺。',
      redFlags: '突发剧痛无法抬腿承重、腹股沟出现鼓包、伴随发热或持续数周深部卡痛无改善，请及时面诊排查髋关节内病变或应力性骨折。'
    },
    refs: [
      { label: 'NHS · Iliopsoas Syndrome Patient Guide', url: 'https://myjointhealthhub.bnssg.nhs.uk/hip-pain/iliopsoas-syndrome/' },
      { label: 'BJSM · Doha Agreement on Groin Pain in Athletes', url: 'https://bjsm.bmj.com/content/49/12/813' }
    ],
    url: 'https://myjointhealthhub.bnssg.nhs.uk/hip-pain/iliopsoas-syndrome/',
    videoIds: ['m1', 'm5']
  },
  {
    id: 'hlab',
    areas: ['hip'],
    subRegions: ['腹股沟深处（髋前深层）'],
    name: '髋臼盂唇损伤',
    en: 'Hip Labral Tear',
    also: '髋盂唇撕裂 髋深处卡顿',
    spot: '腹股沟深处或髋前外侧深层',
    lifts: '深蹲 转体 球类 腿举',
    phases: ['下放/离心底部', '屈髋伴旋转时'],
    alert: false,
    severity: 'assess',
    clues: '深蹲、转身变向或坐低凳时腹股沟深处锐痛，常伴痛性弹响、关节卡顿或偶尔发软感；临床表现常与股骨髋臼撞击综合征重叠。',
    care: '避免反复扭转屈髋去“试卡顿”；若反复出现痛性卡顿建议面诊运动医学科，若关节突然无法正常屈伸或无法承重则立即就医。',
    detail: {
      what: '髋臼盂唇是环绕髋臼骨性边缘的纤维软骨密封圈，负责维持关节负压稳定与均匀分布滑液。反复髋撞击（FAI）或急性剧烈旋转外伤可导致盂唇磨损或撕裂。需要指出的是，核磁发现的无症状盂唇撕裂在健康运动人群中也十分常见。',
      anatomy: '主要累及承压最大的髋臼前上方盂唇软骨缘及其与关节软骨的移行带。',
      whyGym: '常继发于未加调整的长期深屈髋撞击（如窄距全蹲、大行程腿举），或在足球、搏击、交叉训练中脚固定时的骤然髋部旋转。',
      symptoms: '腹股沟深处隐痛或突然的锐痛，屈髋并向内旋转（如系鞋带、低位转身）时偶发痛性“咔嗒”卡顿或打软感；无痛的单纯弹响不等同于盂唇撕裂。',
      triggers: '深蹲底部、低位转体变向、高踢腿与大幅度强迫开髋压腿。',
      differentials: [
        { id: 'fai', note: 'FAI 与盂唇撕裂高度伴发，前者侧重骨形态导致的动态撞击机制，后者是软骨缘结构损伤。' },
        { id: 'snapping', note: '弹响髋多源于关节外肌腱滑过骨突，手感更偏表浅而非深部关节卡锁。' }
      ],
      selfCheck: '留意弹响是否总伴随深部锐痛与短暂卡住感；切勿自行用力掰腿旋转验证弹响。',
      trainingMod: '训练调整思路与 FAI 一致：严控深蹲在无痛深度以上、避免低位负重旋转与暴力拉伸髋关节极限角度，重点通过臀肌与核心稳定减少关节剪切。',
      alternatives: [
        '限幅高箱深蹲、温和罗马尼亚硬拉、站姿髋外展与小幅双腿臀桥'
      ],
      rehab: [
        {
          stage: '首选规范保守康复',
          focus: '现代运动医学研究显示，许多症状性盂唇撕裂通过 3 个月以上结构化臀肌/深层外旋肌强化与动作轨迹修正即可显著缓解，无需盲目手术。',
          criteria: '日常与常规优化后训练无痛性卡顿，次晨无深部胀痛。'
        },
        {
          stage: '专科随访时机',
          focus: '若规范保守康复后仍反复出现痛性机械卡顿或显著影响日常/运动功能，可携髋关节 MRI 评估结果就诊髋关节运动医学专科。',
          criteria: '依据症状与软骨状态制定个体化长期管理方案。'
        }
      ],
      returnToTrain: '待日常无痛性卡顿且限幅下肢训练连续数周平稳后，按站内髋部渐进原则逐步恢复负荷。',
      redFlags: '关节突然真性卡死无法屈伸、外伤后完全无法承重行走，或伴随持续加重的夜间静息痛，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Hip Labral Tear', url: 'https://my.clevelandclinic.org/health/diseases/17756-hip-labral-tear' },
      { label: 'AAOS OrthoInfo · Femoroacetabular Impingement & Labral Tears', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/femoroacetabular-impingement/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/17756-hip-labral-tear',
    videoIds: ['m1', 'm2', 'm4', 'm5']
  },
  {
    id: 'snapping',
    areas: ['hip'],
    subRegions: ['大腿根前侧（屈髋肌区）', '髋外侧骨突（大转子区）'],
    name: '弹响髋综合征',
    en: 'Snapping Hip Syndrome (Coxa Saltans)',
    also: '髋关节弹响 弹响髋 髂胫束滑弹',
    spot: '髋前侧深处（内型）或髋外侧大转子表面（外型）',
    lifts: '抬腿 仰卧举腿 深蹲 跑步 舞蹈',
    phases: ['下放/离心底部', '屈伸髋过渡瞬间'],
    alert: false,
    severity: 'manage',
    clues: '屈伸髋（如仰卧举腿下放或迈步）时感觉有一条筋滑过骨头发出“咯噔”声；健康人偶发无痛弹响十分常见，通常无需过度担忧。',
    care: '无痛弹响无需专门治疗，只需避免故意反复制造弹响；若伴随局部疼痛、滑囊胀痛或活动受限，建议评估肌腱负荷与控制。',
    detail: {
      what: '弹响髋（Snapping Hip）指髋关节活动时出现可闻及或可触及的弹响感。外侧型最常见，源于髂胫束或臀大肌前缘滑过股骨大转子；内侧型源于髂腰肌腱滑过髂耻隆起；少数关节内型则与盂唇或游离体有关。',
      anatomy: '涉及股骨大转子与髂胫束/阔筋膜张肌（外侧型），或髂腰肌腱与骨盆前缘（内侧型）。',
      whyGym: '高频仰卧直腿放腿（Leg Raises）、舞蹈大幅踢腿、或阔筋膜张肌过度代偿臀中肌，常诱发清晰且反复的肌腱弹拨。',
      symptoms: '外侧型常能感觉髋外侧“有条筋跳过去”，有时甚至被误以为“髋关节脱臼了”；内侧型在屈髋转伸髋瞬间大腿根前侧深处发出闷响。若仅响不痛，通常属于良性解剖现象。',
      triggers: '仰卧双腿举腿下放、单车高频蹬踏、侧抬腿及大幅踢腿。',
      differentials: [
        { id: 'hlab', note: '关节内盂唇损伤常伴深处锐痛和机械卡住感，而关节外弹响髋多为表浅滑过感且无痛或轻度酸胀。' },
        { id: 'gtp', note: '外侧弹响髋反复摩擦可能继发大转子滑囊激惹与臀肌腱痛。' }
      ],
      selfCheck: '最关键的问题是“响的时候到底痛不痛”：完全无痛且不影响发力的弹响只需减少重复诱发动作即可，切勿出于好奇反复做动作听响。',
      trainingMod: '若仰卧直腿放腿每次都弹响伴不适，改为屈膝死虫式、平板支撑或减小下放角度；强化臀中肌与核心控制，减少阔筋膜张肌和髂腰肌代偿发力。',
      alternatives: [
        '屈膝死虫式、侧平板与鸟狗式替代直腿举腿',
        '站姿髋外展与双腿臀桥（强化臀肌稳定）'
      ],
      rehab: [
        {
          stage: '痛性弹响管理',
          focus: '暂停反复触发弹响的动作，重点强化臀中肌、深层外旋肌与腹肌控制，配合温和的髋周软组织放松（避免在痛点骨突上死压泡沫轴）。',
          criteria: '弹响频率降低且相关疼痛消退。'
        }
      ],
      returnToTrain: '无痛弹响无需停训；痛性弹响待疼痛平复且稳定动作控制后，即可逐步恢复常规训练。',
      redFlags: '弹响伴随明显深部锐痛、关节突然卡住不能动、明显肿胀或行走跛行，建议至运动医学科排查关节内病变。'
    },
    refs: [
      { label: 'Cleveland Clinic · Snapping Hip Syndrome', url: 'https://my.clevelandclinic.org/health/diseases/snapping-hip-syndrome' },
      { label: 'AAOS OrthoInfo · Snapping Hip', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/snapping-hip/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/snapping-hip-syndrome',
    videoIds: ['m4', 'm5']
  },
  {
    id: 'gtp',
    areas: ['hip', 'glute'],
    subRegions: ['髋外侧骨突（大转子区）', '臀外侧偏上'],
    name: '臀肌腱病与大转子疼痛综合征',
    en: 'Gluteal Tendinopathy (Greater Trochanteric Pain Syndrome, GTPS)',
    also: '臀中肌腱病 大转子滑囊炎 GTPS 髋外侧痛',
    spot: '髋最外侧骨突（股骨大转子）周围，有时沿大腿外侧略向下牵涉',
    lifts: '跑步 箭步蹲 深蹲 爬楼梯 徒步',
    phases: ['推起/发力启动', '侧卧压迫患侧或单腿承重时'],
    alert: false,
    severity: 'manage',
    clues: '侧卧压迫患侧髋部时痛醒、久站习惯把重心歪靠在一侧髋上、爬楼梯或跑步单腿支撑时髋外侧骨突处钝痛或压痛。',
    care: '先减少直接侧压痛侧与翘二郎腿、单腿歪站等髋内收压迫习惯，避免暴力压泡沫轴滚痛点，改为渐进式臀外展等长与慢速力量训练。',
    detail: {
      what: '大转子疼痛综合征（GTPS）过去常被笼统称为“大转子滑囊炎”，现代影像与临床研究证实，其核心问题大多是臀中肌与臀小肌肌腱附着于股骨大转子处因“牵拉 + 压缩”复合负荷引起的肌腱病。',
      anatomy: '涉及臀中肌、臀小肌远端肌腱止点、股骨大转子骨面及邻近大转子滑囊。当大腿向身体中线内收（翘二郎腿、侧睡上腿自然垂落、单腿站立骨盆下沉）时，髂胫束会将臀肌腱死死压在大转子上。',
      whyGym: '跑步量骤增、箭步蹲或单腿深蹲时骨盆侧倾掉胯、过度用泡沫轴狠压髋外侧骨突，以及日常翘二郎腿、单腿“挂髋”站姿，都会持续加重肌腱压缩激惹。',
      symptoms: '髋外侧骨突处压痛突出，夜晚侧躺压在患侧（甚至健侧卧时患腿垂落交叉）都会隐痛；晨起起步、久坐起身、爬楼与单腿站立时加重。',
      triggers: '长跑、大步距单腿蹲/箭步蹲、大幅度交叉腿拉伸臀部、泡沫轴直接重压大转子。',
      differentials: [
        { id: 'fai', note: 'FAI 痛在腹股沟深处，臀肌腱病精准位于髋最外侧摸得到的骨突上。' },
        { id: 'piri', note: '深臀综合征痛点在臀部后正中深处，而非最外侧骨突。' },
        { id: 'it', note: '髂胫束综合征痛点通常位于膝盖外侧偏上，而非髋部大转子。' }
      ],
      selfCheck: '留意是否侧睡压患侧即痛、以及站立时是否习惯单腿歪站让骨盆偏向一侧；切勿用泡沫轴或筋膜枪对着大转子骨突猛压。',
      trainingMod: '第一步是“去压缩”：日常绝不翘二郎腿、站立双脚均匀受力不歪胯、侧睡时尽量仰卧或在健侧卧时双膝间夹一个厚枕头保持上腿水平；训练中暂停交叉腿拉伸梨状肌与大跑量。',
      alternatives: [
        '扶稳站姿髋外展（控制骨盆水平不歪斜）',
        '双腿臀桥与等长外展维持（膝套温和弹力带）',
        '对称受控高脚杯浅蹲与平地舒适步行'
      ],
      rehab: [
        {
          stage: '阶段一 · 去除压缩与等长镇痛',
          focus: '严格修正坐卧站姿势，配合双脚对称站姿轻微外推或仰卧套带无痛等长外展（保持 30 秒 × 4 组），缓解肌腱敏感。',
          criteria: '夜间侧卧干扰明显减轻，日常平地步行无外侧钝痛。'
        },
        {
          stage: '阶段二 · 慢速渐进外展与单腿控胯',
          focus: '站姿扶稳髋外展、小幅侧步走（Monster Walk）、双腿臀桥进阶至轻负荷单腿控盆上台阶（重点防止骨盆向对侧掉落）。',
          criteria: '爬楼梯与站姿单腿控制平稳无痛，次晨无反弹。'
        },
        {
          stage: '阶段三 · 逐步回归跑步与单腿力量',
          focus: '循序重启箭步蹲、保加利亚分腿蹲及间歇慢跑，每周增量不超过 10%–15%。',
          criteria: '常规下肢训练及跑步次日大转子压痛不再反复。'
        }
      ],
      returnToTrain: 'LEAP 等大型随机对照试验证实，姿势去压缩结合 8–12 周渐进臀肌负荷训练效果远优于单纯拉伸或休息。待爬楼和慢跑无痛后再逐步恢复高负荷单腿训练。',
      redFlags: '摔伤后髋外侧剧痛不能负重、局部皮肤红热肿胀伴发热，或保守减负与康复数周后出现明显行走跛行加重，请及时就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Gluteal Tendinopathy', url: 'https://my.clevelandclinic.org/health/diseases/22960-gluteal-tendinopathy' },
      { label: 'BMJ · LEAP Trial: Education + Exercise for Gluteal Tendinopathy', url: 'https://pubmed.ncbi.nlm.nih.gov/29720440/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/22960-gluteal-tendinopathy',
    videoIds: ['m1', 'm4', 'm5']
  },
  {
    id: 'piri',
    areas: ['glute', 'hip', 'ham'],
    subRegions: ['臀部深处正中', '沿臀腿向下放射'],
    name: '深臀综合征与梨状肌相关疼痛',
    en: 'Deep Gluteal Syndrome (Piriformis Syndrome)',
    also: '梨状肌综合征 臀深部痛 假性坐骨神经痛',
    spot: '臀部后正中深处，有时沿大腿后侧向下牵涉麻胀',
    lifts: '深蹲 硬拉 跑步 箭步蹲 臀推',
    phases: ['日常动作或静息', '久坐硬凳或深蹲屈髋内旋时'],
    alert: false,
    severity: 'assess',
    clues: '久坐硬凳、长途开车或加量跑蹲后，臀部后正中深处持续酸胀压痛，有时向下牵涉至大腿后侧麻胀，但腰部本身往往无明显中线疼痛。',
    care: '先避免久坐硬面（尤其后袋装厚物）及用硬球死压坐骨神经走行的臀深部；若放射痛超过膝盖至足部并伴麻木无力，建议尽快就医鉴别腰椎神经根受压。',
    detail: {
      what: '深臀综合征（Deep Gluteal Syndrome，传统常称梨状肌综合征）是指坐骨神经在臀部深层非椎间盘间隙受到梨状肌、闭孔内肌/孖肌等深层外旋肌群痉挛、肥厚或纤维索带刺激引起的臀部深处痛及坐骨神经样牵涉症状。',
      anatomy: '涉及臀大肌深面的梨状肌、闭孔内肌、股方肌及紧贴其下缘（少数人穿行肌腹）走行的坐骨神经。',
      whyGym: '跑步量骤增、深蹲臀推容量突涨但臀中肌与核心控制欠佳导致深层外旋肌过度代偿、长时久坐办公挤压深臀区，以及习惯用硬质按摩球对着臀部最痛点死命按压刺激坐骨神经。',
      symptoms: '以单侧臀部正中深处闷痛、酸紧和坐立不安（久坐超过 20–30 分钟明显加重）为主要特征，爬楼梯或跨大步时牵扯感增强，有时向下放射至大腿后侧。',
      triggers: '长时间久坐硬凳、大跑量、高频大重量深蹲与硬质筋膜球过度重压臀深部。',
      differentials: [
        { id: 'disc', note: '腰椎间盘突出引起的坐骨神经痛往往伴腰部屈曲痛、咳嗽加重，且更常引起明确小腿足部皮节麻木与肌力下降。' },
        { id: 'hight', note: '近端腘绳肌腱病痛点紧贴更靠下的坐骨结节骨缘（屁股微笑线处），而非臀部正中深处。' },
        { id: 'si', note: '骶髂关节痛位置更偏内上方靠近腰骶交界。' }
      ],
      selfCheck: '观察坐软垫与硬凳的痛感差距，确认无足部明显无力或会阴异常；停止用硬球长时间重压坐骨神经通路。',
      trainingMod: '每隔 30–40 分钟起身走动减少臀深部静压；暂停诱发症状的高跑量与大幅度深屈髋内旋压腿；优先温和强化臀大肌与臀中肌分担深层小外旋肌的工作负荷。',
      alternatives: [
        '双腿臀桥与温和站姿髋外展',
        '无痛小幅高箱深蹲与对称中立位下肢训练',
        '轻柔仰卧“4 字”温和牵伸（仅感到轻度舒展，不引出腿麻或刺痛）'
      ],
      rehab: [
        {
          stage: '阶段一 · 减轻深层挤压与神经激惹',
          focus: '改善坐姿减压、停用硬球暴力按压，温和活动髋关节并保持短时步行；若伴明确腿麻持续不退，先面诊排除腰椎病变。',
          criteria: '静坐 30 分钟内臀深处酸胀显著减弱，腿后牵涉感消退。'
        },
        {
          stage: '阶段二 · 强化大肌群分担负荷',
          focus: '渐进强化臀大肌（臀桥、罗马尼亚硬拉轻负荷）、臀中肌（站姿外展、侧卧抬腿）及骨盆核心稳定。',
          criteria: '常规下肢力量训练与慢跑后次晨无臀深部紧痛。'
        }
      ],
      returnToTrain: '待久坐与中低负荷臀腿训练连续 2 周无深部牵涉痛后，逐步恢复正常跑量与深蹲硬拉负荷。',
      redFlags: '下肢出现明显足部麻木、勾脚无力、会阴区感觉异常或大小便改变，或夜间静息剧痛持续加重，请立即就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Piriformis Syndrome', url: 'https://my.clevelandclinic.org/health/diseases/23495-piriformis-syndrome' },
      { label: 'NCBI StatPearls · Piriformis Syndrome', url: 'https://www.ncbi.nlm.nih.gov/books/NBK448172/' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/23495-piriformis-syndrome',
    videoIds: ['m1', 'm4', 'm5']
  },
  {
    id: 'add',
    areas: ['hip', 'quad'],
    subRegions: ['大腿内侧近根部'],
    name: '内收肌拉伤与肌腱病',
    en: 'Adductor Strain & Tendinopathy (Groin Strain)',
    also: '内收肌群拉伤 大腿内侧痛 腹股沟拉伤',
    spot: '大腿内侧近腹股沟起点或肌腹',
    lifts: '相扑硬拉 深蹲 侧弓步 球类',
    phases: ['下放/离心底部', '推起/发力启动'],
    alert: false,
    severity: 'manage',
    clues: '宽距相扑硬拉、大跨步侧弓步或球类急停变向时大腿内侧突然拉扯痛（急性拉伤），或反复加量后内侧根部渐进酸痛（肌腱病），随后并腿、迈大步时明显。',
    care: '急性期立即停止宽距蹲拉与暴力开髋拉伸；若大腿内侧迅速出现大片瘀青、摸到凹陷或正常行走明显困难，应当日就医排查肌腱撕脱。',
    detail: {
      what: '内收肌损伤最常累及长收肌肌腱交界处或耻骨起点，包含急性纤维拉伤与慢性内收肌腱病两种常见形式，在相扑硬拉爱好者和足球/球类运动者中尤为高频。',
      anatomy: '内收肌群包括长收肌、短收肌、大收肌、股薄肌与耻骨肌，起自耻骨支并止于股骨内侧，不仅负责并腿，在大角度深蹲与宽距拉举中也强力参与伸髋。',
      whyGym: '宽距相扑硬拉或超宽站距深蹲突然加量、热身不充分即做大幅侧弓步或急停变向，都会使内收肌在拉长位承受高离心张力。',
      symptoms: '大腿内侧近根部局限压痛，并拢双膝抗阻或向外迈大步时拉扯痛明显；轻度拉伤行走基本正常，中重度拉伤伴局部肿胀、瘀青与跛行。',
      triggers: '宽距相扑硬拉、宽距深蹲底部、侧弓步、蛙跳及球类变向加速。',
      differentials: [
        { id: 'fai', note: 'FAI 痛点更偏腹股沟正前方深处关节内，并腿抗阻通常并非最突出的诱发点。' },
        { id: 'groin', note: '运动性腹股沟痛常累及下腹边缘，收紧腹直肌（卷腹）时同步痛。' }
      ],
      selfCheck: '观察仰卧屈膝双膝轻夹软枕时的痛感程度，并查看大腿内侧是否有明显肿胀或瘀青；急性期不要强行劈叉拉伸。',
      trainingMod: '暂时停用相扑硬拉、宽距深蹲与侧弓步；常规窄至中站距的浅幅下肢动作只要全程无内侧拉扯痛可谨慎评估，但急性中重度拉伤前 3–5 天应以无痛步行与保护为主。',
      alternatives: [
        '中窄站距高脚杯浅蹲或可控幅度腿举（无内侧痛前提）',
        '仰卧双腿臀桥与上肢/核心中立位训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 等长激活与无痛活动',
          focus: '仰卧屈膝夹软球/枕头温和等长内收（痛感 ≤2/10，保持 10–20 秒 × 4–5 次），配合无痛范围内小幅髋外展/内收活动。',
          criteria: '日常大步走路与夹枕无明显痛感。'
        },
        {
          stage: '阶段二 · 渐进动态内收强化（哥本哈根路径）',
          focus: '从侧卧下腿抬起、弹力带站姿内收过渡到短力臂（屈膝位）哥本哈根内收保持，再逐步过渡到长力臂动态练习与受控宽站距深蹲。',
          criteria: '双侧内收肌力量接近对称，温和侧弓步无拉扯痛。'
        },
        {
          stage: '阶段三 · 回归变向与相扑拉举',
          focus: '循序增加深蹲站距与硬拉负荷，球类人群先完成直线慢跑再逐步加入侧向折返与急停。',
          criteria: '专项发力及次晨无内侧压痛反弹。'
        }
      ],
      returnToTrain: '轻度（I 度）内收肌拉伤常在 2–3 周逐步恢复；中度（II 度）或慢性肌腱病通常需要 4–8 周以上系统阶梯强化，切忌在未恢复力量前仓促重返极限宽距拉举。',
      redFlags: '受伤瞬间闻及清脆弹响、大腿内侧大片瘀青肿胀、局部触及明显凹陷或完全无法正常行走，请当日就医排查完全性肌腱撕脱。'
    },
    refs: [
      { label: 'Cleveland Clinic · Groin Strain', url: 'https://my.clevelandclinic.org/health/diseases/groin-strain' },
      { label: 'BJSM · Copenhagen Adduction Exercise & Groin Prevention', url: 'https://bjsm.bmj.com/content/53/3/150' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/groin-strain',
    videoIds: ['m1', 'm5']
  },
  {
    id: 'flex',
    areas: ['hip', 'quad'],
    subRegions: ['大腿根前侧（屈髋肌区）', '大腿上端近髋前'],
    name: '急性髋屈肌拉伤',
    en: 'Acute Hip Flexor Strain',
    also: '髂腰肌拉伤 股直肌近端拉伤 冲刺大腿根拉伤',
    spot: '髋前侧至大腿最上端前侧',
    lifts: '冲刺 踢腿 高抬腿 跳跃 抬腿',
    phases: ['推起/发力启动', '突发爆发加速瞬间'],
    alert: false,
    severity: 'manage',
    clues: '冲刺起跑、踢球或快速高抬腿瞬间大腿根前侧突发锐痛，随后主动抬腿发力明显受限或无力；与长期只有蹲到底才顶痛的慢性撞击经历不同。',
    care: '立即停止冲刺、跳跃与负重抬腿，急性期切勿强行弓步向后猛拉伤处；若出现明显肿胀瘀青、跛行或完全无法抬腿，应及时就医排查股直肌撕脱或撕裂。',
    detail: {
      what: '急性髋屈肌拉伤指负责屈髋的髂腰肌或跨髋膝的股直肌近端肌腹/肌腱在爆发性加速或强离心伸髋瞬间发生的肌纤维撕裂。',
      anatomy: '主要累及髂腰肌远端或股直肌近端（起自髂前下棘，青少年群体还需留意髂前下棘骨骺撕脱）。',
      whyGym: '热身不足时的全力冲刺、踢腿、跳箱起跳及高速折返跑是典型触发动作。',
      symptoms: '明确的急性发作时刻，伴髋前侧局限压痛、主动屈髋抬膝（如上台阶、穿裤）疼痛及力量下降；中重度拉伤可见局部肿胀与瘀青。',
      triggers: '全力冲刺起跑、踢球射门、爆发高抬腿与负重抬腿。',
      differentials: [
        { id: 'psoas', note: '慢性髂腰肌腱病起病隐匿渐进，急性拉伤有清晰的受伤时间点。' },
        { id: 'bone', note: '跑步加量后渐进加重的腹股沟负重痛需警惕股骨颈骨应力损伤，切勿当作普通拉伤继续承重。' }
      ],
      selfCheck: '记录受伤瞬间动作与能否正常平稳步行；急性期切勿反复测试高抬腿或大幅弓步拉伸前侧。',
      trainingMod: '急性前 3–5 天相对休息并维持无痛平稳步行；暂停冲刺、跑跳、深蹲与举腿训练，待日常行走和抬腿上下楼无痛后再进入渐进强化。',
      alternatives: [
        '急性痛平稳后，先保留无痛的上肢、双腿臀桥与温和核心控制训练'
      ],
      rehab: [
        {
          stage: '阶段一 · 保护与无痛屈髋激活',
          focus: '仰卧滑跟、低幅双腿臀桥及极轻阻力的中立位屈髋等长激活，控制在无明显拉扯痛范围。',
          criteria: '正常步态步行与上下楼梯完全无痛。'
        },
        {
          stage: '阶段二 · 动态屈髋与股四头肌渐进强化',
          focus: '弹力带慢速屈髋抬膝、受控浅幅箱式深蹲与温和弓步下蹲，逐步恢复离心耐受。',
          criteria: '双侧主动抬腿力量接近，慢跑过渡无前侧拉痛。'
        },
        {
          stage: '阶段三 · 回归加速与冲刺',
          focus: '由 60%–70% 速度直线加速逐步过渡至全力冲刺和变向。',
          criteria: '高速跑动次晨无前侧僵硬压痛。'
        }
      ],
      returnToTrain: '轻度拉伤通常需 2–3 周，中度拉伤常需 4–8 周循序恢复，避免痛刚消就立刻全力冲刺导致二次拉伤。',
      redFlags: '青少年冲刺瞬间髋前突响剧痛（排查骨骺撕脱骨折）、大片瘀青肿胀、明显跛行或完全无法主动抬腿，请当日就医。'
    },
    refs: [
      { label: 'Cleveland Clinic · Hip Flexor Strain', url: 'https://my.clevelandclinic.org/health/diseases/23978-hip-flexor-strain' },
      { label: 'HSS · Hip Flexor Strain Overview', url: 'https://www.hss.edu/condition-list_hip-flexor-strain.asp' }
    ],
    url: 'https://my.clevelandclinic.org/health/diseases/23978-hip-flexor-strain',
    videoIds: ['slide', 'm5']
  },
  {
    id: 'hight',
    areas: ['glute', 'ham'],
    subRegions: ['坐骨下方（臀腿交界）'],
    name: '近端腘绳肌腱病',
    en: 'Proximal Hamstring Tendinopathy (PHT)',
    also: '坐骨下缘痛 屁股下缘痛 RDL痛 瑜伽臀痛',
    spot: '坐骨结节正下方（臀部与大腿后侧交界“微笑线”处）',
    lifts: '罗马尼亚硬拉 硬拉 跑步 深蹲 箭步蹲',
    phases: ['下放/离心底部', '久坐硬凳或爬坡跑时'],
    alert: false,
    severity: 'manage',
    clues: '坐硬凳久了、开车、爬坡跑或做罗马尼亚硬拉/深蹲髋部大幅折叠时，臀部最下缘坐骨附近出现精准钝痛或锐痛，通常热身后暂时缓解但次晨发僵。',
    care: '先缩短罗马尼亚硬拉的下放深度，避免在拉伸末端强行压腿前屈（深度屈髋会在坐骨处剧烈压迫肌腱）；若伴沿腿向下放射麻痛，需排查坐骨神经受激。',
    detail: {
      what: '近端腘绳肌腱病（Proximal Hamstring Tendinopathy，简称 PHT）是腘绳肌总肌腱在附着于坐骨结节处因“高张力牵拉 + 坐骨骨面压缩”复合超载引起的顽固性肌腱病，在长跑者、力量训练者与高频前屈拉伸人群中极为常见。',
      anatomy: '半膜肌、半腱肌与股二头肌长头共同汇聚附着于骨盆坐骨结节，紧邻坐骨神经通路。当髋关节大幅屈曲时，总肌腱紧紧绕压在坐骨结节骨面上承受极高压缩应力。',
      whyGym: '大重量深幅罗马尼亚硬拉（RDL）、直腿硬拉、大步距前倾箭步蹲、上坡冲刺跑，以及频繁猛压“坐姿体前屈”强拉大腿后侧，都是经典诱因。',
      symptoms: '患者能明确指出臀部下缘骨头下方一点酸痛；坐硬木椅或汽车座椅超过 15–20 分钟即隐痛难忍，深蹲底部或硬拉下放最低点牵扯感明显。',
      triggers: '深幅罗马尼亚硬拉（RDL）、直腿硬拉、上坡跑、深蹲底部、长坐硬凳及猛力前屈压腿拉伸。',
      differentials: [
        { id: 'piri', note: '深臀/梨状肌综合征痛点偏臀部后正中上方，近端腘绳肌腱病精准紧贴下方坐骨结节下缘。' },
        { id: 'ham', note: '急性腘绳肌拉伤多在冲刺或离心瞬间突发痛，痛点常位于大腿后侧中段肌腹。' },
        { id: 'sci', note: '坐骨神经痛常呈放射过电感并过膝直达小腿足部。' }
      ],
      selfCheck: '观察是否坐硬凳痛而站立较舒适、以及在髋部微屈的浅幅动作下是否明显轻松；严禁继续做大幅度直腿体前屈猛拉大腿后侧。',
      trainingMod: '第一步是减少“深屈髋压缩”：暂停深幅罗马尼亚硬拉、早安式体前屈、上坡跑与一切静态压腿拉伸；日常在硬椅上垫软坐垫并减少久坐；保留在髋部相对伸直位（低屈髋角）完成的后链训练。',
      alternatives: [
        '俯卧或坐姿可控幅度腿弯举（低屈髋角度，对坐骨止点压缩最小）',
        '双腿低幅臀桥 → 单腿渐进臀桥',
        '架上高位半程硬拉（Rack Pull，避开深屈髋底部）'
      ],
      rehab: [
        {
          stage: '阶段一 · 去除压缩与低屈髋等长镇痛',
          focus: '仰卧双腿臀桥（膝略微远离臀部以更多募集腘绳肌）等长保持 30–45 秒 × 4 组，或俯卧温和等长腿弯举，控制痛感 ≤3/10 且次日无加重。',
          criteria: '日常坐硬凳耐受时间延长，次晨坐骨下缘僵痛减轻。'
        },
        {
          stage: '阶段二 · 慢速重阻重建（低屈髋 → 中屈髋）',
          focus: '单腿臀桥、滑盘仰卧离心伸腿、俯卧慢速腿弯举与浅幅高位罗马尼亚硬拉（仅下放至膝盖上方无痛区间）。',
          criteria: '中等负荷腿弯举与高位硬拉全程平稳，24 小时反应良好。'
        },
        {
          stage: '阶段三 · 逐步恢复深屈髋与跑步速度',
          focus: '循序加深罗马尼亚硬拉行程，随后恢复平地跑与间歇加速，最后才缓慢引入爬坡跑。',
          criteria: '完整行程硬拉与常规跑量后坐骨下缘无压痛反弹。'
        }
      ],
      returnToTrain: '近端腘绳肌腱病康复周期通常需要 8–16 周耐心推进。切勿急于“把筋拉开”，而应通过渐进承重让肌腱重新适应高屈髋负荷。',
      redFlags: '突发臀下剧烈弹响伴大片瘀青及无法伸髋发力（需当日急诊排查坐骨结节肌腱撕脱），或伴随明显小腿足部放射麻木无力，请及时就医。'
    },
    refs: [
      { label: 'NHS · Proximal Hamstring Tendinopathy Guide', url: 'https://www.cht.nhs.uk/services/clinical-services/physiotherapy-outpatients/hip/proximal-hamstring-tendinopathy' },
      { label: 'JOSPT · Proximal Hamstring Tendinopathy: Clinical Aspects & Rehab (Goom et al.)', url: 'https://pubmed.ncbi.nlm.nih.gov/27096249/' }
    ],
    url: 'https://www.cht.nhs.uk/services/clinical-services/physiotherapy-outpatients/hip/proximal-hamstring-tendinopathy',
    videoIds: ['m5', 'slide']
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = conditionsTrunk;
}
