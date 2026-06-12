function renderStats(){
  const trades=getTrades(),closed=trades.filter(t=>t.status==="Cerrada"&&t.resultR!==""&&!isNaN(parseFloat(t.resultR))),open=trades.filter(t=>t.status!=="Cerrada");
  let html=`<div><span>Total</span><b>${trades.length}</b></div><div><span>Abiertas</span><b>${open.length}</b></div><div><span>Cerradas con R</span><b>${closed.length}</b></div>`;
  if(closed.length){
    const r=closed.map(t=>parseFloat(t.resultR)),wins=r.filter(x=>x>0),losses=r.filter(x=>x<0);
    const wr=wins.length/r.length*100,aw=wins.length?wins.reduce((a,b)=>a+b,0)/wins.length:0,al=losses.length?losses.reduce((a,b)=>a+b,0)/losses.length:0;
    const exp=(wins.length/r.length)*aw+(losses.length/r.length)*al,gw=wins.reduce((a,b)=>a+b,0),gl=Math.abs(losses.reduce((a,b)=>a+b,0)),pf=gl?gw/gl:999;
    const err=closed.filter(t=>t.execError==="Sí").length;
    html+=`<div><span>Win rate</span><b>${fmt(wr,1)}%</b></div><div><span>Expectativa</span><b>${fmt(exp,2)}R</b></div><div><span>Profit factor</span><b>${pf===999?"∞":fmt(pf,2)}</b></div><div><span>Errores</span><b>${err}</b></div>`;
  }
  statsBox.innerHTML=html;
}