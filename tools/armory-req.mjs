// 앱에서 보낸 「명단에 넣어 주세요」 요청을 읽어 전투정보실에 진짜 있는 캐릭터만 data/armory/chars.txt 에 더함.
// 대기열: textdb.dev 칸 16개(wfh-armreq, wfh-armreq-1 … wfh-armreq-15). 앱은 「지역|이름-서버」 줄을 이름으로 고른 칸 하나에 넣고 다시 읽어 확인함.
//   예전엔 칸 하나를 읽고-더하고-통째로 다시 써서, 여러 사람이 같이 보내면 서로 지워졌고, 이 도구가 확인하는 동안(1분쯤) 온 요청도
//   마지막 「비우기」에 지워졌음 → 이제 칸을 나누고, 끝낸 줄만 그 칸을 다시 읽어서 뺌(확인 중에 온 줄은 남음).
// 결과: data/armory/req.json {r:{"kr|이름-서버"(소문자): [상태, 시각]}} — 앱이 「들어갔어요 / 못 찾았어요」를 보여 줌 (7일 지나면 지움)
//   상태: ok 넣음 · have 이미 있음 · nf 전투정보실에 없음 · bad 모양 틀림 · full 명단이 꽉 참(대기열에 남김)
// 명단에서 빼기·숨기기(사용자 2026-12-18 「공개하면 … 친구 칸에서 내 캐릭터 빼기」): 올린 사람만, 앱 주인은 누구든
//   올릴 때: 「지역|이름-서버|o=<공개 열쇠 x.y>」 — 비밀 열쇠(ECDSA P-256)는 올린 기기에만(기기 연동으로 폰·PC 같이). 새로 넣을 때만 주인을 적음(이미 있던 캐릭터를 남이 가로채지 못하게)
//   빼기 「del|지역|이름-서버|t=시각|s=서명,서명」 · 숨기기 hid · 다시 보이기 shw — 서명할 글은 「del|지역|이름-서버(소문자)|t」, 적어 둔 공개 열쇠로 맞아야 함
//     대기열에는 서명만 실려서(비밀 열쇠는 안 실림) 누가 대기열을 읽어도 다른 동작에 못 씀 · 같은 서명은 한 번만(u) · 3일 지난 서명은 안 받음
//     → 결과 d[이름]=[del|hid|shw|deny|old|gone, 시각]
//   남이 올린 내 캐릭터: 「ask|지역|이름-서버」 → a[이름]=[횟수, 시각] (앱 주인 칸에 보임)
//   앱 주인: 깃허브 비밀값 ARM_ADMIN_KEY 와 같은 열쇠로 만든 서명(HMAC) — 「adm|지역|이름-서버|t=시각|m=서명」 빼기 · adk 요청만 지우기 · 「adp|t=|m=」 열쇠 확인
//     → 결과 m[서명 앞 12]=[ok|bad|none|old|gone, 시각]
//   data/armory/own.json {o:{이름:[공개 열쇠]}, h:{이름:1 숨김}, u:{쓴 서명 앞부분:시각}} — 비밀 열쇠는 어디에도 안 남음
import fs from 'node:fs';import crypto from 'node:crypto';
const TD='https://textdb.dev/api/data/';const SLOTS=16;const slotKey=i=>i?'wfh-armreq-'+i:'wfh-armreq';
const F='data/armory/chars.txt';const RF='data/armory/req.json';const OF='data/armory/own.json';
const NM='([^\\s|/\\\\-]{1,12})-([^\\s|/\\\\]{2,24})';const RG='(kr|us|eu|tw)';
const PK='[A-Za-z0-9_-]{43}\\.[A-Za-z0-9_-]{43}';const SG='[A-Za-z0-9_-]{86}';
const ADD=new RegExp('^'+RG+'\\|'+NM+'(?:\\|o=('+PK+'))?$');
const ACT=new RegExp('^(del|hid|shw)\\|'+RG+'\\|'+NM+'\\|t=(\\d{13})\\|s=('+SG+'(?:,'+SG+'){0,3})$');
const ASK=new RegExp('^ask\\|'+RG+'\\|'+NM+'$');
const ADM=new RegExp('^(adm|adk)\\|'+RG+'\\|'+NM+'\\|t=(\\d{13})\\|m=([A-Za-z0-9_-]{43})$');
const ADP=/^adp\|t=(\d{13})\|m=([A-Za-z0-9_-]{43})$/;
const AK=String(process.env.ARM_ADMIN_KEY||'').trim();
/* 올린 사람 서명 확인 (앱: WebCrypto ECDSA P-256 · SHA-256 · r||s 64바이트) */
const vfy=(pk,msg,sig)=>{try{const [x,y]=pk.split('.');const key=crypto.createPublicKey({key:{kty:'EC',crv:'P-256',x,y},format:'jwk'});return crypto.verify('sha256',Buffer.from(msg),{key,dsaEncoding:'ieee-p1363'},Buffer.from(sig,'base64url'))}catch(e){return false}};
const mac=t=>crypto.createHmac('sha256',AK).update(t).digest('base64url');
const eqs=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y)};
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
const R=(()=>{try{return JSON.parse(fs.readFileSync(RF,'utf8'))}catch(e){return {r:{}}}})();R.r=R.r||{};R.d=R.d||{};R.a=R.a||{};R.m=R.m||{};
const OWN=(()=>{try{return JSON.parse(fs.readFileSync(OF,'utf8'))}catch(e){return {}}})();OWN.o=OWN.o||{};OWN.h=OWN.h||{};OWN.u=OWN.u||{};const own0=JSON.stringify(OWN);
const now=Date.now();const iso=new Date().toISOString();
const txt=fs.readFileSync(F,'utf8');const have=new Set(txt.split('\n').map(s=>s.trim().toLowerCase()).filter(s=>s&&!s.startsWith('#')));
let n=have.size;const add=[],rm=new Set(),done=new Set();let checked=0;const t0=Date.now();
/* 명단에서 빼기 (올린 사람·앱 주인 같이) */
const drop=lk=>{rm.add(lk);have.delete(lk);n--;delete OWN.o[lk];delete OWN.h[lk];delete R.a[lk];delete R.r[lk];R.d[lk]=['del',iso];const i=add.findIndex(x=>x.toLowerCase()===lk);if(i>=0)add.splice(i,1)};
/* 앱 주인 서명 확인: 열쇠 없음 none · 이미 쓴 서명 dup(결과 안 바꿈) · 3일 지남 old · 틀림 bad */
const admOk=(msg,t,m)=>{if(!AK)return 'none';if(OWN.u[m])return 'dup'/* 이미 쓴 서명: 처음 결과를 그대로 둠 */;if(Math.abs(now-+t)>3*864e5)return 'old';if(!eqs(mac(msg),m))return 'bad';OWN.u[m]=iso;return 'ok'};
/* 빼기·숨기기·요청·앱 주인 줄 먼저 (전투정보실을 두드리지 않음) */
for(const l of Q.keys()){let m;
  if((m=l.match(ACT))){const lk=(m[2]+'|'+m[3]+'-'+m[4]).toLowerCase();done.add(l);const S=m[6].split(',');
    if(S.some(x=>OWN.u[x.slice(0,43)]))continue/* 이미 쓴 서명: 처음 결과 그대로 */
    if(!have.has(lk)){if(!(R.d[lk]&&R.d[lk][0]==='del'))R.d[lk]=['gone',iso];continue}
    if(Math.abs(now-+m[5])>3*864e5){R.d[lk]=['old',iso];continue}
    const O=OWN.o[lk]||[];const msg=m[1]+'|'+lk+'|'+m[5];const ok=S.some(x=>O.some(pk=>vfy(pk,msg,x)));
    if(!ok){R.d[lk]=['deny',iso];console.log('서명 안 맞음',m[1],lk);continue}
    for(const x of S)OWN.u[x.slice(0,43)]=iso;
    if(m[1]==='del'){drop(lk);console.log('뺌(올린 사람)',lk)}else if(m[1]==='hid'){OWN.h[lk]=1;R.d[lk]=['hid',iso];console.log('숨김',lk)}else{delete OWN.h[lk];R.d[lk]=['shw',iso];console.log('다시 보임',lk)}
    continue}
  if((m=l.match(ASK))){const lk=(m[1]+'|'+m[2]+'-'+m[3]).toLowerCase();done.add(l);if(have.has(lk)){const p=R.a[lk];R.a[lk]=[Math.min(99,((p&&p[0])||0)+1),iso];console.log('빼 달라는 요청',lk)}continue}
  if((m=l.match(ADM))){const lk=(m[2]+'|'+m[3]+'-'+m[4]).toLowerCase();done.add(l);const k12=m[6].slice(0,12);
    const st=admOk((m[1]==='adm'?'del|':'keep|')+lk+'|'+m[5],m[5],m[6]);
    if(st!=='ok'){if(st!=='dup')R.m[k12]=[st,iso];console.log('앱 주인 서명',st,lk);continue}
    if(m[1]==='adk'){delete R.a[lk];R.m[k12]=['ok',iso];continue}
    if(!have.has(lk)){R.m[k12]=['gone',iso];continue}
    drop(lk);R.m[k12]=['ok',iso];console.log('뺌(앱 주인)',lk);continue}
  if((m=l.match(ADP))){done.add(l);const st=admOk('ping|'+m[1],m[1],m[2]);if(st!=='dup')R.m[m[2].slice(0,12)]=[st,iso];continue}}
