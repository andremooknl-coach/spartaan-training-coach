/* Intervals.icu compatible timed subset; RPE is an instruction cue, not a power target. */
function parseWorkoutText(text, maxSeconds) {
  const src=String(text||'').trim();
  if(!src)return {status:'empty',steps:[],totalSeconds:0};
  const invalid=()=>({status:'invalid',steps:[],totalSeconds:0});
  if(src.length>16000)return invalid();
  let steps=[],group=[],repeat=0,groupLabel='',groupNo=0;
  function flush(){
    if(!repeat)return true;
    if(!group.length||steps.length+group.length*repeat>400)return false;
    for(let i=0;i<repeat;i++)for(const p of group)steps.push({...p,group:groupLabel,groupId:groupNo,rep:i+1,reps:repeat});
    repeat=0;group=[];groupLabel='';return true;
  }
  for(const raw of src.split(/\r?\n/)){
    const line=raw.trim();
    if(!line){if(!flush())return invalid();continue}
    const loop=line.match(/^(?:(.*?)\s+)?([1-9]\d?)x$/i);
    if(loop){if(repeat)return invalid();repeat=Number(loop[2]);groupLabel=(loop[1]||'Herhalingen').trim();groupNo++;continue}
    const m=line.match(/^-\s+(?:(.*?)\s+)?((?:\d+h)?(?:\d+m)?(?:\d+s)?)\s+(freeride|\d{1,3}(?:[-–]\d{1,3})?%)(?:\s+(\d{1,3}(?:[-–]\d{1,3})?)rpm)?$/i);
    if(!m||!m[2])return invalid();
    const dur=m[2].match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i),sec=3600*Number(dur[1]||0)+60*Number(dur[2]||0)+Number(dur[3]||0);
    if(!Number.isInteger(sec)||sec<1||sec>7200)return invalid();
    const cue=(m[1]||'Inspanning').trim();
    const r=cue.match(/\bRPE\s*(10|[1-9])(?:[-–](10|[1-9]))?\b/i);
    if(/\bRPE\b/i.test(cue)&&!r)return invalid();
    let rpe=r?{lo:Number(r[1]),hi:Number(r[2]||r[1])}:null;
    if(rpe&&rpe.hi<rpe.lo)return invalid();
    let ftp=null;if(m[3].toLowerCase()!=='freeride'){const t=m[3].slice(0,-1).split(/[-–]/).map(Number);ftp={lo:t[0],hi:t[1]??t[0]};if(ftp.lo<1||ftp.hi>300||ftp.hi<ftp.lo)return invalid()}
    let cadence=null;if(m[4]){const t=m[4].split(/[-–]/).map(Number);cadence={lo:t[0],hi:t[1]??t[0]};if(cadence.lo<1||cadence.hi>250||cadence.hi<cadence.lo)return invalid()}
    const label=cue.replace(/\s*\(RPE\s*(?:10|[1-9])(?:[-–](?:10|[1-9]))?\)\s*/i,' ').trim()||'Inspanning';
    const p={sec,label,rpe,ftp,cadence,group:'',groupId:0,rep:1,reps:1};
    if(repeat){group.push(p);if(group.length*repeat+steps.length>400)return invalid()}else{steps.push(p);if(steps.length>400)return invalid()}
  }
  if(!flush()||!steps.length)return invalid();
  const totalSeconds=steps.reduce((s,p)=>s+p.sec,0);
  if(totalSeconds>86400||(maxSeconds!=null&&(!Number.isFinite(maxSeconds)||totalSeconds>maxSeconds)))return invalid();
  return {status:'valid',steps,totalSeconds,text:src};
}
