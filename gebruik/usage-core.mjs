// Shared aggregate definitions, v1. No identifiers or raw URLs in event payloads.
export const projects=Object.freeze({projects:"Projectportaal","3b":"Drieband",drievoet:"Drievoet",graphlite:"GraphLite",opengraph:"OpenGraph"});
export const audiences=Object.freeze(["public","self","admin","test","automatic"]);
export const sources=Object.freeze(["linkedin","reddit","google","direct","other"]);
export const projectActions=Object.freeze({
 projects:["visit","open_project"],"3b":["visit","open_pattern","open_track","open_example"],
 drievoet:["visit","open_pair","open_source","open_ark"],graphlite:["visit","select_sentence","switch_projection","play_animation"],opengraph:["visit","switch_projection","open_example"]
});
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export function classify({automation=false,test=false,verifiedRole=null,ownBrowser=false}={}){
 if(automation)return "automatic";
 if(test)return "test";
 if(verifiedRole==="kruin"||ownBrowser)return "self";
 if(verifiedRole==="admin")return "admin";
 return "public";
}
export function sourceOf(referrer="",campaign=""){
 const s=String(campaign).trim().toLowerCase();
 if(["linkedin","reddit","google"].includes(s))return s;
 if(!referrer)return "direct";
 try{
  const u=new URL(referrer);
  if(!["https:","http:"].includes(u.protocol))return "other";
  const host=u.hostname.toLowerCase();
  const domain=d=>host===d||host.endsWith("."+d);
  if(domain("linkedin.com")||domain("lnkd.in"))return "linkedin";
  if(domain("reddit.com")||domain("redd.it"))return "reddit";
  if(["google.com","google.nl","google.be","google.co.uk","google.de"].some(domain))return "google";
 }catch{}
 return "other";
}
export function eventFor({project,action="visit",context={},referrer="",campaign="",privacy=false,enabled=false}={}){
 if(!enabled||privacy)return null;
 if(!has(projects,project)||!projectActions[project].includes(action))throw Error("Onbekend project of handeling");
 return {project,action,audience:classify(context),source:sourceOf(referrer,campaign)};
}
export function aggregate(rows,{from="",to="",project="all"}={}){
 if(!Array.isArray(rows))throw Error("Verwacht een lijst met dagtotalen");
 const validDay=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 if((from&&!validDay(from))||(to&&!validDay(to))||(from&&to&&from>to)||(project!=="all"&&!has(projects,project)))throw Error("Ongeldig filter");
 const totals={gross:0,net:0,self:0,admin:0,test:0,automatic:0,publicActions:0};
 const byProject=Object.fromEntries(Object.keys(projects).map(p=>[p,{gross:0,net:0,actions:0}]));
 const bySource=Object.fromEntries(sources.map(s=>[s,0]));
 for(const r of rows){
  if(!r||typeof r!=="object"||!validDay(r.day)||!has(projects,r.project)||!projectActions[r.project].includes(r.action)||!audiences.includes(r.audience)||!sources.includes(r.source)||!Number.isSafeInteger(r.count)||r.count<0)throw Error("Ongeldige dagregel");
  if((from&&r.day<from)||(to&&r.day>to)||(project!=="all"&&r.project!==project))continue;
  const p=byProject[r.project],n=r.count;
  if(r.action==="visit"){
   totals.gross+=n;p.gross+=n;
   if(r.audience==="public"){totals.net+=n;p.net+=n;bySource[r.source]+=n;}
   else totals[r.audience]+=n;
  }else if(r.audience==="public"){totals.publicActions+=n;p.actions+=n;}
 }
 if(!Object.values(totals).every(Number.isSafeInteger))throw Error("Totaal te groot");
 return {totals,byProject,bySource};
}