for(const l of Q.keys()){if(done.has(l))continue;
  const m=l.match(ADD);
  if(!m){console.log('모양 틀림',l.slice(0,60));R.r[l.toLowerCase().slice(0,60)]=['bad',iso];done.add(l);continue}
  const line=m[1]+'|'+m[2]+'-'+m[3];const lk=line.toLowerCase();const oh=m[4]||'';
  if(have.has(lk)){console.log('이미 있음',line);if(!R.r[lk]||R.r[lk][0]!=='ok')R.r[lk]=['have',iso];
    /* 같은 기기(기기 연동으로 열쇠가 둘)에서 거의 같이 보낸 줄: 이번에 넣은 캐릭터에만 열쇠를 더함 */
    if(oh&&add.some(x=>x.toLowerCase()===lk)&&OWN.o[lk]&&!OWN.o[lk].includes(oh)&&OWN.o[lk].length<4)OWN.o[lk].push(oh);
    done.add(l);continue}
  /* 같은 이름을 2시간 안에 이미 「없음」으로 확인했으면 다시 묻지 않음 (장난 요청이 전투정보실을 두드리지 않게 · 앱도 2시간 안엔 다시 안 보냄) */
  const pr=R.r[lk];if(pr&&pr[0]==='nf'&&now-Date.parse(pr[1])<2*3600e3){done.add(l);continue}
  if(n>=MAX){console.log('명단 꽉 참',line);if(!pr||pr[0]!=='full')R.r[lk]=['full',iso];continue/* 대기열에 남김 */}
  if(checked>=PER||Date.now()-t0>4*60e3){continue/* 다음 번에 */}
  const url='https://worldofwarcraft.blizzard.com/ko-kr/forever/'+m[1]+'/armory/character/'+encodeURIComponent((m[2]+'-'+m[3]).toLowerCase());
  checked++;
  try{const r=await fetch(url,UA);const h=r.ok?await r.text():'';
    if(r.ok&&h.includes('characterProfileInitialState')&&/"level":\d+/.test(h)){add.push(line);have.add(lk);n++;R.r[lk]=['ok',iso];delete R.d[lk];delete R.a[lk];delete OWN.h[lk];if(oh)OWN.o[lk]=[oh];else delete OWN.o[lk];done.add(l);console.log('더함',line,oh?'(주인 열쇠)':'')}
    else if(r.status===404||r.ok){R.r[lk]=['nf',iso];done.add(l);console.log('전투정보실에 없음',line,r.status)}
    else console.log('확인 실패(다음에 다시)',line,r.status)}
  catch(e){console.log('확인 실패(다음에 다시)',line,e.message)}
  await sleep(1200)}
