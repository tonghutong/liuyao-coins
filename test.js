const test=require("node:test");
const a=require("node:assert/strict");
const {getHexagram,read}=require("./core");
test("六十四种阴阳组合映射各不相同",()=>{
 const indices=Array.from({length:64},(_,i)=>getHexagram(Array.from({length:6},(_,j)=>(i>>j)&1)).number);
 a.equal(new Set(indices).size,64); a.equal(Math.min(...indices),1); a.equal(Math.max(...indices),64);
});
test("乾坤泰否、既济未济及爻次",()=>{
 const n=bits=>getHexagram([...bits].map(Number)).name;
 a.equal(n("111111"),"乾"); a.equal(n("000000"),"坤");
 a.equal(n("111000"),"泰"); a.equal(n("000111"),"否");
 a.equal(n("101010"),"既济"); a.equal(n("010101"),"未济");
});
test("乾初爻变姤，坤初爻变复",()=>{
 const y=read([9,7,7,7,7,7]); a.equal(y.base.name,"乾");a.equal(y.result.name,"姤");a.deepEqual(y.changes,[1]);
 const i=read([6,8,8,8,8,8]); a.equal(i.base.name,"坤");a.equal(i.result.name,"复");a.deepEqual(i.changes,[1]);
});
test("静卦、全动以及非法输入",()=>{
 a.equal(read([8,8,8,8,8,8]).result,null);
 a.equal(read([9,9,9,9,9,9]).result.name,"坤");
 a.throws(()=>read([8,8]));a.throws(()=>read([6,7,8,9,0,7]));
});
