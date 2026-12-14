/* Activate waiting updates at launch, not during active use. */
(function(){
 if(!('serviceWorker' in navigator)||!window.isSecureContext)return;
 const sw=navigator.serviceWorker,version='V0.12.1',key='spartaan-pwa-update';
 let startup=true,registration=null,pending=null,reloading=false,requested=false,hadController=!!sw.controller;
 const refresh=()=>document.getElementById('refresh');
 function show(text){const el=document.getElementById('appUpdateStatus');if(el){el.textContent=text;el.hidden=!text}}
 function endStartup(){startup=false}
 for(const name of ['pointerdown','keydown','touchstart','input'])document.addEventListener(name,endStartup,{capture:true,once:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)endStartup()});
 function activate(){
  const worker=registration?.waiting||pending;
  if(!worker||requested||worker.state==='redundant')return;
  requested=true;show('App wordt bijgewerkt…');
  const b=refresh();if(b){b.textContent='Bijwerken…';b.disabled=true}
  try{worker.postMessage('SKIP_WAITING')}catch{requested=false;offer(worker,false);return}
  window.setTimeout(()=>{if(!reloading){requested=false;pending=registration?.waiting||null;if(pending)offer(pending,false);else{const b=refresh();if(b){b.textContent='↻ Vernieuwen';b.disabled=false}show('Bijwerken niet bevestigd. Open de app opnieuw.')}}},12000);
 }
 function offer(worker,automatic=true){
  if(!worker||worker.state==='redundant'||!sw.controller)return;
  pending=worker;if(requested)return;
  if(automatic&&startup&&!document.hidden){activate();return}
  const b=refresh();if(b){b.textContent='App bijwerken';b.disabled=false}
  show('Nieuwe appversie beschikbaar. Werk bij wanneer het uitkomt.');
 }
 sw.addEventListener('controllerchange',()=>{
  if(!hadController){hadController=true;return}
  if(reloading)return;
  reloading=true;try{sessionStorage.setItem(key,'1')}catch{};location.reload();
 });
 window.addEventListener('load',async()=>{
  try{if(sessionStorage.getItem(key)==='1'){sessionStorage.removeItem(key);show('App bijgewerkt naar '+version);window.setTimeout(()=>{if(!pending)show('')},6000)}}catch{}
  const b=refresh();
  if(b)b.addEventListener('click',e=>{if(pending){e.preventDefault();e.stopImmediatePropagation();activate()}},true);
  try{
   registration=await sw.register('./sw.js',{updateViaCache:'none'});
   const watch=worker=>{if(!worker)return;const ready=()=>{if(worker.state==='installed')offer(registration.waiting||worker)};worker.addEventListener('statechange',ready);ready()};
   registration.addEventListener('updatefound',()=>watch(registration.installing));
   watch(registration.installing);
   if(registration.waiting)offer(registration.waiting);
   await registration.update().catch(()=>{});
   if(registration.waiting&&!requested)offer(registration.waiting);
  }catch(e){console.warn('PWA registratie:',e.message)}
 });
 window.setTimeout(endStartup,15000);
})();
