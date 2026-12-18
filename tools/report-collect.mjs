// 💬 제보 모으기 — 앱의 「틀린 곳·깨진 화면 알려 주기」로 들어온 제보를 data/reports/ 에 모음 (사용자 2026-12-18 「제보 버튼」)
// 대기열: textdb.dev 칸 8개(wfh-rep, wfh-rep-1 … wfh-rep-7). 앱(app/report.js)이 JSON 한 줄을 아무 칸에 더하고 다시 읽어 확인함.
// 이 도구: 칸을 다 읽어 → 모양·길이 거르기 · 메일 주소/전화번호/배틀태그 가리기 · 같은 글 합치기 · 너무 많이 보낸 기기 막기
//          → data/reports/reports.json (최근 500개, 새것부터, 한 줄에 제보 하나) · data/reports/ids.txt (앱이 「✅ 닿았어요」 보여 줄 때 씀)
//          → 끝낸 줄만 그 칸을 다시 읽어 뺌(읽는 동안 새로 온 줄은 남음 · 친구 칸 대기열 armory-req.mjs 와 같은 방식)
// 시험: REP_TD=http://127.0.0.1:8787/ REP_DIR=/tmp/rep node tools/report-collect.mjs
import fs from 'node:fs';import path from 'node:path';
const TD=process.env.REP_TD||'https://textdb.dev/api/data/';const SLOTS=8;const slotKey=i=>i?'wfh-rep-'+i:'wfh-rep';
const DIR=process.env.REP_DIR||'data/reports';const RF=path.join(DIR,'reports.json'),IF=path.join(DIR,'ids.txt');
const KEEP=500;          // 파일에 남기는 제보 수
const PER_RUN=60;        // 한 번에 새로 받는 제보 수 (넘는 건 다음 번에)
const PER_DEV_DAY=10;    // 기기 하나가 하루에 남길 수 있는 수 (앱은 15번까지 보내지만 여기서 한 번 더 막음)
const ALL_DAY=200;       // 하루 전체 (장난으로 쏟아질 때 파일이 밀려나지 않게)
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const now=Date.now();
const rd=async i=>{const r=await fetch(TD+slotKey(i),{cache:'no-store'});if(r.status===404)return '';if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()};
const lns=t=>String(t||'').split('\n').map(s=>s.trim()).filter(Boolean);
/* 글 다듬기: 보이지 않는 글자 빼기 · 줄바꿈 3개 이상은 2개로 · 길이 자르기 */
const clean=(s,n,nl)=>{s=typeof s==='string'?s:'';s=s.replace(/\r\n?/g,'\n').replace(nl?/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g:/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'');
  if(nl)s=s.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n');else s=s.replace(/\s+/g,' ');return s.trim().slice(0,n)};
/* 공개 파일이라 연락처처럼 보이는 것은 가림 */
const mask=s=>s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'(메일 주소 가림)')
  .replace(/(?<!\d)(?:\+?82[\s.-]?|0)1[016789][\s.-]?\d{3,4}[\s.-]?\d{4}(?!\d)/g,'(전화번호 가림)')
  .replace(/(?<!\d)0\d{1,2}[\s.-]\d{3,4}[\s.-]\d{4}(?!\d)/g,'(전화번호 가림)')
  .replace(/[\p{L}\p{N}_]{2,12}#\d{4,5}(?!\d)/gu,'(배틀태그 가림)');
const KINDS=new Set(['info','ui','bug','idea']);
const norm=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase().slice(0,120);
function parse(l){if(l.length>4000||l[0]!=='{')return null;let o;try{o=JSON.parse(l)}catch(e){return null}if(!o||typeof o!=='object')return null;
  const i=typeof o.i==='string'&&/^[a-z0-9]{6,16}$/.test(o.i)?o.i:null;if(!i)return null;
  const m=mask(clean(o.m,500,true));if(m.replace(/\s/g,'').length<2)return null;
  let t=+o.t||now;if(t>now+5*60e3||t<now-30*864e5)t=now;/* 기기 시계가 틀린 것 */
  const r={i,t,k:KINDS.has(o.k)?o.k:'etc',m};
  const w=mask(clean(o.w,60));if(w)r.w=w;
  if(typeof o.x==='string'&&/^(q|i):\d{1,7}$/.test(o.x))r.x=o.x;
  const c=clean(o.c,40),d=clean(o.d,40),v=clean(o.v,20);if(c)r.c=c;if(d)r.d=d;if(v)r.v=v;
  r.u=typeof o.u==='string'&&/^[a-z0-9]{4,16}$/.test(o.u)?o.u.slice(0,6):'anon';/* 기기 번호(무작위) 앞 6자만 — 같은 기기에서 쏟아지는지 볼 때만 씀 */
  return r}
// 1) 칸 읽기 (못 읽은 칸은 이번엔 건드리지 않음)
const Q=new Map();const bad=new Set();let any=0;
for(let i=0;i<SLOTS;i++){try{for(const l of lns(await rd(i)).slice(-400)){if(!Q.has(l))Q.set(l,new Set());Q.get(l).add(i)}any=1}catch(e){bad.add(i);console.log('칸',i,'못 읽음',e.message)}await sleep(120)}
if(!any){console.log('대기열 못 읽음');process.exit(0)}
// 2) 지금 파일
let F={at:'',r:[]};try{F=JSON.parse(fs.readFileSync(RF,'utf8'));if(!Array.isArray(F.r))F.r=[]}catch(e){}
const byId=new Map(F.r.map(x=>[x.i,x]));
const recent=F.r.filter(x=>now-(+x.t||0)<864e5);
const devDay=new Map();for(const x of recent)devDay.set(x.u,(devDay.get(x.u)||0)+1);let dayAll=recent.length;
const byTxt=new Map();for(const x of F.r)if(now-(+x.t||0)<7*864e5){const k=norm(x.m);if(!byTxt.has(k))byTxt.set(k,x)}
// 3) 새 제보 넣기
const done=new Set();let add=0,dup=0,drop=0,later=0;
const items=[...Q.keys()].map(l=>[l,parse(l)]).sort((a,b)=>((a[1]&&a[1].t)||0)-((b[1]&&b[1].t)||0));
for(const [l,o] of items){
  if(!o){drop++;done.add(l);continue}
  if(byId.has(o.i)){done.add(l);continue}/* 이미 모은 것(앱이 다시 보낸 것) */
  if(add>=PER_RUN){later++;continue}
  const same=byTxt.get(norm(o.m));
  if(same){same.n=(same.n||1)+1;dup++;done.add(l);byId.set(o.i,same);(F.alias||(F.alias=[])).push(o.i);continue}/* 같은 글 — 하나로 합치고 「같은 제보 n번」 */
  if((devDay.get(o.u)||0)>=PER_DEV_DAY&&o.u!=='anon'||dayAll>=ALL_DAY){drop++;done.add(l);console.log('너무 많음 — 버림',o.u);continue}
  F.r.push(o);byId.set(o.i,o);byTxt.set(norm(o.m),o);devDay.set(o.u,(devDay.get(o.u)||0)+1);dayAll++;add++;done.add(l)}
// 4) 파일 쓰기 (바뀐 때만) — 한 줄에 제보 하나라 깃허브에서 보기·바뀐 곳 보기 쉬움
F.r.sort((a,b)=>(+b.t||0)-(+a.t||0));F.r=F.r.slice(0,KEEP);
const ids=[...new Set([...(F.alias||[]),...F.r.map(x=>x.i)])];delete F.alias;
let oldIds=[];try{oldIds=lns(fs.readFileSync(IF,'utf8'))}catch(e){}
const idsOut=[...new Set([...ids,...oldIds])].slice(0,1500);
const body=F.r.map(x=>JSON.stringify(x)).join(',\n');
let old='';try{old=fs.readFileSync(RF,'utf8')}catch(e){}
const oldBody=(()=>{try{const o=JSON.parse(old);return (o.r||[]).map(x=>JSON.stringify(x)).join(',\n')}catch(e){return null}})();
fs.mkdirSync(DIR,{recursive:true});
if(body!==oldBody){fs.writeFileSync(RF,'{"at":'+JSON.stringify(new Date().toISOString())+',"n":'+F.r.length+',"r":[\n'+body+(body?'\n':'')+']}\n');console.log('reports.json 씀',F.r.length)}
const idsTxt=idsOut.join('\n')+(idsOut.length?'\n':'');let oldI='';try{oldI=fs.readFileSync(IF,'utf8')}catch(e){}if(idsTxt!==oldI)fs.writeFileSync(IF,idsTxt);
// 5) 끝낸 줄만 빼기: 그 칸을 다시 읽어 바뀐 칸만 씀
const bySlot=new Map();for(const l of done)for(const i of Q.get(l)||[])if(!bad.has(i)){if(!bySlot.has(i))bySlot.set(i,new Set());bySlot.get(i).add(l)}
for(const [i,D] of bySlot){try{const L=lns(await rd(i));const K=L.filter(l=>!D.has(l)).slice(-200);if(K.length!==L.length){const w=await fetch(TD+slotKey(i),{method:'POST',headers:{'Content-Type':'text/plain'},body:K.join('\n')||' '});if(!w.ok)console.log('칸',i,'못 씀',w.status)}}catch(e){console.log('칸',i,'정리 못 함',e.message)}await sleep(120)}
console.log('끝: 대기열',Q.size,'새 제보',add,'같은 글',dup,'버림',drop,'다음 번',later,'파일',F.r.length);
