// 앱에서 보낸 「명단에 넣어 주세요」 요청을 읽어 전투정보실에 진짜 있는 캐릭터만 data/armory/chars.txt 에 더함.
// 대기열: textdb.dev 칸 16개(wfh-armreq, wfh-armreq-1 … wfh-armreq-15). 앱은 「지역|이름-서버」 줄을 이름으로 고른 칸 하나에 넣고 다시 읽어 확인함.
//   예전엔 칸 하나를 읽고-더하고-통째로 다시 써서, 여러 사람이 같이 보내면 서로 지워졌고, 이 도구가 확인하는 동안(1분쯤) 온 요청도
//   마지막 「비우기」에 지워졌음 → 이제 칸을 나누고, 끝낸 줄만 그 칸을 다시 읽어서 뺌(확인 중에 온 줄은 남음).
// 결과: data/armory/req.json {r:{"kr|이름-서버"(소문자): [상태, 시각]}} — 앱이 「들어갔어요 / 못 찾았어요」를 보여 줌 (7일 지나면 지움)
//   상태: ok 넣음 · have 이미 있음 · nf 전투정보실에 없음 · bad 모양 틀림 · full 명단이 꽉 참(대기열에 남김)
import fs from 'node:fs';
const TD='https://textdb.dev/api/data/';const SLOTS=16;const slotKey=i=>i?'wfh-armreq-'+i:'wfh-armreq';
const F='data/armory/chars.txt';const RF='data/armory/req.json';
const MAX=+process.env.ARM_ROSTER_MAX||1000;/* 명단 한도(공개용). 늘리면 20분마다 다시 읽는 양도 늘어남 — armory-sync 가 오래 안 들어온 캐릭터는 드물게 읽어서 버팀 */
const PER=+process.env.ARM_REQ_PER||60;/* 한 번에 확인하는 요청 수 (전투정보실 부담) */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const UA={headers:{'user-agent':'Mozilla/5.0 (WOWF-helper armory request; github.com/Misfits980/WOWF-helper-)','accept-language':'ko'}};
const rd=async i=>{const r=await fetch(TD+slotKey(i),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()};
const lns=t=>String(t||'').split('\n').map(s=>s.trim()).filter(Boolean);
// 1) 칸 16개 읽기 (못 읽은 칸은 이번엔 건드리지 않음)
const Q=new Map();const bad=new Set();let any=0;
for(let i=0;i<SLOTS;i++){try{const L=lns(await rd(i));any=1;for(const l of L){if(!Q.has(l))Q.set(l,new Set());Q.get(l).add(i)}}catch(e){bad.add(i);console.log('칸',i,'못 읽음',e.message)}await sleep(150)}
if(!any){console.log('대기열 못 읽음');process.exit(0)}
if(!Q.size){console.log('요청 없음');process.exit(0)}
const R=(()=>{try{return JSON.parse(fs.readFileSync(RF,'utf8'))}catch(e){return {r:{}}}})();R.r=R.r||{};
const now=Date.now();const iso=new Date().toISOString();
const txt=fs.readFileSync(F,'utf8');const have=new Set(txt.split('\n').map(s=>s.trim().toLowerCase()).filter(s=>s&&!s.startsWith('#')));
let n=have.size;const add=[],done=new Set();let checked=0;const t0=Date.now();
for(const l of Q.keys()){
  const m=l.match(/^(kr|us|eu|tw)\|([^\s|/\\-]{2,12})-([^\s|/\\]{2,24})$/);
  if(!m){console.log('모양 틀림',l.slice(0,60));R.r[l.toLowerCase().slice(0,60)]=['bad',iso];done.add(l);continue}
  const line=m[1]+'|'+m[2]+'-'+m[3];const lk=line.toLowerCase();
  if(have.has(lk)){console.log('이미 있음',line);if(!R.r[lk]||R.r[lk][0]!=='ok')R.r[lk]=['have',iso];done.add(l);continue}
  /* 같은 이름을 2시간 안에 이미 「없음」으로 확인했으면 다시 묻지 않음 (장난 요청이 전투정보실을 두드리지 않게 · 앱도 2시간 안엔 다시 안 보냄) */
  const pr=R.r[lk];if(pr&&pr[0]==='nf'&&now-Date.parse(pr[1])<2*3600e3){done.add(l);continue}
  if(n>=MAX){console.log('명단 꽉 참',line);if(!pr||pr[0]!=='full')R.r[lk]=['full',iso];continue/* 대기열에 남김 */}
  if(checked>=PER||Date.now()-t0>4*60e3){continue/* 다음 번에 */}
  const url='https://worldofwarcraft.blizzard.com/ko-kr/forever/'+m[1]+'/armory/character/'+encodeURIComponent((m[2]+'-'+m[3]).toLowerCase());
  checked++;
  try{const r=await fetch(url,UA);const h=r.ok?await r.text():'';
    if(r.ok&&h.includes('characterProfileInitialState')&&/"level":\d+/.test(h)){add.push(line);have.add(lk);n++;R.r[lk]=['ok',iso];done.add(l);console.log('더함',line)}
    else if(r.status===404||r.ok){R.r[lk]=['nf',iso];done.add(l);console.log('전투정보실에 없음',line,r.status)}
    else console.log('확인 실패(다음에 다시)',line,r.status)}
  catch(e){console.log('확인 실패(다음에 다시)',line,e.message)}
  await sleep(1200)}
if(add.length)fs.writeFileSync(F,txt.replace(/\n*$/,'\n')+add.join('\n')+'\n');
// 2) 끝낸 줄만 빼기: 그 칸을 다시 읽어(확인하는 동안 새로 온 줄은 남김) 바뀐 칸만 씀
const bySlot=new Map();for(const l of done)for(const i of Q.get(l)||[])if(!bad.has(i)){if(!bySlot.has(i))bySlot.set(i,new Set());bySlot.get(i).add(l)}
for(const [i,D] of bySlot){try{const L=lns(await rd(i));const K=L.filter(l=>!D.has(l));if(K.length!==L.length){const w=await fetch(TD+slotKey(i),{method:'POST',headers:{'Content-Type':'text/plain'},body:K.join('\n')||' '});if(!w.ok)console.log('칸',i,'못 씀',w.status)}}catch(e){console.log('칸',i,'비우기 실패',e.message)}await sleep(150)}
// 3) 결과 남기기 (7일 지난 것·너무 많으면 오래된 것부터 지움)
const ent=Object.entries(R.r).filter(([,v])=>Array.isArray(v)&&now-Date.parse(v[1])<7*864e5).sort((a,b)=>Date.parse(b[1][1])-Date.parse(a[1][1])).slice(0,3000);
const out=JSON.stringify({r:Object.fromEntries(ent)});
let old='';try{old=fs.readFileSync(RF,'utf8')}catch(e){}
if(out!==old)fs.writeFileSync(RF,out);
console.log('끝: 요청',Q.size,'확인',checked,'더함',add.length,'뺌',done.size);
