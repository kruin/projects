/* gebruik-20261213.1 */
(()=>{
'use strict';
if(window.__kruinUsageLoaded)return;window.__kruinUsageLoaded=true;
// Shared aggregate definitions, v1. No identifiers or raw URLs in event payloads.
const projects=Object.freeze({projects:"Projectportaal","3b":"Drieband",drievoet:"Drievoet",graphlite:"GraphLite",opengraph:"OpenGraph"});
const audiences=Object.freeze(["public","self","admin","test","automatic"]);
const sources=Object.freeze(["linkedin","reddit","google","direct","other"]);
const projectActions=Object.freeze({
 projects:["visit","open_project"],"3b":["visit","open_pattern","open_track","open_example"],
 drievoet:["visit","open_pair","open_source","open_ark"],graphlite:["visit","select_sentence","switch_projection","play_animation"],opengraph:["visit","switch_projection","open_example"]
});
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function classify({automation=false,test=false,verifiedRole=null,ownBrowser=false}={}){
 if(automation)return "automatic";
 if(test)return "test";
 if(verifiedRole==="kruin"||ownBrowser)return "self";
 if(verifiedRole==="admin")return "admin";
 return "public";
}
function sourceOf(referrer="",campaign=""){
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
function eventFor({project,action="visit",context={},referrer="",campaign="",privacy=false,enabled=false}={}){
 if(!enabled||privacy)return null;
 if(!has(projects,project)||!projectActions[project].includes(action))throw Error("Onbekend project of handeling");
 return {project,action,audience:classify(context),source:sourceOf(referrer,campaign)};
}
function aggregate(rows,{from="",to="",project="all"}={}){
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

const config={"version":"gebruik-20261213.1","endpoint":"https://kxeifjlsvzhseddfhucd.supabase.co/functions/v1/kruin-gebruik","key":"sb_publishable_tqxSazfzaxalqhDns7RN_Q_fC8CkgTo","origin":"https://kruin.github.io","privacy":"https://kruin.github.io/projects/gebruik/privacy.html","paths":{"projects":"/projects/","3b":"/3b/","drievoet":"/drievoet/","graphlite":"/graphlite/","opengraph":"/Graph-OpenGraph/"}};
const boot=window.__KruinUsageBoot;
if(!boot||location.origin!==config.origin||!config.paths[boot.project]||!location.pathname.startsWith(config.paths[boot.project])||window.top!==window)return;
let sent=false;
const flags=()=>{try{return boot.preferences();}catch{return {disabled:false,own:false};}};
const owner=new URLSearchParams(location.hash.slice(1)).get('owner');
if(owner==='kruin')boot.markOwn();
function installLink(){
 if(document.getElementById('kruinUsageLink'))return true;
 const hasApp=boot.project==='3b'&&document.getElementById('bandMenu');
 let target=hasApp?document.getElementById('cleanConfigDialog'):
 boot.project==='graphlite'&&document.getElementById('mainExtraMenu')||document.querySelector('footer,.app-header,header,main');
 if(!target&&!hasApp){target=document.createElement('footer');document.body.append(target);}
 if(!target)return false;
 const link=document.createElement('a');link.id='kruinUsageLink';link.href=config.privacy;link.target='_blank';link.rel='noopener';
 link.textContent='Bezoekmeting';link.title='Dagtotalen zonder bezoekersprofielen · instellingen';
 link.style.cssText='display:inline-flex;align-items:center;min-height:32px;padding:4px 8px;font:13px system-ui;color:inherit;text-decoration:underline';
 target.append(link);return true;
}
function start(){
 if(!installLink()){
  const observer=new MutationObserver(()=>{if(installLink())observer.disconnect();});
  observer.observe(document.body,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),15000);
 }
 function measure(){
  if(sent||document.visibilityState==='hidden')return;
  sent=true;
  const preference=flags();
  if(preference.disabled||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  const event=eventFor({project:boot.project,enabled:true,
   context:{ownBrowser:preference.own,automation:!!navigator.webdriver||/bot|spider|crawler|headless/i.test(navigator.userAgent),test:/\/(?:test3b|test3b-kruin-beheer|tests|testark|research|debug\.html)(?:\/|$)/i.test(location.pathname)},
   referrer:document.referrer,campaign:new URLSearchParams(location.search).get('utm_source')||''});
  if(!event)return;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500);
  fetch(config.endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,signal:controller.signal,
   headers:{apikey:config.key,'Content-Type':'application/json'},
   body:JSON.stringify({project:event.project,audience:event.audience,source:event.source})
  }).catch(()=>{}).finally(()=>clearTimeout(timer));
 }
 setTimeout(measure,500);
 document.addEventListener('visibilitychange',measure,{once:false});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();

})();
