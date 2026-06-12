const active={
  ticker:"",side:"long",entry:"",stop:"",target1:"",target2:"",target3:"",risk:"75",capital:"2500"
};
function syncFromConstruction(){
  active.ticker=cTicker.value.trim().toUpperCase();
  active.side=cSide.value;
  active.entry=cEntry.value;
  active.stop=cStop.value;
  active.target1=cR1.value;
  active.target2=cR2.value;
  active.target3=cR3.value;
  active.risk=cMaxRisk.value;
  active.capital=cMaxCapital.value;
  qTicker.value=active.ticker;
  qSide.value=active.side;
  qEntry.value=active.entry;
  qStop.value=active.stop;
  qTarget.value=active.target1;
  qRisk.value=active.risk;
  qCapital.value=active.capital;
}
function syncToConstructionFromQuick(){
  cTicker.value=qTicker.value.trim().toUpperCase();
  cSide.value=qSide.value;
  cEntry.value=qEntry.value;
  cStop.value=qStop.value;
  cR1.value=qTarget.value;
  cMaxRisk.value=qRisk.value;
  cMaxCapital.value=qCapital.value;
  if(!e1Price.value) e1Price.value=qEntry.value;
  recalcConstruction();
}