function recalcConstruction(){
  syncFromConstruction();
  const side=cSide.value, entry=n(cEntry.value), stop=n(cStop.value), maxRisk=n(cMaxRisk.value), maxCapital=n(cMaxCapital.value);
  const rows=[
    {p:e1Price,pct:e1Pct,r:e1Risk,s:e1Shares,c:e1Capital},
    {p:e2Price,pct:e2Pct,r:e2Risk,s:e2Shares,c:e2Capital},
    {p:e3Price,pct:e3Pct,r:e3Risk,s:e3Shares,c:e3Capital}
  ];
  let totalShares=0,totalCapital=0,totalRisk=0,weighted=0;
  rows.forEach(row=>{
    const price=n(row.p.value), pct=n(row.pct.value);
    const riskBudget=maxRisk*(pct/100);
    const shares=calcSharesByRisk(price,stop,riskBudget);
    const capital=shares*price;
    const risk=shares*riskPerShare(price,stop);
    row.r.value=money(risk);
    row.s.value=shares;
    row.c.value=money(capital);
    totalShares+=shares; totalCapital+=capital; totalRisk+=risk; weighted+=shares*price;
  });
  const avg=totalShares?weighted/totalShares:0;
  sumShares.textContent=totalShares;
  sumCapital.textContent=money(totalCapital);
  sumRemainingCapital.textContent=money(maxCapital-totalCapital);
  sumRisk.textContent=money(totalRisk);
  sumRemainingRisk.textContent=money(maxRisk-totalRisk);
  sumAvgPrice.textContent=avg?money(avg):"—";
  sumR1.textContent=cR1.value&&avg?fmt(rewardR(side,avg,stop,cR1.value),2)+"R":"—";
  sumR2.textContent=cR2.value&&avg?fmt(rewardR(side,avg,stop,cR2.value),2)+"R":"—";
  sumR3.textContent=cR3.value&&avg?fmt(rewardR(side,avg,stop,cR3.value),2)+"R":"—";
  setQuality(totalRisk,maxRisk,totalCapital,maxCapital,totalShares);
}
function setQuality(risk,maxRisk,capital,maxCapital,shares){
  qualityBox.className="quality";
  if(!shares){qualityBox.textContent="Calidad: —";return;}
  const riskPct=maxRisk?risk/maxRisk:0, capPct=maxCapital?capital/maxCapital:0;
  if(riskPct<=1 && capPct<=1){qualityBox.textContent="Calidad: Excelente · riesgo y capital dentro del plan";qualityBox.classList.add("good");}
  else if(riskPct<=1.1 && capPct<=1.1){qualityBox.textContent="Calidad: Correcta · revisar pequeños excesos";qualityBox.classList.add("warn");}
  else{qualityBox.textContent="Calidad: Revisar · riesgo o capital excedido";qualityBox.classList.add("bad");}
}
function calcRTargetsFn(){
  const side=cSide.value, entry=n(cEntry.value), stop=n(cStop.value);
  if(!entry||!stop){alert("Introduce entrada y stop.");return;}
  cR1.value=money(targetByR(side,entry,stop,1));
  cR2.value=money(targetByR(side,entry,stop,2));
  cR3.value=money(targetByR(side,entry,stop,3));
  recalcConstruction();
}
function optimizeEntriesFn(){
  const side=cSide.value, entry=n(cEntry.value), stop=n(cStop.value);
  if(!entry||!stop){alert("Introduce entrada y stop.");return;}
  const r=riskPerShare(entry,stop);
  if(side==="long"){
    e1Price.value=money(entry);
    e2Price.value=money(entry-r*0.33);
    e3Price.value=money(entry-r*0.66);
  }else{
    e1Price.value=money(entry);
    e2Price.value=money(entry+r*0.33);
    e3Price.value=money(entry+r*0.66);
  }
  recalcConstruction();
}
function resetPercentsFn(){e1Pct.value=40;e2Pct.value=35;e3Pct.value=25;recalcConstruction();}
function constructionPlan(){
  recalcConstruction();
  return {
    ticker:cTicker.value.trim().toUpperCase(),side:cSide.value,entry:cEntry.value,stop:cStop.value,
    maxCapital:cMaxCapital.value,maxRisk:cMaxRisk.value,r1:cR1.value,r2:cR2.value,r3:cR3.value,
    entries:[
      {price:e1Price.value,pct:e1Pct.value,risk:e1Risk.value,shares:e1Shares.value,capital:e1Capital.value},
      {price:e2Price.value,pct:e2Pct.value,risk:e2Risk.value,shares:e2Shares.value,capital:e2Capital.value},
      {price:e3Price.value,pct:e3Pct.value,risk:e3Risk.value,shares:e3Shares.value,capital:e3Capital.value}
    ],
    totals:{shares:sumShares.textContent,capital:sumCapital.textContent,risk:sumRisk.textContent,avgPrice:sumAvgPrice.textContent}
  };
}
function freezePlanFn(){
  const plan=constructionPlan();
  if(!plan.ticker){alert("Añade ticker.");return;}
  const db=loadDB(); db.frozenPlans.push({id:uid(plan.ticker),date:new Date().toLocaleString(),plan}); saveDB(db);
  frozenInfo.textContent="Plan congelado: "+plan.ticker+" · "+new Date().toLocaleString();
}
function saveFromConstructionFn(){
  const plan=constructionPlan();
  if(!plan.ticker){alert("Añade ticker.");return;}
  const trade={
    id:uid(plan.ticker),date:new Date().toLocaleString(),ticker:plan.ticker,side:plan.side,
    entry:plan.entry,stop:plan.stop,target1:plan.r1,target2:plan.r2,target3:plan.r3,
    shares:plan.totals.shares,capital:plan.totals.capital,risk:plan.totals.risk,avgPrice:plan.totals.avgPrice,
    status:"Abierta",exit:"",resultR:"",execError:"",notes:"",construction:plan
  };
  const trades=getTrades(); trades.push(trade); setTrades(trades); alert("Operación abierta guardada."); showPanel("journal");
}