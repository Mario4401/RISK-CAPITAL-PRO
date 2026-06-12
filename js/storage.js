const RCP_VERSION="4.0.0";
const dbKey="riskCapitalProDB_v4";

function defaultDB(){
  return {version:RCP_VERSION,trades:[],activePlan:null,frozenPlans:[]};
}
function loadDB(){
  try{
    const raw=localStorage.getItem(dbKey);
    if(!raw) return defaultDB();
    const db=JSON.parse(raw);
    db.trades=db.trades||[];
    db.frozenPlans=db.frozenPlans||[];
    return db;
  }catch(e){return defaultDB();}
}
function saveDB(db){localStorage.setItem(dbKey,JSON.stringify(db));}
function getTrades(){return loadDB().trades;}
function setTrades(trades){const db=loadDB();db.trades=trades;saveDB(db);}
function uid(ticker="TRADE"){
  const d=new Date();
  const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");
  return `${ticker||"TRADE"}-${y}${m}${day}-${Date.now().toString().slice(-5)}`;
}
function exportDB(){
  const db=loadDB();
  const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download="risk_capital_pro_backup.json";a.click();URL.revokeObjectURL(url);
}
function importDBFile(file){
  const reader=new FileReader();
  reader.onload=()=>{try{const db=JSON.parse(reader.result);saveDB(db);alert("Base de datos importada.");location.reload();}catch(e){alert("Archivo inválido.");}};
  reader.readAsText(file);
}