import {tokens,fallback,options,presets,resolve,edit,declaration} from "./model.mjs";
const $=id=>document.getElementById(id);
let graph=presets.editorial,history=[];
for(const spec of options){
  const o=document.createElement("option");o.value=spec;
  o.textContent=spec.replace(":"," / ");$("spec").append(o);
}
function render(){
  const root=$("preview");
  for(const key of tokens)root.style.setProperty("--specimen-"+key,declaration(graph[key]));
  $("rows").replaceChildren();
  for(const key of tokens){
    const r=resolve(graph,key),tr=document.createElement("tr");
    const th=document.createElement("th");th.scope="row";th.textContent=key;tr.append(th);
    for(const val of [graph[key],r.chain.join(" → "),r.reason,r.value??fallback]){
      const td=document.createElement("td");td.textContent=val;tr.append(td);
    }
    tr.dataset.token=key;tr.dataset.reason=r.reason;
    $("rows").append(tr);
  }
  const unresolved=tokens.filter(k=>!resolve(graph,k).value).length;
  $("receipt").textContent=unresolved+" unresolved / "+tokens.length+" total";
  $("undo").disabled=!history.length;
}
function sync(){$("spec").value=graph[$("token").value];$("status").textContent="Applied graph";render()}
$("token").addEventListener("change",sync);
$("spec").addEventListener("input",()=>$("status").textContent="Draft not applied");
$("apply").addEventListener("click",()=>{
  const next=edit(graph,$("token").value,$("spec").value);if(!next)return;
  if(JSON.stringify(next)!==JSON.stringify(graph)){history.push(graph);
    if(history.length>20)history.shift();graph=next}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){graph=history.pop();sync()}});
$("reset").addEventListener("click",()=>{graph=presets.editorial;history=[];$("token").value="ink";sync()});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))graph=presets[study];
sync();
