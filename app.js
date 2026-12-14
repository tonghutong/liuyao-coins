"use strict";
const labels = ["初爻","二爻","三爻","四爻","五爻","上爻"];
const fields = [];
const rows = document.querySelector("#lines");
const status = document.querySelector("#status");
const hint = document.querySelector("#hint");
const results = document.querySelector("#results");
const toss = document.querySelector("#toss");
for (const [i,name] of labels.entries()) {
  const label = document.createElement("label");
  label.textContent = name;
  const select = document.createElement("select");
  const opts = [["","未填写"],...Object.entries(LiuYao.lineNames).map(([v,n])=>[v,v+" · "+n])];
  for (const [v,n] of opts) { const option = new Option(n,v); select.add(option); }
  select.addEventListener("change", () => { delete select.dataset.coins; show(); });
  label.append(select);
  const detail = document.createElement("span");
  detail.className = "small details";
  label.append(detail);
  rows.append(label); fields[i] = {select,detail};
}
function simulate(f) {
  const coins = [...crypto.getRandomValues(new Uint8Array(3))].map(n=>2+(n&1));
  f.select.value = String(coins.reduce((a,b)=>a+b,0));
  f.select.dataset.coins = coins.map(x=>x===3?"阳":"阴").join(" · ");
}
function element(tag,klass,text) {
  const a = document.createElement(tag);
  if (klass) a.className = klass;
  if (text) a.textContent=text;
  return a;
}
function card(title, h, bits, changes) {
  const a=element("article","hexagram");
  a.append(element("p","eyebrow",title),element("h3","",h.name+"卦 · 第 "+h.number+" 卦"));
  a.append(element("p","small","上卦 "+h.upper[2]+" "+h.upper[0]+"（"+h.upper[1]+"） · 下卦 "+h.lower[2]+" "+h.lower[0]+"（"+h.lower[1]+"）"));
  const chart=element("div","chart");
  chart.setAttribute("aria-label","卦象由上至下排列");
  for(let i=5;i>=0;i--) {
    const line=element("div","line");
    line.append(element("span","line-label",labels[i]));
    const glyph=element("span","glyph "+(bits[i]?"yang":"yin"));
    glyph.setAttribute("role","img");
    glyph.setAttribute("aria-label",bits[i]?"阳爻":"阴爻");
    glyph.append(element("i",""),element("i",""));
    line.append(glyph,element("span","moving",changes.includes(i+1)?"动":""));
    chart.append(line);
  }
  a.append(chart); return a;
}
function show() {
  fields.forEach(f=>f.detail.textContent=f.select.dataset.coins||"");
  const missing=fields.findIndex(f=>!f.select.value);
  toss.disabled=missing<0;
  results.replaceChildren();
  if(missing>=0) {
    toss.textContent="投"+labels[missing];
    status.textContent="下一未填位置："+labels[missing]+"。";
    hint.textContent="填齐六爻后显示本卦、动爻和变卦。";
    return;
  }
  toss.textContent="六爻已齐";
  const x=LiuYao.read(fields.map(f=>Number(f.select.value)));
  status.textContent="六爻已齐，可以修改任一爻查看变化。";
  hint.textContent=x.changes.length?"动爻："+x.changes.map(n=>labels[n-1]).join("、")+"。老阴变阳，老阳变阴。":"六爻皆静，无变卦。";
  results.append(card("本卦",x.base,x.original,x.changes));
  if(x.result) results.append(card("变卦",x.result,x.changed,x.changes));
}
toss.addEventListener("click",()=>{const f=fields.find(f=>!f.select.value); if(f)simulate(f);show();});
document.querySelector("#all").addEventListener("click",()=>{fields.forEach(simulate);show();});
document.querySelector("#reset").addEventListener("click",()=>{fields.forEach(f=>{f.select.value="";delete f.select.dataset.coins;});show();});
show();
