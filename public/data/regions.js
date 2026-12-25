// 解剖部位、精细子区域、常见诱发动作与安全分流配置
// 数据与视图分离；保留原有 regions 数组索引兼容以支持既有工具与测试。

const regionDetails = {
  head: {
    name: '头面',
    en: 'Head & Face',
    anatomy: '颅骨、颞下颌关节、颈枕过渡肌群',
    guidance: '突发剧烈头痛，或伴随口角歪斜、言语不清、视物重影、单侧肢体无力时，请立即呼叫急救。外伤后或首次在训练中出现的剧烈头痛应优先就医评估。',
    subRegions: ['后枕部与太阳穴', '前额与双侧搏动痛', '下颌与耳前'],
    commonLifts: ['深蹲', '硬拉', '卧推', '跑步'],
    exercises: []
  },
  neck: {
    name: '颈部',
    en: 'Cervical Spine & Neck',
    anatomy: '颈椎（C1–C7）、斜方肌上部、肩胛提肌、颈深屈肌',
    guidance: '长时间低头或大重量负重后常表现为局部酸紧。练习时保持坐姿稳定、视线水平，小幅温和活动即可，避免用力后仰或快速甩头。如出现头晕、视物异常或手臂放射麻木，请停止活动并就医。',
    subRegions: ['后颈与颈肩交界', '颈侧斜方肌上束', '沿肩臂放射的条索感'],
    commonLifts: ['深蹲', '推举', '划船', '硬拉'],
    exercises: ['chin', 'blade']
  },
  shoulder: {
    name: '肩部',
    en: 'Shoulder Complex',
    anatomy: '盂肱关节、肩袖肌群（冈上/冈下/小圆/肩胛下肌）、肱二头肌长头腱、肩锁关节、肩胛骨',
    guidance: '肩部活动度大、稳定依赖肩袖与肩胛协同。轻度酸胀或僵紧时，优先在无痛范围内平稳活动，避免耸肩代偿或强行越过痛弧。',
    subRegions: ['肩前侧', '肩外侧至上臂', '肩顶部（锁骨外端）', '肩后侧或关节深处'],
    commonLifts: ['卧推', '推举', '侧平举', '引体向上', '双杠臂屈伸', '划船'],
    exercises: ['blade', 'raise']
  },
  chest: {
    name: '胸部',
    en: 'Chest & Anterior Thorax',
    anatomy: '胸骨、肋软骨、胸大肌、胸小肌',
    guidance: '新发或原因不明的胸痛应优先就医排查心肺问题。若伴随胸闷压榨感、气短、冷汗、恶心，或疼痛放射至手臂、下颌与背部，请立即呼叫急救，切勿自行驾车前往医院。',
    subRegions: ['胸骨旁与肋软骨区', '胸大肌外侧与腋前缘', '锁骨下方'],
    commonLifts: ['卧推', '飞鸟', '双杠臂屈伸', '俯卧撑'],
    exercises: []
  },
  arm: {
    name: '上臂',
    en: 'Upper Arm',
    anatomy: '肱骨、肱二头肌、肱三头肌、肱肌',
    guidance: '轻度训练后酸胀可先做空手屈伸，保持大臂贴近躯干、缓慢下放，暂不增加外部负重。若训练中突发弹响、瘀青或肌肉外形改变，应当天就医。',
    subRegions: ['上臂前侧（二头肌区）', '上臂后侧（三头肌区）', '三角肌止点外侧'],
    commonLifts: ['弯举', '引体向上', '卧推', '臂屈伸'],
    exercises: ['curl', 'hold']
  },
  elbow: {
    name: '肘部',
    en: 'Elbow Joint',
    anatomy: '肱骨内外上髁、尺骨鹰嘴、桡骨头、前臂屈伸肌起点、尺神经沟',
    guidance: '先在无负重条件下缓慢屈伸，避免猛力锁死肘关节。能够在舒适范围内稳定完成屈肘停留后，再逐步恢复抓握与拉举负荷。',
    subRegions: ['肘外侧骨突附近', '肘内侧骨突附近', '肘窝前方', '肘尖后方'],
    commonLifts: ['划船', '引体向上', '弯举', '卧推', '臂屈伸', '硬拉'],
    exercises: ['curl', 'hold']
  },
  forearm: {
    name: '前臂',
    en: 'Forearm',
    anatomy: '桡骨、尺骨、腕伸肌群、腕屈肌群、旋前圆肌',
    guidance: '将前臂平稳承托在桌面，在轻松状态下活动手指与腕关节，暂避免持续大力抓握或大重量反握弯举。',
    subRegions: ['前臂背侧（伸腕肌群）', '前臂掌侧（屈腕肌群）', '近肘或近腕肌腹'],
    commonLifts: ['硬拉', '引体向上', '弯举', '划船', '攀岩'],
    exercises: ['fist', 'wrist']
  },
  wrist: {
    name: '手腕',
    en: 'Wrist Joint',
    anatomy: '桡骨与尺骨远端、腕骨、三角纤维软骨复合体（TFCC）、腕管',
    guidance: '将前臂置于桌面、手腕自然探出桌沿，在较小且舒适的范围内轻缓活动。出现手腕承重痛时，建议暂时减少徒手撑地和大角度背伸卧推。',
    subRegions: ['手腕小指侧（尺侧）', '手腕拇指侧（桡侧）', '掌侧正中（腕管区）', '腕背正中'],
    commonLifts: ['卧推', '俯卧撑', '推举', '弯举', '硬拉', '前蹲'],
    exercises: ['fist', 'wrist']
  },
  hand: {
    name: '手掌与手指',
    en: 'Hand & Fingers',
    anatomy: '掌骨、指骨、屈指肌腱与滑车、指间关节囊',
    guidance: '缓慢收拢与舒展手指即可，无需强求指尖触及掌心。若手指出现弹响或卡顿无法自行伸直，请勿用另一只手强行扳直。',
    subRegions: ['手指掌侧根部', '指间关节', '大鱼际或掌心'],
    commonLifts: ['硬拉', '引体向上', '攀岩', '划船'],
    exercises: ['fist', 'fan']
  },
  back: {
    name: '上背',
    en: 'Upper Back & Thoracic Spine',
    anatomy: '胸椎、肩胛骨、中下斜方肌、菱形肌、竖脊肌胸段',
    guidance: '练习时保持躯干中立，让双侧肩胛骨轻柔向脊柱靠拢，避免挺腰代偿。如突发剧烈背痛或伴随胸闷、呼吸困难，请立即就医。',
    subRegions: ['肩胛骨内侧缘之间', '肩胛骨下角附近', '胸椎中段'],
    commonLifts: ['划船', '硬拉', '引体向上', '深蹲'],
    exercises: ['blade', 'raise']
  },
  low: {
    name: '腰背',
    en: 'Lower Back & Lumbar Spine',
    anatomy: '腰椎（L1–L5）、椎间盘、腰椎小关节、骶骨、竖脊肌与多裂肌',
    guidance: '急性轻度紧张时可仰卧放松双腿，在维持腰部自然舒适弧度的前提下温和活动下肢。若伴随会阴区麻木、大小便控制异常或双下肢新发无力，属于急症信号，需立即急诊。',
    subRegions: ['腰椎正中深处', '脊柱两侧肌肉区', '腰骶交界与臀上方', '沿臀腿向下放射'],
    commonLifts: ['硬拉', '深蹲', '划船', '推举', '腿举'],
    exercises: ['slide', 'm5']
  },
  abdomen: {
    name: '腹部与腹股沟上缘',
    en: 'Abdomen & Groin Border',
    anatomy: '腹直肌、腹内外斜肌、腹股沟管、耻骨联合上缘',
    guidance: '原因不明的腹痛或腹股沟新发隆起应优先由医生面诊评估。若突发剧痛、局部压痛拒按、包块变硬无法回纳，或伴呕吐、黑便、晕厥，请立即急诊。',
    subRegions: ['下腹与大腿根交界', '腹股沟隆起区', '上腹或腹壁中线'],
    commonLifts: ['深蹲', '硬拉', '卷腹', '冲刺'],
    exercises: []
  },
  hip: {
    name: '髋部',
    en: 'Hip Joint',
    anatomy: '髋臼、股骨头颈、髋臼盂唇、髂腰肌、臀中肌腱、内收肌起点',
    guidance: '先观察站立位小幅重心转移是否平稳舒适。若深蹲或坐低凳时反复出现腹股沟深处夹痛或顶住感，建议先避开该角度，不必反复深蹲试痛。',
    subRegions: ['腹股沟深处（髋前深层）', '大腿根前侧（屈髋肌区）', '髋外侧骨突（大转子区）', '大腿内侧近根部'],
    commonLifts: ['深蹲', '腿举', '硬拉', '抬腿', '跑步', '箭步蹲'],
    exercises: ['m1', 'm4']
  },
  glute: {
    name: '臀部',
    en: 'Gluteal Region',
    anatomy: '骨盆后侧、臀大肌、臀中肌、梨状肌与深层外旋肌群、坐骨结节',
    guidance: '先评估双脚平稳承重时的舒适度；进行低幅臀桥时只需让骨盆轻柔离开垫面，保持腰椎稳定，避免顶腰。',
    subRegions: ['臀外侧偏上', '臀部深处正中', '坐骨下缘（臀腿交界）', '骶髂关节偏单侧'],
    commonLifts: ['硬拉', '深蹲', '箭步蹲', '跑步', '臀推'],
    exercises: ['m1', 'm5']
  },
  quad: {
    name: '大腿前侧',
    en: 'Anterior Thigh',
    anatomy: '股骨、股四头肌（股直肌、股外/内/中间肌）、髂胫束近端',
    guidance: '轻度酸胀可从仰卧滑跟和坐姿无负重伸膝开始，坐姿练习时保持大腿稳定贴合椅面，动作节奏平缓。',
    subRegions: ['大腿前侧中段肌腹', '大腿上端近髋前', '大腿外侧'],
    commonLifts: ['深蹲', '腿举', '腿屈伸', '冲刺', '跑步'],
    exercises: ['slide', 'extend']
  },
  ham: {
    name: '大腿后侧',
    en: 'Posterior Thigh',
    anatomy: '坐骨结节、股二头肌、半腱肌、半膜肌、坐骨神经通路',
    guidance: '仰卧滑跟时留在舒适的活动范围内，避免在急性酸痛期强行大幅牵拉大腿后侧。若奔跑或离心下放中突闻弹响并伴大片瘀青，应尽快至运动医学科检查。',
    subRegions: ['大腿后侧中段肌腹', '坐骨下方臀腿交界', '膝后偏上方'],
    commonLifts: ['硬拉', '罗马尼亚硬拉', '腿弯举', '冲刺', '跑步'],
    exercises: ['slide', 'm5']
  },
  knee: {
    name: '膝盖',
    en: 'Knee Joint',
    anatomy: '髌骨、髌股关节、股四头肌腱、髌腱、内外侧半月板、交叉与副韧带',
    guidance: '仰卧滑跟时保持膝盖朝向正上方、脚跟轻柔贴垫移动。若膝关节突然卡顿无法完全伸直、明显肿胀积液或行走时打软腿，应先完成临床评估。',
    subRegions: ['髌骨周围或后方', '髌骨下方（髌腱）', '髌骨上方（股四头肌腱）', '膝内外侧关节缝', '膝外侧偏上', '膝后方（腘窝）'],
    commonLifts: ['深蹲', '腿举', '跑步', '跳跃', '下楼', '骑行'],
    exercises: ['slide', 'extend']
  },
  shin: {
    name: '小腿前侧',
    en: 'Anterior Lower Leg',
    anatomy: '胫骨、腓骨、胫骨前肌、胫骨内侧缘骨膜',
    guidance: '暂时降低引发症状的跑跳冲击量。若胫骨存在明确的局限骨点压痛，或日常步行即诱发疼痛，应及时就医排查骨应力损伤。',
    subRegions: ['胫骨内侧缘一段', '小腿前外侧肌腹', '局限骨点压痛'],
    commonLifts: ['跑步', '跳绳', '跳跃'],
    exercises: ['pump', 'toe']
  },
  calf: {
    name: '小腿后侧',
    en: 'Posterior Lower Leg',
    anatomy: '腓肠肌、比目鱼肌、跟腱肌腱移行部、深静脉血管',
    guidance: '若单侧小腿突发肿胀、皮温升高、明显压痛或肤色改变，请勿按摩或热敷，应尽快就医排查深静脉血栓；若同时伴胸痛或气短，立即呼叫急救。',
    subRegions: ['小腿肚上段（腓肠肌）', '小腿深层偏下（比目鱼肌）', '跟腱上方移行处'],
    commonLifts: ['跑步', '提踵', '跳跃', '冲刺'],
    exercises: ['pump', 'heel']
  },
  ankle: {
    name: '脚踝',
    en: 'Ankle Joint',
    anatomy: '内外踝、距骨、下胫腓联合、跟腱、距腓前韧带、腓骨肌腱与胫后肌腱',
    guidance: '在无痛范围内小幅上下活动踝关节即可。若刚经历崴脚扭伤、迅速肿胀、骨点明显压痛或难以正常承重行走，应先就医排查韧带撕裂与骨折。',
    subRegions: ['足跟后方（跟腱）', '外踝周围与后方', '内踝后下方', '踝关节正前方（屈踝夹痛）'],
    commonLifts: ['深蹲', '跑步', '跳跃', '提踵', '球类'],
    exercises: ['pump', 'heel']
  },
  foot: {
    name: '足底与脚趾',
    en: 'Foot & Toes',
    anatomy: '跟骨、足底筋膜、跖骨、第一跖趾关节、足内在肌',
    guidance: '坐姿下保持脚跟稳贴地面，轻缓抬起前脚掌即可，无需用力抓地。持续的足背或足跟定点骨痛需警惕应力性骨折。',
    subRegions: ['脚跟底面偏内侧', '前脚掌跖骨头下方', '大脚趾根部底面', '足背或足弓内侧'],
    commonLifts: ['跑步', '跳绳', '箭步蹲', '提踵', '徒步'],
    exercises: ['toe', 'heel']
  }
};