if(add.length||rm.size){const L=txt.replace(/\n*$/,'').split('\n').filter(s=>{const t=s.trim().toLowerCase();return !t||t.startsWith('#')||!rm.has(t)});fs.writeFileSync(F,L.concat(add).join('\n')+'\n')}
for(const [k,v] of Object.entries(OWN.u))if(now-Date.parse(v)>4*864e5)delete OWN.u[k];
if(JSON.stringify(OWN)!==own0)fs.writeFileSync(OF,JSON.stringify(OWN));
// 2) 끝낸 줄만 빼기: 그 칸을 다시 읽어(확인하는 동안 새로 온 줄은 남김) 바뀐 칸만 씀
const bySlot=new Map();for(const l of done)for(const i of Q.get(l)||[])if(!bad.has(i)){if(!bySlot.has(i))bySlot.set(i,new Set());bySlot.get(i).add(l)}
for(const [i,D] of bySlot){try{const L=lns(await rd(i));const K=L.filter(l=>!D.has(l));if(K.length!==L.length){const w=await fetch(TD+slotKey(i),{method:'POST',headers:{'Content-Type':'text/plain'},body:K.join('\n')||' '});if(!w.ok)console.log('칸',i,'못 씀',w.status)}}catch(e){console.log('칸',i,'비우기 실패',e.message)}await sleep(150)}
// 3) 결과 남기기 (7일 지난 것·너무 많으면 오래된 것부터 지움)
const keep=(o,N)=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>Array.isArray(v)&&now-Date.parse(v[1])<7*864e5).sort((a,b)=>Date.parse(b[1][1])-Date.parse(a[1][1])).slice(0,N));
/* a(빼 달라는 요청)는 아직 명단에 있는 것만 */for(const k in R.a)if(!have.has(k))delete R.a[k];
const out=JSON.stringify({r:keep(R.r,3000),d:keep(R.d,3000),a:keep(R.a,500),m:keep(R.m,200)});
let old='';try{old=fs.readFileSync(RF,'utf8')}catch(e){}
if(out!==old)fs.writeFileSync(RF,out);
console.log('끝: 요청',Q.size,'확인',checked,'더함',add.length,'명단에서 뺌',rm.size,'끝낸 줄',done.size);
