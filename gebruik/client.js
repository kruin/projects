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
