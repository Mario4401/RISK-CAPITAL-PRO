const checkTexts=["Mercado acompaña","Sector acompaña","Fortaleza relativa","Zona clara","Trigger real, no anticipación","Stop técnico definido","R/R mínimo ≥ 2","Tamaño calculado por riesgo","No estoy entrando por FOMO","Puedo explicar el trade en 3 líneas"];
function renderChecklist(){
  checkItems.innerHTML=checkTexts.map((x,i)=>`<label class="check"><input type="checkbox" id="chk${i}"> ${x}</label>`).join("");
}
function evalChecklistFn(){
  let c=0;checkTexts.forEach((_,i)=>{if(document.getElementById("chk"+i).checked)c++});
  checkResult.textContent=c===checkTexts.length?"OK: operación permitida si el cálculo también cumple.":"NO OPERAR: faltan "+(checkTexts.length-c)+" puntos.";
}