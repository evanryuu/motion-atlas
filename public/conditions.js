// 汇总全身 80 条运动医学条目（支持浏览器全局加载与 Node.js 测试直接读取）
// 本内容仅作运动医学科普与鉴别线索参考，不作为临床诊断依据。

const conditions = (() => {
  if (typeof module !== 'undefined' && module.exports && typeof require === 'function') {
    const upper = require('./data/conditions-upper.js');
    const trunk = require('./data/conditions-trunk.js');
    const knee = require('./data/conditions-knee.js');
    const ankle = require('./data/conditions-ankle.js');
    return [...upper, ...trunk, ...knee, ...ankle];
  }
  return [
    ...(typeof conditionsUpper !== 'undefined' ? conditionsUpper : []),
    ...(typeof conditionsTrunk !== 'undefined' ? conditionsTrunk : []),
    ...(typeof conditionsKnee !== 'undefined' ? conditionsKnee : []),
    ...(typeof conditionsAnkle !== 'undefined' ? conditionsAnkle : [])
  ];
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = conditions;
}
