/**
 * Spartaan Training Coach V0.17.0 - afzonderlijke opleidingsbeta.
 * Backend: alleen-lezen Google Sheets.
 * Frontend: Index.html.
 * Scriptproperty: BETA_SHEET_ID.
 * Implementatie: uitvoeren als eigenaar; toegang Alleen ikzelf.
 */

const BETA_COLUMNS_ = {
  "OPL_Domeinen": 3,
  "OPL_Groepen": 4,
  "OPL_Leerdoelen": 8,
  "OPL_Contexten": 4,
  "OPL_Leerdoel_Context": 2,
  "OPL_Leerlijnen": 4,
  "OPL_Oefening_Leerdoel": 4,
  "OPL_Training_Leerdoel": 6,
  "OPL_Oefenconcepten": 20,
  "OPL_Kenniskaarten": 13,
  "OPL_Bronnen": 9,
  "OPL_Bronkoppelingen": 5,
  "OPL_Reglementen": 11,
  "OPL_Onderzoekshiaten": 6,
  "OPL_Didactiek": 5,
  "RD_Competenties": 29,
  "RD_Oefeningen": 22,
  "RD_Bronnen": 14,
  "RD_Visuals": 13,
  "RD_Hiaten": 8,
  "Oefeningenbibliotheek": 29,
  "Kalender": 19,
  "Trainingsopbouw": 27,
  "Profielen": 11,
  "Weekplanning": 12
};

/**
 * Web-app: levert het afzonderlijke HTML-bestand aan de browser.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Spartaan V0.17.0 Opleidingsbeta')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Leest actuele brondata. Geen schrijfacties.
 * Niet-vrijgegeven oefenvormen worden op de server uitgesloten.
 */
function getBetaData() {
  const id = PropertiesService.getScriptProperties()
    .getProperty('BETA_SHEET_ID');

  if (!id) {
    throw Error('Stel eerst de scriptproperty BETA_SHEET_ID in.');
  }

  const ss = SpreadsheetApp.openById(id);
  const tables = {};

  for (const name of Object.keys(BETA_COLUMNS_)) {
    const sheet = ss.getSheetByName(name);
    if (!sheet) {
      throw Error('Tabblad ontbreekt: ' + name);
    }

    const last = sheet.getLastRow();
    if (last < 1 || last > 20000) {
      throw Error('Onverwachte tabelomvang: ' + name);
    }

    tables[name] = sheet
      .getRange(1, 1, last, BETA_COLUMNS_[name])
      .getDisplayValues();
  }

  return buildBetaData_(tables, new Date().toISOString());
}

/**
 * Controleer zelfstandig de spreadsheetverbinding in de editor.
 */
function testBetaConnection() {
  const data = getBetaData();
  console.log(JSON.stringify({
    status: 'OK',
    agendaItems: data.planning.events.length,
    oefeningen: data.planning.exercises.length,
    leerdoelen: data.education.goals.length,
    vrijgegeven: data.education.concepts.length,
    kenniskaarten: data.education.cards.length,
    reviewkaarten: data.education.reviewCards.length,
    bronnen: data.education.research.sources.length,
    bronkoppelingen: data.education.research.links.length,
    regelrecords: data.education.research.rules.length,
    onderzoekshiaten: data.education.research.gaps.length,
    didactischePrincipes: data.education.research.didactics.length,
    onderzoeksCompetenties: data.education.bundle.competencies.length,
    onderzoeksOefeningen: data.education.bundle.exercises.length,
    onderzoeksBronnen: data.education.bundle.sources.length,
    onderzoeksVisuals: data.education.bundle.visuals.length,
    onderzoeksHiaten: data.education.bundle.gaps.length
  }, null, 2));
}

/**
 * Controleer of het HTML-bestand aanwezig is en bij de backend hoort.
 */
function testBetaHtml() {
  const html = HtmlService.createHtmlOutputFromFile('Index').getContent();
  if (!html.includes('V0.17.0 Live Opleiding')) {
    throw Error('Index.html bevat niet de verwachte versie V0.17.0.');
  }
  console.log('Index.html OK; ' + html.length + ' tekens.');
}

/**
 * Mapping van de bestaande tabbladen naar het app-datamodel.
 */
