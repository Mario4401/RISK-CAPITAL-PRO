function renderJournal(){
  const t=getTrades();
  if(!t.length){journalTable.innerHTML="<p class='small'>No hay operaciones guardadas.</p>";return;}
  journalTable.innerHTML=`<table><thead><tr><th>Fecha</th><th>Ticker</th><th>Estado</th><th>Entrada</th><th>Stop</th><th>Salida</th><th>R</th><th>Acción</th></tr></thead><tbody>${t.map(x=>`<tr>
<td>${x.date}</td><td>${x.ticker}<br><span class="small">${x.side}</span></td><td><span class="${x.status==="Cerrada"?"closed":"open"}">${x.status}</span></td>
<td>${x.entry}</td><td>${x.stop}</td><td>${x.exit||"—"}</td><td>${x.resultR||"—"}</td>
<td><div class="actions"><button class="secondary" onclick="editTrade('${x.id}')">Editar</button><button class="danger" onclick="deleteTrade('${x.id}')">X</button></div></td>
</tr>`).join("")}</tbody></table>`;
}
function editTrade(id){
  const t=getTrades().find(x=>x.id===id); if(!t)return;
  editBox.classList.remove("hidden"); editTitle.textContent="Editar "+t.ticker; editId.value=t.id;
  editStatus.value=t.status; editExit.value=t.exit||""; editResultR.value=t.resultR||""; editExecError.value=t.execError||"No"; editNotes.value=t.notes||"";
  editRInfo.textContent="R automático al introducir precio de salida."; window.scrollTo({top:0,behavior:"smooth"});
}
function updateEditR(){
  const t=getTrades().find(x=>x.id===editId.value); if(!t)return;
  const r=calcR(t.side,t.entry,t.stop,editExit.value);
  if(r!==""){editResultR.value=fmt(r,2);editRInfo.textContent="R automático: "+fmt(r,2)+"R";}
}
function saveEditFn(){
  const trades=getTrades(),i=trades.findIndex(x=>x.id===editId.value); if(i<0)return;
  const r=calcR(trades[i].side,trades[i].entry,trades[i].stop,editExit.value);
  trades[i].status=editStatus.value; trades[i].exit=editExit.value; trades[i].resultR=r!==""?fmt(r,2):editResultR.value;
  trades[i].execError=editExecError.value; trades[i].notes=editNotes.value.replaceAll("\n"," "); trades[i].updated=new Date().toLocaleString();
  if(trades[i].exit!==""||trades[i].resultR!=="") trades[i].status="Cerrada";
  setTrades(trades); editBox.classList.add("hidden"); renderJournal(); renderStats();
}
function deleteTrade(id){if(!confirm("¿Borrar esta operación?"))return;setTrades(getTrades().filter(x=>x.id!==id));renderJournal();renderStats();}
function exportCSV(mode){
  const trades=mode==="closed"?getTrades().filter(x=>x.status==="Cerrada"):getTrades();
  if(!trades.length){alert("No hay datos.");return;}
  const headers=Object.keys(trades[0]).filter(h=>h!=="construction");
  const rows=trades.map(t=>headers.map(h=>`"${String(t[h]??"").replaceAll('"','""')}"`).join(","));
  const blob=new Blob([[headers.join(","),...rows].join("\n")],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=mode==="closed"?"operaciones_cerradas.csv":"operaciones_todas.csv"; a.click(); URL.revokeObjectURL(url);
}
function clearAllFn(){if(confirm("¿Borrar TODO?")){setTrades([]);renderJournal();renderStats();}}
function clearClosedFn(){if(confirm("¿Borrar solo cerradas?")){setTrades(getTrades().filter(x=>x.status!=="Cerrada"));renderJournal();renderStats();}}