// 兼容旧结构的 regions 映射：[名称, 解剖结构, 基础说明, 动作1?, 动作2?]
const regions = Object.fromEntries(
  Object.entries(regionDetails).map(([key, d]) => [
    key,
    d.exercises.length ? [d.name, d.anatomy, d.guidance, ...d.exercises] : [d.name, d.anatomy, d.guidance]
  ])
);

const types = [
  ['训练后酸胀', '局部闷酸或疲劳感，不影响日常动作', 'manage'],
  ['僵硬发紧', '久坐或晨起活动不开，热身后多有缓解', 'manage'],
  ['特定角度夹痛或卡顿', '屈伸到某个角度出现挤压感或弹响', 'assess'],
  ['发麻、刺痛或放射感', '针刺、过电感或沿神经走向串痛', 'urgent'],
  ['突发锐痛、肿胀或发热', '外伤扭撞、弹响撕裂感或局部红热', 'urgent'],
  ['静息痛、夜痛或反复难辨', '不运动也隐痛，或持续数周不见好转', 'assess']
];

const painPhases = [
  { id: 'eccentric', label: '下放/离心底部', hint: '如卧推触胸、深蹲底部、硬拉下放' },
  { id: 'concentric', label: '推起/发力启动', hint: '如推起发力、起跳蹬地、拉起瞬间' },
  { id: 'lockout', label: '顶峰/末端角度', hint: '如过头举直、肘膝完全伸直或后仰' },
  { id: 'after', label: '训练后或次晨', hint: '练时还好，冷却后或第二天早晨发僵疼痛' },
  { id: 'rest', label: '日常动作或静息', hint: '穿衣、上下楼、侧睡压迫或静息时不适' }
];

