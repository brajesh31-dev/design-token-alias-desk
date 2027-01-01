import {test} from "node:test";
import assert from "node:assert/strict";
import {tokens,palette,options,resolve,edit,presets,declaration} from "../site/model.mjs";
const literals={"literal:navy":"#21344c","literal:gold":"#f5d88a","literal:coral":"#bd5f4c"};
// Independent synchronous propagation: resolve literals, then five dependency rounds.
function oracle(graph){
  let values=Object.fromEntries(tokens.map(k=>[k,literals[graph[k]]??null]));
  for(let i=0;i<tokens.length;i++){
    const old=values;values={...old};
    for(const k of tokens)if(!old[k]&&graph[k].startsWith("alias:"))
      values[k]=old[graph[k].slice(6)];
  }
  return values;
}
test("all 32768 finite graph assignments",()=>{
  let cases=0,resolutions=0;
  function walk(i,graph){
    if(i<tokens.length){for(const spec of options)walk(i+1,{...graph,[tokens[i]]:spec});return}
    const expected=oracle(graph);cases++;
    for(const key of tokens){
      const r=resolve(graph,key);
      assert.equal(r.value,expected[key]);assert.equal(r.chain[0],key);
      assert.ok(r.chain.length<=6);
      for(let j=1;j<r.chain.length;j++)assert.equal(graph[r.chain[j-1]],"alias:"+r.chain[j]);
      if(r.value){assert.equal(literals[graph[r.chain.at(-1)]],r.value);assert.equal(r.reason,"Resolved")}
      else {assert.equal(r.reason,"Cycle");assert.ok(r.chain.slice(0,-1).includes(r.chain.at(-1)))}
      resolutions++;
    }
  }
  walk(0,{});assert.equal(cases,32768);assert.equal(resolutions,163840);
});
test("presets, safe declaration grammar and invalid edit",()=>{
  assert.equal(resolve(presets.editorial,"title").value,palette.navy);
  assert.deepEqual(resolve(presets.chain,"panel").chain,["panel","title","accent","paper"]);
  assert.deepEqual(resolve(presets.cycle,"panel").chain,["panel","title","accent","title"]);
  assert.equal(resolve(presets.self,"accent").reason,"Cycle");
  assert.equal(declaration("alias:paper"),"var(--specimen-paper)");
  assert.equal(declaration("literal:gold"),palette.gold);
  assert.equal(declaration("unknown"),"");
  assert.equal(edit(presets.editorial,"unknown","literal:gold"),null);
  assert.equal(edit(presets.editorial,"ink","literal:unknown"),null);
});
