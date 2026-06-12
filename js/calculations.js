function n(v){const x=parseFloat(v);return isNaN(x)?0:x;}
function fmt(x,d=2){return isFinite(x)?Number(x).toFixed(d):"—";}
function money(x){return isFinite(x)?Number(x).toFixed(2):"—";}
function riskPerShare(entry,stop){return Math.abs(n(entry)-n(stop));}
function calcSharesByRisk(entry,stop,riskBudget){
  const r=riskPerShare(entry,stop);
  if(!entry||!stop||!riskBudget||r<=0) return 0;
  return Math.floor(n(riskBudget)/r);
}
function calcR(side,entry,stop,exit){
  const risk=riskPerShare(entry,stop);
  if(risk<=0||!exit) return "";
  return side==="short" ? (n(entry)-n(exit))/risk : (n(exit)-n(entry))/risk;
}
function targetByR(side,entry,stop,R){
  const risk=riskPerShare(entry,stop);
  return side==="short" ? n(entry)-(risk*R) : n(entry)+(risk*R);
}
function rewardR(side,avg,stop,target){
  const risk=riskPerShare(avg,stop);
  if(risk<=0||!target) return null;
  return side==="short" ? (n(avg)-n(target))/risk : (n(target)-n(avg))/risk;
}