function buildBetaData_(tables,stamp){
 const rows=(k)=>{const a=tables[k];if(!Array.isArray(a)||!a.length)throw Error('Tabblad ontbreekt: '+k);return a.slice(1).filter(r=>r[0])};
 const iso=s=>/^\d\d-\d\d-\d{4}$/.test(s)?s.slice(6)+"-"+s.slice(3,5)+"-"+s.slice(0,2):s;
 const intensity=(x,i)=>({workRpe:x[i]||"",recoveryRpe:x[i+1]||"",ftpPercent:x[i+2]||"",workSeconds:x[i+3]||"",recoverySeconds:x[i+4]||"",repetitions:x[i+5]||"",series:x[i+6]||"",seriesRecoverySeconds:x[i+7]||"",seriesRecoveryRpe:x[i+8]||"",betweenRepetitions:x[i+9]||""});
 const goalRows=rows('OPL_Leerdoelen');
 const goalIds=new Set(goalRows.map(r=>r[0]));
 const relations=rows('OPL_Oefening_Leerdoel');
 // A release requires a complete explicit classification, never implicit primary goals.
 const concepts=rows('OPL_Oefenconcepten').filter(r=>
   r[14]==='Vrijgegeven' && Number.isInteger(Number(r[15])) && Number(r[15])>0 &&
   String(r[15])===String(r[16]) && String(r[17]||'').trim()!=='' &&
   explicitConceptLinks_(r,relations,goalIds)
 ).map(r=>[...r.slice(0,15),r[19]||'Niet getest']);
 // Private owner-only beta. Review cards are not approved learning materials.
 const cardRows=rows('OPL_Kenniskaarten').filter(r=>goalIds.has(r[0])&&String(r[2]||'').trim()!=='');
 const cardIds=new Set();
 for(const r of cardRows){
   if(cardIds.has(r[0]))throw Error('Dubbele kenniskaart: '+r[0]);
   cardIds.add(r[0]);
 }
 const cards=cardRows.filter(r=>r[9]==='Vrijgegeven');
 const reviewCards=cardRows.filter(r=>['Concept – trainerreview','Bronreview vereist'].includes(r[9]));
 // Research registers are editorial records, never automatic prescriptions.
 const research={
   sources:rows('OPL_Bronnen'),
   links:rows('OPL_Bronkoppelingen'),
   rules:rows('OPL_Reglementen'),
   gaps:rows('OPL_Onderzoekshiaten'),
   didactics:rows('OPL_Didactiek')
 };
 const sourceIds=new Set(research.sources.map(r=>r[0]));
 if(sourceIds.size!==research.sources.length)throw Error('Dubbel bron-ID');
 if(research.links.some(r=>!goalIds.has(r[0])||!sourceIds.has(r[1])))throw Error('Onbekende bron- of leerdoelverwijzing');
 if(research.rules.some(r=>!sourceIds.has(r[7]))||research.didactics.some(r=>!sourceIds.has(r[4]))||research.gaps.some(r=>r[3]&&!goalIds.has(r[3])))throw Error('Onbekende onderzoeksverwijzing');
 // Separate research review register. No promotion into active goals, exercises or assessments.
 const bundle={
   competencies:rows('RD_Competenties'),
   exercises:rows('RD_Oefeningen'),
   sources:rows('RD_Bronnen'),
   visuals:rows('RD_Visuals'),
   gaps:rows('RD_Hiaten')
 };
 validateResearchBundle_(bundle,goalIds,sourceIds);
 const approved=new Set(concepts.map(r=>r[0]));
 const exercises=rows('Oefeningenbibliotheek').map(x=>({id:x[0],name:x[1],domain:x[2],goal:x[4],instructions:x[5],coaching:x[6],variants:[x[7]||"",x[8]||"",x[9]||""],safety:x[10]||"",raceWhy:x[12]||"",successCriteria:x[13]||"",intensity:intensity(x,14),workout:x[28]?{text:x[28]}:null}));
 const exMap=new Map(exercises.map(x=>[x.id,x]));
 for(const c of concepts){if(exMap.has(c[0]))throw Error('Dubbel oefening-ID: '+c[0]);const x={id:c[0],name:c[1],domain:c[3]||'Opleiding',goal:c[11],instructions:'Organisatie: '+c[8]+'\nOpdracht: '+c[9],coaching:c[10],variants:['','',''],safety:c[12],raceWhy:'',successCriteria:c[11],intensity:{},workout:null};exercises.push(x);exMap.set(x.id,x)}
 const parts=rows('Trainingsopbouw').filter(x=>x[3]&&x[5]!=='').map(x=>{if(!exMap.has(x[3]))throw Error('Trainingsonderdeel verwijst naar onbekende of niet vrijgegeven oefening: '+x[3]);return {trainingId:x[0],order:Number(x[1]),exerciseId:x[3],section:x[2],name:x[4]||exMap.get(x[3]).name,minutes:Number(String(x[5]).replace(',','.')),execution:x[6]||"",coaching:x[7]||"",goal:x[8]||"",safety:x[9]||"",variants:exMap.get(x[3]).variants,intensity:intensity(x,12),workout:x[26]?{text:x[26]}:null}});
 const events=rows('Kalender').map(x=>({id:x[0],date:iso(x[1]),start:x[3]||"",end:x[4]||"",type:x[5]||"",theme:x[6]||"",title:x[7]||"",location:x[8]||"",status:x[10]||"",technicalGoal:x[15]||"",physicalGoal:x[16]||"",successCriteria:x[17]||"",organization:x[18]||"",parts:parts.filter(p=>p.trainingId===x[0]).sort((a,b)=>a.order-b.order)}));
 const profiles=rows('Profielen').map(x=>({code:x[0],category:x[1],year:Number(x[2]),level:Number(x[3]),description:x[4]||""}));
 const weeks=rows('Weekplanning').map(x=>({number:Number(x[0]),monday:iso(x[1]),sunday:iso(x[2]),phase:x[3],tuesday:x[4],thursday:x[5],weekend:x[6],load:x[7],status:x[9]}));
 const exerciseLinks=relations.filter(r=>!String(r[0]).startsWith('CON-')||approved.has(r[0])).map(r=>approved.has(r[0])?[r[0],r[1],r[2],'Vrijgegeven']:r.slice(0,4));
 return {schemaVersion:1,kind:'spartaan-education-beta',source:'Spartaan · live Google Sheets bèta',exportedAt:stamp,publication:'approved-only',education:{domains:rows('OPL_Domeinen'),groups:rows('OPL_Groepen'),goals:rows('OPL_Leerdoelen'),contexts:rows('OPL_Contexten'),contextLinks:rows('OPL_Leerdoel_Context'),levels:rows('OPL_Leerlijnen'),exerciseLinks,trainingLinks:rows('OPL_Training_Leerdoel'),concepts,cards,reviewCards,research,bundle},planning:{events,profiles,weeks,exercises}};
}