const groups = [
  ['头颈与躯干', 'head neck chest abdomen back low'],
  ['上肢', 'shoulder arm elbow forearm wrist hand'],
  ['下肢', 'hip glute quad ham knee shin calf ankle foot']
];

const triageAdvice = [
  {
    title: '轻度酸胀：先确认日常功能未受限',
    summary: '如果仅表现为训练后的温和酸胀，且日常活动不受影响，可先通过小幅、低负荷活动促进循环并观察次日反应。',
    allowPractice: true
  },
  {
    title: '僵硬发紧：在舒适范围内温和恢复活动',
    summary: '建议先从温和的关节控制练习开始，在舒适的活动范围内缓慢移动，不必急于拉伸到末端极限。',
    allowPractice: true
  },
  {
    title: '角度夹痛或卡顿：避开诱发角度，不反复试痛',
    summary: '建议先退出引起挤压痛的动作角度，不要通过反复下蹲、压肩或用力掰动来验证疼痛。若症状反复出现，建议预约运动医学科或物理治疗师评估；如关节突然无法正常屈伸，请立即就医。',
    allowPractice: false
  },
  {
    title: '神经样麻刺或放射感：暂停刺激动作并尽快评估',
    summary: '建议立即停止会诱发麻木或放射痛的训练动作，记录麻木覆盖的具体区域、持续时间与触发体位，尽快面诊评估。若伴随新发肌力下降或麻木范围扩大，请及时就医。',
    allowPractice: false
  },
  {
    title: '急性疼痛、肿胀或发热：优先完成临床排查',
    summary: '建议暂停当前部位负重训练。突发剧痛、关节明显红热肿胀建议当日就医；外伤后无法承重、外观畸形或伴随麻木时，请直接前往急诊。',
    allowPractice: false
  },
  {
    title: '静息痛、夜痛或反复不适：建议整理线索后就医',
    summary: '暂不建议自行跟练。你可以先在下方的运动医学科普中核对位置线索，记录疼痛持续周期与诱发动作，携带这些信息面诊运动医学科或康复科。',
    allowPractice: false
  }
];

