(function (root) {
  "use strict";
  // All keys and lines are written from bottom to top.
  const trigrams = [
    ["111","乾","天","☰"],["110","兑","泽","☱"],["101","离","火","☲"],["100","震","雷","☳"],
    ["011","巽","风","☴"],["010","坎","水","☵"],["001","艮","山","☶"],["000","坤","地","☷"]
  ];
  // King Wen numbers: row = upper trigram, column = lower trigram.
  const table = [
    [1,10,13,25,44,6,33,12],[43,58,49,17,28,47,31,45],
    [14,38,30,21,50,64,56,35],[34,54,55,51,32,40,62,16],
    [9,61,37,42,57,59,53,20],[5,60,63,3,48,29,39,8],
    [26,41,22,27,18,4,52,23],[11,19,36,24,46,7,15,2]
  ];
  const names = "乾 坤 屯 蒙 需 讼 师 比 小畜 履 泰 否 同人 大有 谦 豫 随 蛊 临 观 噬嗑 贲 剥 复 无妄 大畜 颐 大过 坎 离 咸 恒 遁 大壮 晋 明夷 家人 睽 蹇 解 损 益 夬 姤 萃 升 困 井 革 鼎 震 艮 渐 归妹 丰 旅 巽 兑 涣 节 中孚 小过 既济 未济".split(" ");
  const lineNames = {6:"老阴",7:"少阳",8:"少阴",9:"老阳"};
  function valid(value) { return Number.isInteger(value) && Object.hasOwn(lineNames,value); }
  function getHexagram(bits) {
    if (!Array.isArray(bits) || bits.length !== 6 || !bits.every(x=>x===0 || x===1)) throw new Error("需要六个阴阳值。");
    const lower = trigrams.findIndex(t=>t[0]===bits.slice(0,3).join(""));
    const upper = trigrams.findIndex(t=>t[0]===bits.slice(3).join(""));
    const number = table[upper][lower];
    return {number,name:names[number-1],upper:trigrams[upper].slice(1),lower:trigrams[lower].slice(1)};
  }
  function read(values) {
    if (!Array.isArray(values) || values.length !== 6 || !values.every(valid)) throw new Error("请从初爻到上爻依次填入六个 6～9 的数值。");
    const original = values.map(v=>v%2);
    const changes = values.flatMap((v,i)=>v===6||v===9?[i+1]:[]);
    const changed = original.map((b,i)=>changes.includes(i+1)?1-b:b);
    return {original,changed,changes,base:getHexagram(original),result:changes.length?getHexagram(changed):null};
  }
  const api = {getHexagram,read,lineNames};
  if(typeof module==="object"&&module.exports) module.exports=api;
  else root.LiuYao=api;
})(globalThis);