/** Validate explicitly reviewed primary and secondary relationships. */
function explicitConceptLinks_(concept,relations,goalIds){
  const keys=String(concept[2]||'').split(';').map(k=>k.trim()).filter(Boolean);
  if(!keys.length||keys.length!==new Set(keys).size||keys.some(k=>!goalIds.has(k)))return false;
  const found=relations.filter(r=>r[0]===concept[0]);
  return found.length===keys.length&&new Set(found.map(r=>r[1])).size===keys.length&&found.every(r=>keys.includes(r[1])&&['Primair','Secundair'].includes(r[2]))&&found.some(r=>r[2]==='Primair');
}

/** Validate the separate research review records. */
function validateResearchBundle_(b,goals,existingSources){
  const ids=(rows)=>{const s=new Set(rows.map(r=>r[0]));if(s.size!==rows.length||rows.some(r=>!/^[-A-Za-z0-9_]+$/.test(r[0])))throw Error('Dubbel of ongeldig onderzoeks-ID');return s};
  const ci=ids(b.competencies),ei=ids(b.exercises),si=ids(b.sources),vi=ids(b.visuals);ids(b.gaps);
  const links=(v,s)=>String(v||'').split(';').filter(Boolean).every(k=>s.has(k));
  if(b.competencies.some(r=>!links(r[6],goals)||!links(r[18],ci)||!links(r[21],ei)||!links(r[22],si)||!links(r[25],vi)||!['Renner','Trainer'].includes(r[1])||(r[1]==='Trainer'&&r[6])))throw Error('Ongeldige competentieverwijzing');
  if(b.exercises.some(r=>!links(r[2],ci)||!links(r[3],ci)||r[20]!=='Concept'||r[21]!=='Niet getest'))throw Error('Ongeldige onderzoeks-oefening of status; vrijgave uitsluitend via OPL');
  if(b.sources.some(r=>r[13]&&!existingSources.has(r[13]))||b.visuals.some(r=>!links(r[8],ci)||!links(r[9],si)||!/^[-A-Za-z0-9+/=]+$/.test(r[12])||r[12].length>50000)||b.gaps.some(r=>!links(r[3],ci)))throw Error('Ongeldige onderzoeksbron, visual of hiaat');
}
