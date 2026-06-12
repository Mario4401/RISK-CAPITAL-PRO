function quickCalculate(){
  syncToConstructionFromQuick();
  const side=qSide.value,entry=n(qEntry.value),stop=n(qStop.value),target=n(qTarget.value),risk=n(qRisk.value),maxCap=n(qCapital.value);
  if(!entry||!stop||!risk){alert("Entrada, stop y riesgo son obligatorios.");return;}
  const rps=riskPerShare(entry,stop);
  let shares=calcSharesByRisk(entry,stop,risk);
  if(maxCap && shares*entry>maxCap) shares=Math.floor(maxCap/entry);
  const capital=shares*entry, loss=shares*rps, rr=target?rewardR(side,entry,stop,target):null;
  qRiskShare.textContent=money(rps);
  qStopPct.textContent=fmt((rps/entry)*100,2)+"%";
  qShares.textContent=shares;
  qCapitalUsed.textContent=money(capital);
  qRealLoss.textContent=money(loss);
  qRR.textContent=rr!==null?fmt(rr,2)+"R":"—";
}