const redFlagList = [
  '胸痛伴胸闷压榨感、气短、冷汗或向手臂/下颌放射；突发剧烈头痛、口齿不清或单侧肢体无力；腰痛伴会阴区麻木或大小便异常——请立即呼叫当地急救。',
  '外伤后无法正常承重、关节突然无法正常屈伸（真性交锁）、明显外观畸形、新发显著肌力下降、关节红肿热痛伴发热，或单侧小腿突发肿痛发热——请及时前往医院评估。'
];

const safety = '<div class="callout callout-danger"><strong>优先就医与急救指征</strong><p>' + redFlagList[0] + '</p><p>' + redFlagList[1] + '</p></div>';

const refs = [
  ['JOSPT 2025 肩袖肌腱病临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/40165544/'],
  ['JOSPT 2024 跟腱中段肌腱病临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/39611662/'],
  ['JOSPT 2023 足底筋膜疼痛临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/38037331/'],
  ['JOSPT 2022 肘外侧肌腱病临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/36453071/'],
  ['JOSPT 2021 急慢性腰痛管理指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/34719942/'],
  ['JOSPT 2021 外侧踝关节扭伤临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/33789434/'],
  ['JOSPT 2019 髌股疼痛综合征临床实践指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/31475628/'],
  ['JOSPT 2018 半月板与关节软骨损伤指南（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/29385940/'],
  ['BJSM 2016 Warwick 髋关节撞击综合征国际共识', 'https://bjsm.bmj.com/content/50/19/1169'],
  ['BJSM 2013 肩胛运动障碍国际专家共识（PubMed）', 'https://pubmed.ncbi.nlm.nih.gov/23580420/'],
  ['NHS 颈部基础活动指导', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems'],
  ['NHS 肩部基础活动指导', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-shoulder-problems/'],
  ['NHS 下背部基础活动指导', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain'],
  ['NHS 膝部基础活动指导', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems'],
  ['NHS 小腿与脚踝基础活动指导', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-calf-and-ankle-problems/'],
  ['NHS 髋关节疼痛就医与自我管理', 'https://www.nhs.uk/symptoms/hip-pain/'],
  ['NHS 深静脉血栓（DVT）识别信号', 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/'],
  ['NHS 胸痛与急症识别', 'https://www.nhs.uk/symptoms/chest-pain/']
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { regionDetails, regions, types, painPhases, groups, triageAdvice, redFlagList, safety, refs };
}
