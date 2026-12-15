function doGet(){return HtmlService.createHtmlOutput(betaStartupHtml_(APP_HTML_)).setTitle('Spartaan V0.14.1 Opleidingsbèta').addMetaTag('viewport','width=device-width, initial-scale=1');}

function betaStartupHtml_(html) {
  const diagnostic = `<script>
(function(){
  function report(message){
    var statusNode=document.getElementById('syncStatus');
    var main=document.getElementById('main');
    var text='Opstartfout ('+(window.__spartaanStage||'scripts laden')+'): '+String(message);
    if(statusNode)statusNode.textContent=text;
    if(main&&!main.firstElementChild){var p=document.createElement('p');p.style.cssText='padding:16px;white-space:pre-wrap;overflow-wrap:anywhere';p.textContent=text;main.appendChild(p);}
  }
  window.__spartaanStage='scripts laden';
  window.addEventListener('error',function(e){if(!window.__spartaanBooted)report(e.message||'JavaScript kon niet worden uitgevoerd');});
  window.addEventListener('unhandledrejection',function(e){if(!window.__spartaanBooted)report(e.reason&&e.reason.message||String(e.reason));});
  setTimeout(function(){var s=document.getElementById('syncStatus');if(!window.__spartaanBooted&&s&&s.textContent==='Verbinding maken…')report('JavaScript-initialisatie niet voltooid.');},12000);
})();
</script>`;
  const scripts=[];
  html=html.replace(/<script>([\s\S]*?)<\/script>/g,function(_,code){scripts.push(code);return '';});
  if(scripts.length!==3)throw Error('Onverwacht aantal app-scripts: '+scripts.length);
  const rename=code=>code.replace(/\bfunction history\(/g,'function historyPage(').replace(/\bHistorie:history\b/g,'Historie:historyPage').replace(/\bstatus(?=\s*[=(])/g,'setSyncStatus').replace(/\boldStatus=status\b/g,'oldStatus=setSyncStatus');
  const combined=scripts.map((code,i)=>'window.__spartaanStage='+JSON.stringify(['weergave-module','opleidingsmodule','app-initialisatie'][i])+';\n'+rename(code)).join('\n;\n');
  const booted=combined.replace(/render\(\);setSyncStatus\(loaded\?/, "render();window.__spartaanBooted=true;setSyncStatus(loaded?");
  if(booted===combined)throw Error('Opstartmarkering niet gevonden');
  return html.replace(/V0\.14 Live Opleiding BÈTA/g,'V0.14.1 Live Opleiding BÈTA').replace('</body>',diagnostic+'<script>\n'+booted+'\n</script></body>');
}

function testBetaConnection(){const d=getBetaData();console.log(JSON.stringify({status:'OK',agendaItems:d.planning.events.length,oefeningen:d.planning.exercises.length,leerdoelen:d.education.goals.length,vrijgegeven:d.education.concepts.length}));}