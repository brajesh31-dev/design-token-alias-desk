export const tokens=["ink","paper","accent","title","panel"];
export const palette={navy:"#21344c",gold:"#f5d88a",coral:"#bd5f4c"};
export const fallback="#d4d5cd";
export const options=[...Object.keys(palette).map(k=>"literal:"+k),...tokens.map(k=>"alias:"+k)];
export const presets={
  editorial:{ink:"literal:navy",paper:"literal:gold",accent:"literal:coral",title:"alias:ink",panel:"alias:paper"},
  chain:{ink:"literal:navy",paper:"literal:gold",accent:"alias:paper",title:"alias:accent",panel:"alias:title"},
  cycle:{ink:"literal:navy",paper:"literal:gold",accent:"alias:title",title:"alias:accent",panel:"alias:title"},
  self:{ink:"literal:navy",paper:"literal:gold",accent:"alias:accent",title:"alias:ink",panel:"alias:accent"}
};
export function resolve(graph,key){
  const chain=[];
  while(tokens.includes(key)){
    chain.push(key);
    if(chain.indexOf(key)!==chain.length-1)return {chain,value:null,reason:"Cycle"};
    const spec=graph[key];
    if(!options.includes(spec))return {chain,value:null,reason:"Invalid token"};
    const [kind,target]=spec.split(":");
    if(kind==="literal")return {chain,value:palette[target],reason:"Resolved"};
    key=target;
  }
  return {chain,value:null,reason:"Unknown token"};
}
export function edit(graph,key,spec){
  if(!tokens.includes(key)||!options.includes(spec))return null;
  return {...graph,[key]:spec};
}
export function declaration(spec){
  if(!options.includes(spec))return "";
  const [kind,key]=spec.split(":");
  return kind==="literal"?palette[key]:"var(--specimen-"+key+")";
}
